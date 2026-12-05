#!/usr/bin/env bash
# Atomically replace application code while retaining the live account database.
set -euo pipefail
commit=${1:?full commit required}
repo=${2:-/home/admin/weiheng-source-403dbb7}
[[ "$commit" =~ ^[a-f0-9]{40}$ && -d "$repo/.git" ]]
previous=$(readlink -f /opt/weihengai/current)
[[ "$previous" == /opt/weihengai/releases/* && -d "$previous/node_modules" ]]
stamp=$(date -u +%Y%m%dT%H%M%SZ)
release="/opt/weihengai/releases/$stamp-ui-${commit:0:8}"
backup="/var/backups/weihengai/$stamp-ui-${commit:0:8}"
timeout 90 git -C "$repo" -c http.version=HTTP/1.1 fetch --depth=1 origin "$commit"
[[ "$(git -C "$repo" rev-parse FETCH_HEAD)" == "$commit" ]]
sudo -n mkdir -m 700 "$backup"
sudo -n mkdir "$release"
git -C "$repo" archive "$commit" | sudo -n tar -x -C "$release"
cmp "$previous/package-lock.json" "$release/package-lock.json"
sudo -n ln -s "$previous/node_modules" "$release/node_modules"
printf '%s\n' "$commit" | sudo -n tee "$release/DEPLOYED_COMMIT" >/dev/null
(cd "$release" && node --test tests/boot-screen.test.mjs tests/single-account-deploy.test.mjs)
test -s "$release/content-dist/vitabalance.js"
node --check "$release/server.mjs"
stopped=0
switched=0
rollback(){
 status=$?
 if [[ "$status" != 0 ]]; then
  if [[ "$switched" == 1 ]]; then sudo -n ln -sfn "$previous" /opt/weihengai/current; fi
  if [[ "$stopped" == 1 || "$switched" == 1 ]]; then sudo -n systemctl restart weihengai; fi
  echo "CODE_ROLLBACK; LIVE_DATABASE_RETAINED; BACKUP=$backup"
 fi
 exit "$status"
}
trap rollback EXIT
sudo -n systemctl stop weihengai
stopped=1
sudo -n python3 - "$backup" <<'PY'
import sqlite3,pathlib,os,sys,shutil
b=pathlib.Path(sys.argv[1]);c=sqlite3.connect('/var/lib/weihengai/vitabalance.sqlite')
c.execute('PRAGMA wal_checkpoint(TRUNCATE)')
z=sqlite3.connect(b/'cloud-before.sqlite');c.backup(z);z.close();c.close()
os.chmod(b/'cloud-before.sqlite',0o600)
shutil.copy2('/etc/weihengai/app.env',b/'app.env');os.chmod(b/'app.env',0o600)
PY
sudo -n ln -sfn "$release" /opt/weihengai/current
switched=1
sudo -n systemctl start weihengai
stopped=0
healthy=0
for i in $(seq 1 25); do
 if curl -fsS --max-time 2 http://127.0.0.1:4173/api/app/version >/dev/null 2>&1; then healthy=1; break; fi
 sleep 1
done
[[ "$healthy" == 1 ]]
for route in / /chat /analysis /workspace-loader.js; do curl -fsS --max-time 5 "http://127.0.0.1:4173$route" >/dev/null; done
sudo -n systemctl is-active weihengai
echo "DEPLOYED_COMMIT=$commit"
echo "RELEASE=$release"
echo "BACKUP=$backup"
echo CODE_ONLY_DEPLOY_OK
