#!/bin/zsh
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR" || exit 1

python3 scripts/run_server.py &
SERVER_PID=$!

sleep 2
open "http://127.0.0.1:8000"

wait $SERVER_PID
STATUS=$?

echo
echo "Server stopped with exit code $STATUS."
echo "Press Enter to close this window."
read
exit $STATUS
