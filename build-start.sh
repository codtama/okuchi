#!/bin/bash
# お目トレなし版（start/）を index.html から作る。index.html を直したら毎回これを実行する。
set -e
cd "$(dirname "$0")"
mkdir -p start
sed "s/const APP_PLAN = 'full'/const APP_PLAN = 'lite'/" index.html > start/index.html
sed "s/okuchi-v/okuchi-start-v/" sw.js > start/sw.js
sed 's/"お口トレーニング"/"おくちトレ"/; s/"お口トレ"/"おくちトレ"/' manifest.webmanifest > start/manifest.webmanifest
cp icon-*.png start/ && cp icons-start/icon-*.png start/  # おくちトレは3Dの女の子アイコン
rm -rf start/girl start/grow3d start/eye3d && cp -r girl start/girl && cp -r grow3d start/grow3d && cp -r eye3d start/eye3d && cp flyer.pdf start/flyer.pdf && cp card.pdf start/card.pdf && rm -rf start/lib && cp -r lib start/lib  # そだてる3D画像はおくちトレだけ
echo "start/ を作りました"
