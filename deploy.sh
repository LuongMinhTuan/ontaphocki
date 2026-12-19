#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

SKIP_TESTS=false
COMMIT_MSG=""

for arg in "$@"; do
  case "$arg" in
    --no-test)
      SKIP_TESTS=true
      ;;
    -h|--help)
      echo "Cách dùng: ./deploy.sh [\"Nội dung commit\"] [--no-test]"
      echo "  - Tự động chạy test, commit thay đổi và push lên GitHub (GitHub Pages)."
      exit 0
      ;;
    *)
      if [ -z "$COMMIT_MSG" ]; then
        COMMIT_MSG="$arg"
      fi
      ;;
  esac
done

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Lỗi: Thư mục hiện tại không phải repository Git."
  exit 1
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Lỗi: Chưa cấu hình remote 'origin'."
  exit 1
fi

BRANCH="$(git branch --show-current)"
BRANCH="${BRANCH:-main}"

if [ "$SKIP_TESTS" = false ] && command -v node >/dev/null 2>&1 && [ -f "tests/exam.test.mjs" ]; then
  echo "==> Đang kiểm tra dữ liệu & logic đề thi..."
  node --test tests/exam.test.mjs
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "==> Các tệp thay đổi:"
  git status --short

  if [ -z "$COMMIT_MSG" ]; then
    COMMIT_MSG="Update web ontaphocki ($(date '+%Y-%m-%d %H:%M'))"
  fi

  git add -A
  git commit -m "$COMMIT_MSG"
else
  echo "==> Không có thay đổi mới chưa commit."
fi

echo "==> Đang push nhánh '$BRANCH' lên GitHub..."
git push origin "$BRANCH"

echo ""
echo "Hoàn tất push lên GitHub!"
echo "- Repository: https://github.com/LuongMinhTuan/ontaphocki"
echo "- Web (GitHub Pages, tự cập nhật sau ~20-45 giây): https://luongminhtuan.github.io/ontaphocki/"
