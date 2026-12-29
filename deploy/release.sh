#!/usr/bin/env bash
# Runs on the server: unpack the built site next to the live one, then switch to it.
# Usage: release.sh <site> <commit> <build.tgz>. To go back: point "current" at an older folder.
set -euo pipefail
site="$1" sha="$2" build="$3"
root="/var/www/sites/$site"
new="$root/releases/$(date +%Y%m%d%H%M%S)-${sha:0:7}"

mkdir -p "$new"
tar -xzf "$build" -C "$new" --strip-components=1 out
[ -s "$new/index.html" ] || { echo "No index.html in the build; the live site is unchanged"; exit 1; }
chmod -R u=rwX,go=rX "$new"

# One rename, so visitors never see a half-copied site.
ln -sfn "$new" "$root/current.new"
mv -T "$root/current.new" "$root/current"

# Keep the live release and the two before it.
ls -1d "$root"/releases/* | head -n -3 | xargs -r rm -rf
echo "$site is live: $(basename "$new")"
