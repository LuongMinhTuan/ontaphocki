#!/usr/bin/env bash
set -e
PORT="${1:-8080}"
echo "Đang mở Web Ôn Tập Học Kì tại: http://localhost:${PORT}"
echo "Nhấn Ctrl+C để dừng máy chủ."
python3 -m http.server "${PORT}"
