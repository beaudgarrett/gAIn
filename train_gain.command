#!/bin/zsh
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR" || exit 1

python3 scripts/train_gain.py
STATUS=$?

echo
echo "Training finished with exit code $STATUS."
echo "Press Enter to close this window."
read
exit $STATUS
