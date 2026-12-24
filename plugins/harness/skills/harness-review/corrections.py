#!/usr/bin/env python3
"""List the user's recent short prompts that look like corrections, plus token use by model. Usage: corrections.py [days]"""
import collections, glob, json, os, re, sys, time

days = int(sys.argv[1]) if len(sys.argv) > 1 else 7
since = time.time() - days * 86400
iso = time.strftime("%Y-%m-%dT%H:%M:%S", time.gmtime(since))
HINT = re.compile(
    r"\b(again|still|why|i (?:told|said|asked)|already|don'?t|never|always|stop|wrong|missed|forgot|didn'?t|instead|"
    r"are you sure|verify|proof|too (?:long|much|many)|jargon|short|not working|yourself|better|shallow|remember)\b", re.I)
SKIP = ("<", "Caveat:", "This session is being continued", "[Request", "Base directory", "Background from", "Task from", "You are ", "Something went wrong while", "The app was quit")
RETRY = re.compile(r"(?:try|push|clean|run)(?: it)? again[.!]?", re.I)

seen, found = set(), []
usage = collections.defaultdict(lambda: [0, 0, 0])
for f in glob.glob(os.path.expanduser("~/.claude/projects/**/*.jsonl"), recursive=True):
    if os.path.getmtime(f) < since:
        continue
    sub = "/subagents/" in f
    for line in open(f, errors="ignore"):
        if '"type":"user"' not in line and '"usage"' not in line:
            continue
        try:
            d = json.loads(line)
        except ValueError:
            continue
        if d.get("timestamp", "") < iso:
            continue
        m = d.get("message") or {}
        if d.get("type") == "assistant":
            u, k = m.get("usage"), m.get("id")
            if u and k not in seen:
                seen.add(k)
                row = usage[(m.get("model"), "helper" if sub else "main")]
                row[0] += u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0) + u.get("input_tokens", 0)
                row[1] += u.get("output_tokens", 0)
                row[2] += 1
            continue
        if sub or d.get("type") != "user" or d.get("isMeta") or d.get("isSidechain") or d.get("toolUseResult") or d.get("entrypoint") == "sdk-cli":
            continue
        c = m.get("content")
        if isinstance(c, list):
            c = "\n".join(b.get("text", "") for b in c if b.get("type") == "text")
        c = re.sub(r"<([a-z_-]+)\b[^>]*>.*?</\1[^>]*>", "", c or "", flags=re.S).strip()
        key = (d.get("timestamp"), c[:80])
        if not c or c.startswith(SKIP) or len(c) > 400 or key in seen or RETRY.fullmatch(c) or not HINT.search(c):
            continue
        seen.add(key)
        found.append((d["timestamp"][:10], f.rsplit("/", 1)[-1][:6], os.path.basename(d.get("cwd", ""))[:22], " ".join(c.split())[:220]))

print(f"# Last {days} days: {len(found)} possible corrections (keyword match, so expect false hits)")
for r in sorted(found)[-250:]:
    print(" | ".join(r))
print("\n# Tokens: model, where, context read (M), output (M), calls")
for k, v in sorted(usage.items(), key=lambda x: -x[1][0]):
    print(*k, round(v[0] / 1e6, 1), round(v[1] / 1e6, 2), v[2])
