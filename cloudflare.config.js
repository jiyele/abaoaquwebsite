git init -b main && \
  git add -A && \
  { git commit -m 'Initial commit' || true; } && \
  git rev-parse --verify HEAD && \
  ARTIFACTS_TOKEN=$(cf artifacts namespaces tokens create default --repo abaoaqu --scope write --ttl 3600 \
    | node -pe 'JSON.parse(require("fs").readFileSync(0)).plaintext' 2>/dev/null) && \
  { git remote add cloudflare https://ca4e320fba70527bd12a769867d20ab0.artifacts.cloudflare.net/git/default/abaoaqu.git 2>/dev/null || git remote set-url cloudflare https://ca4e320fba70527bd12a769867d20ab0.artifacts.cloudflare.net/git/default/abaoaqu.git; } && \
  git -c "http.extraHeader=Authorization: Bearer $ARTIFACTS_TOKEN" push -u cloudflare HEAD:main