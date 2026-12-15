#!/usr/bin/env bash
# Installs the protected-path check as a git pre-commit hook in the current
# repository. Run from the repo root (where ENGINEERING_KNOWLEDGE.md lives):
#
#   bash governance/install-hooks.sh
#
# This is a local-only install (.git/hooks/ is never committed by git), so
# every clone of a repo using this framework needs to run this once. There is
# no way around that with plain git hooks — documenting it is the fix, not a
# technical workaround.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

HOOK=.git/hooks/pre-commit
mkdir -p .git/hooks

cat > "$HOOK" <<'EOF'
#!/usr/bin/env bash
node governance/check-protected-paths.mjs ENGINEERING_KNOWLEDGE.md
EOF
chmod +x "$HOOK"

echo "Installed pre-commit hook -> $HOOK"
echo "It runs governance/check-protected-paths.mjs against ENGINEERING_KNOWLEDGE.md on every commit."
