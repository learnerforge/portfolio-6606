#!/bin/sh
set -eu
rm -rf dist
mkdir -p dist/public
cp index.html styles.css script.js manus-routes.json dist/
cp -R public/. dist/public/
