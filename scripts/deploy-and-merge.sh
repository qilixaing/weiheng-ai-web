#!/usr/bin/env bash
set -euo pipefail
commit=${1:?full commit required}
local_db=${2:?uploaded local snapshot required}
repo=${3:-/home/admin/weiheng-source-403dbb7}
[[ "$commit" =~ ^[a-f0-9]{40}$ ]] || exit 2
[[ -f "$local_db" ]] || exit 2
stamp=$(date -u +%Y%m%dT%H%M%SZ)
release="/opt/weihengai/releases/${stamp}-accounts-${commit:0:8}"
backup="/var/backups/weihengai/${stamp}-account-merge"
previous=$(readlink -f /opt/weihengai/current)
git -C "$repo" fetch --depth=1 origin "$commit"
[[ "$(git -C "$repo" rev-parse FETCH_HEAD)" == "$commit" ]]
sudo -n mkdir -p "$release" "$backup"
sudo -n chown admin:admin "$release"
git -C "$repo" archive "$commit" | tar -x -C "$release"
(cd "$release" && npm ci --omit=dev --ignore-scripts --registry=https://registry.npmjs.org --no-audit --no-fund)
printf '%s\n' "$commit" > "$release/DEPLOYED_COMMIT"
test -s "$release/content-dist/vitabalance.js"
sudo -n cp /etc/weihengai/app.env "$backup/app.env"
sudo -n chmod 700 "$backup"
sudo -n chmod 600 "$backup/app.env"
rollback() {
  code=$?
  if [[ $code != 0 && ${stopped:-0} == 1 ]]; then
    sudo -n systemctl stop weihengai || true
    sudo -n python3 - "$backup" <<'PY'
import os,sys,sqlite3
b=sys.argv[1];p='/var/lib/weihengai/vitabalance.sqlite'
if os.path.exists(b+'/cloud-final.sqlite'):
 for suffix in ('','-wal','-shm'):
  if os.path.exists(p+suffix):os.rename(p+suffix,b+'/failed-live'+suffix)
 a=sqlite3.connect(b+'/cloud-final.sqlite');z=sqlite3.connect(p);a.backup(z);z.close();a.close()
 import pwd
 u=pwd.getpwnam('weihengai');os.chown(p,u.pw_uid,u.pw_gid);os.chmod(p,0o600)
PY
    sudo -n ln -sfn "$previous" /opt/weihengai/current
    sudo -n systemctl start weihengai || true
    echo "ROLLED_BACK: $backup"
  fi
  exit "$code"
}
trap rollback EXIT
sudo -n systemctl stop weihengai
stopped=1
sudo -n python3 - "$backup" <<'PY'
import sys,sqlite3
p='/var/lib/weihengai/vitabalance.sqlite'
c=sqlite3.connect(p);c.execute('PRAGMA wal_checkpoint(TRUNCATE)');b=sqlite3.connect(sys.argv[1]+'/cloud-final.sqlite');c.backup(b);b.close();c.close()
PY
sudo -n node "$release/scripts/merge-account-databases.mjs" "$local_db" "$backup/cloud-final.sqlite" "$backup/merged.sqlite" | sudo -n tee "$backup/merge-report.json"
sudo -n python3 - "$backup" <<'PY'
import os,sys,sqlite3,pwd
b=sys.argv[1];p='/var/lib/weihengai/vitabalance.sqlite'
for suffix in ('','-wal','-shm'):
 if os.path.exists(p+suffix):os.rename(p+suffix,b+'/previous-live'+suffix)
a=sqlite3.connect(b+'/merged.sqlite');z=sqlite3.connect(p);a.backup(z);z.close();a.close()
u=pwd.getpwnam('weihengai');os.chown(p,u.pw_uid,u.pw_gid);os.chmod(p,0o600)
PY
sudo -n ln -sfn "$release" /opt/weihengai/current
sudo -n systemctl start weihengai
healthy=0
for i in $(seq 1 30); do
  if curl -fsS http://127.0.0.1:4173/api/app/version >/dev/null; then healthy=1; break; fi
  sleep 1
done
[[ $healthy == 1 ]]
for route in / /chat /diary /plan /analysis /foods /profile /about /membership; do curl -fsS "http://127.0.0.1:4173$route" >/dev/null; done
[[ "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4173/api/admin/overview)" == 401 ]]
[[ "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4173/data/vitabalance.sqlite)" == 404 ]]
sudo -n systemctl is-active weihengai
stopped=0
echo "DEPLOYED_COMMIT=$commit"
echo "RELEASE=$release"
echo "BACKUP=$backup"
