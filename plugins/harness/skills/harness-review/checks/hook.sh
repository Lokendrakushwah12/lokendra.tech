#!/bin/sh
# Checks the stop-and-offer hook. Prints "ok" or the first wrong case.
H="$(cd "$(dirname "$0")/../../.." && pwd)/hooks/no-stop-and-offer.py"
t() { out=$(printf '{"stop_hook_active":%s,"transcript_path":"/dev/null","last_assistant_message":"%s"}' "$1" "$2" | python3 "$H")
  case "$out" in *block*) got=block;; *) got=quiet;; esac
  [ "$got" = "$3" ] || { echo "WRONG: expected $3, got $got: $2"; exit 1; }; }
t false "Fixed. Want me to run the e2e tests now?" block
t false "Should I continue with the next step?" block
t true  "Fixed. Want me to run the e2e tests now?" quiet
t false "Should I run the deploy to production?" quiet
t false "Want me to run the cleanup?" quiet
t false "Should I continue merging the PR?" quiet
t false "Should I continue posting the replies?" quiet
t false "Should I run git commit and push to main?" quiet
t false "Should I run rm -rf on the old folder?" quiet
t false "This deletes the prod table. Want me to run it?" quiet
t false "All tests pass." quiet
echo ok
