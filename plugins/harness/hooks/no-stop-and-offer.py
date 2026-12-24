#!/usr/bin/env python3
"""Stop hook: if a turn ends by offering a check or next step instead of doing it, send Claude back once."""
import json, re, sys

OFFER = re.compile(
    r"\b(?:want me to|should i|shall i|would you like me to|do you want me to)\b[^?\n]{0,25}?"
    r"\b(?:run|re-?run|test|re-?test|verify|double-check|continue|keep going|carry on|"
    r"start (?:on )?(?:the )?next|(?:add|attach|take) (?:the |a )?screenshots?|mark (?:it|the pr) ready)\b[^?\n]*\?", re.I)
# Steps that are the user's call, so asking about them is right.
USERS_CALL = re.compile(
    r"\b(?:prod(?:uction)?|live|deploy\w*|roll(?:ing)?[ -]?(?:out|back)|releas\w*|merg\w*|push\w*|rebas\w*|delet\w*|clean\w*|"
    r"safe ones|remov\w*|drop\w*|truncat\w*|wip\w*|rm|kill\w*|send\w*|post(?:s|ed|ing)?|repl(?:y|ies|ying)|messag\w*|"
    r"dms?|e-?mail\w*|invit\w*|notif\w*|pay\w*|buy\w*|charg\w*|refund\w*|cost\w*|install\w*|migrat\w*|apply\w*|"
    r"terraform|publish\w*|forc\w*|reset\w*|overwrit\w*|instead|or)\b", re.I)


def offer(text):
    text = text[-600:]
    for m in OFFER.finditer(text):
        before = re.split(r"(?<=[.!?])\s+|\n+", text[:m.start()].rstrip())[-1]
        if not USERS_CALL.search(before + " " + m.group(0)):
            return m.group(0).strip()


def final_text(path):
    """Last assistant text of the turn plus any wrap_up question."""
    text = ask = ""
    with open(path, errors="ignore") as f:
        for line in f:
            try:
                d = json.loads(line)
            except ValueError:
                continue
            if d.get("isSidechain") or d.get("type") not in ("user", "assistant"):
                continue
            content = (d.get("message") or {}).get("content")
            blocks = content if isinstance(content, list) else [{"type": "text", "text": content or ""}]
            if d["type"] == "user":
                if not any(b.get("type") == "tool_result" for b in blocks):
                    text = ask = ""
                continue
            for b in blocks:
                if b.get("type") == "text" and b["text"].strip():
                    text = b["text"]
                elif b.get("type") == "tool_use" and b.get("name", "").endswith("wrap_up"):
                    ask = str((b.get("input") or {}).get("ask") or "")
    return text, ask


def main():
    data = json.load(sys.stdin)
    if data.get("stop_hook_active"):
        return
    text, ask = final_text(data["transcript_path"])
    found = offer(data.get("last_assistant_message") or text) or offer(ask)
    if found:
        print(json.dumps({"decision": "block", "reason": (
            f'You ended with "{found}". If that step is part of what the user asked for or is needed to prove '
            "the work, do it now and report the result. If it needs the user's approval, is blocked, or is "
            "outside the request, don't do it: say why in one line and stop.")}))


if __name__ == "__main__":
    try:
        main()
    except Exception:
        pass  # never trap a session because the hook itself broke
