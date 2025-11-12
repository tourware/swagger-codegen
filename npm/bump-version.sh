#!/usr/bin/env bash

VERSION=$(node -pe "require('./package.json')['version']")
./node_modules/.bin/conventional-changelog -p angular -i CHANGELOG.md -s && git add CHANGELOG.md
mvn versions:set -DgenerateBackupPoms=false -DnewVersion=${VERSION} && git add pom.xml
