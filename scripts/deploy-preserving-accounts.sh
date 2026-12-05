#!/usr/bin/env bash
# Deploy a prebuilt commit; import content for one explicitly selected account only.
set -euo pipefail
commit=${1:?full commit required}
snapshot=${2:?private single-account snapshot required}
repo=${3:-/home/admin/weiheng-source-403dbb7}
[[ "$commit" =~ ^[a-f0-9]{40}$ && -f "$snapshot" && -d "$repo/.git" ]]
previous=$(readlink -f /opt/weihengai/current)
[[ "$previous" == /opt/weihengai/releases/* && -d "$previous/node_modules" ]]
stamp=$(date -u +%Y%m%dT%H%M%SZ)
release="/opt/weihengai/releases/$stamp-glass-${commit:0:8}"
backup="/var/backups/weihengai/$stamp-glass-${commit:0:8}"
timeout 90 git -C "$repo" -c http.version=HTTP/1.1 fetch --depth=1 origin "$commit"
[[ "$(git -C "$repo" rev-parse FETCH_HEAD)" == "$commit" ]]
sudo -n mkdir -m 700 "$backup"
sudo -n mkdir "$release"
git -C "$repo" archive "$commit" | sudo -n tar -x -C "$release"
cmp "$previous/package-lock.json" "$release/package-lock.json"
sudo -n ln -s "$previous/node_modules" "$release/node_modules"
printf '%s\n' "$commit" | sudo -n tee "$release/DEPLOYED_COMMIT" >/dev/null
node --check "$release/server.mjs"
(cd "$release" && node --test tests/single-account-deploy.test.mjs)
test -s "$release/content-dist/vitabalance.js"
test -s "$release/workspace-loader.js"
stopped=0
switched=0
rollback(){
 status=$?
 if [[ $status != 0 ]]; then
  if [[ "$switched" == 1 ]]; then sudo -n ln -sfn "$previous" /opt/weihengai/current; fi
  if [[ "$stopped" == 1 || "$switched" == 1 ]]; then sudo -n systemctl start weihengai; fi
  # Do not restore an entire database over newly created live account activity.
  echo "DEPLOY_FAILED_CODE_ROLLBACK; DATABASE_AND_BACKUP_RETAINED=$backup"
 fi
 exit "$status"
}
trap rollback EXIT
sudo -n systemctl stop weihengai
stopped=1
sudo -n python3 - "$backup" "$snapshot" <<'PY'
import sqlite3,pathlib,sys,os,shutil
b=pathlib.Path(sys.argv[1]);c=sqlite3.connect('/var/lib/weihengai/vitabalance.sqlite')
c.execute('PRAGMA wal_checkpoint(TRUNCATE)')
z=sqlite3.connect(b/'cloud-before.sqlite');c.backup(z);z.close();c.close()
os.chmod(b/'cloud-before.sqlite',0o600)
shutil.copy2('/etc/weihengai/app.env',b/'app.env');os.chmod(b/'app.env',0o600)
shutil.copy2(sys.argv[2],b/'test-account.json');os.chmod(b/'test-account.json',0o600)
PY
sudo -n node "$release/scripts/update-test-account.mjs" --apply /var/lib/weihengai/vitabalance.sqlite "$snapshot" | sudo -n tee "$backup/account-update-report.json"
sudo -n ln -sfn "$release" /opt/weihengai/current
switched=1
sudo -n systemctl start weihengai
stopped=0
healthy=0
for i in $(seq 1 25); do
 if curl -fsS --max-time 2 http://127.0.0.1:4173/api/app/version >/dev/null; then healthy=1; break; fi
 sleep 1
done
[[ "$healthy" == 1 ]]
for route in / /chat /diary /analysis /profile /membership /workspace-loader.js; do curl -fsS --max-time 5 "http://127.0.0.1:4173$route" >/dev/null; done
[[ "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4173/api/admin/overview)" == 401 ]]
[[ "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4173/data/vitabalance.sqlite)" == 404 ]]
sudo -n systemctl is-active weihengai
echo "DEPLOYED_COMMIT=$commit"
echo "RELEASE=$release"
echo "BACKUP=$backup"
echo ACCOUNT_PRESERVING_DEPLOY_OK
