#!/bin/bash
set -e

REMOTE="root@64.176.164.119"
REMOTE_DIR="/root/dev//darkpsy-radio/"
LOCAL_DIR="/Users/tal/dev/darkpsy-radio-project/darkpsy-radio/"

rsync -av --delete \
  --exclude node_modules \
  --exclude .git \
  --exclude .DS_Store \
  --exclude '*.swp' \
  "$LOCAL_DIR" "$REMOTE:$REMOTE_DIR"

ssh "$REMOTE" "cd $REMOTE_DIR && docker compose up -d --build"