#!/bin/zsh
set -eu
cd -- "${0:A:h}"
if ! command -v git >/dev/null || ! command -v python3 >/dev/null; then
  echo '请让 Codex 安装 Git 和 Python 3.9+，然后重新运行本文件。'
  exit 1
fi
if [[ -e cosmos-website ]]; then
  echo 'cosmos-website 已存在，请用 Codex 打开它；本脚本不会覆盖。'
  exit 0
fi
git clone cosmos-website.bundle cosmos-website
git -C cosmos-website remote set-url origin https://github.com/GH-LS2023/cosmos-website.git
python3 cosmos-website/maintenance/site.py check
echo '已恢复完整项目。请用 Codex 打开 cosmos-website，阅读 AGENTS.md；先登录自己的 GitHub 并同步 main，再修改和发布。'
