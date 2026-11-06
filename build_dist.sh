#!/bin/sh
# 배포용 dist 만들기: 덱 실행에 필요한 파일만 복사
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir dist
rsync -a --exclude '_src' --exclude 'PROMPTS.md' --exclude '.DS_Store' index.html deck.js slides.js style.css favicon.svg favicon.ico apple-touch-icon.png site.webmanifest assets demo dist/
