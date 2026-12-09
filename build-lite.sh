#!/bin/bash
# お目トレなし版（lite/）を index.html から作る。index.html を直したら毎回これを実行する。
set -e
cd "$(dirname "$0")"
mkdir -p lite
sed "s/const APP_PLAN = 'full'/const APP_PLAN = 'lite'/" index.html > lite/index.html
sed "s/okuchi-v/okuchi-lite-v/" sw.js > lite/sw.js
sed 's/"お口トレーニング"/"お口トレーニング ライト"/; s/"お口トレ"/"お口トレ"/' manifest.webmanifest > lite/manifest.webmanifest
cp icon-*.png lite/
rm -rf lite/girl && cp -r girl lite/girl
echo "lite/ を作りました"
