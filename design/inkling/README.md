# Inkling 2 Mini design experiment

This directory keeps the prompts, raw responses, and rendered previews for the
Inkling design experiment. The supervising agent used its normal model
(DeepSeek Flash); only the design requests were routed to the civic model.

## Route

- Provider: `phone-civic`
- Model: `phone-civic/inkling2-mini-civic`
- Backend: local civic HTTP chat-completions endpoint, OpenAI-compatible
- Context window: 4,096 tokens
- Thinking: off
- Runs: sequential

## Run 1 — visual direction

- Prompt: `prompt-01-direction.txt`
- First attempt: fresh one-shot gateway request via
  `openclaw capability model run --gateway --agent website-builder --model phone-civic/inkling2-mini-civic --thinking off`.
  The gateway CLI returned a 120,000 ms timeout after 121.38 s. The request had
  already been sent, so no output was retained. This is recorded, not treated
  as a model result.
- Direct local backend: `temperature=0.35`, `top_p=0.9`, `max_tokens=360`.
- Wall time: 230.30 s.
- Usage: 225 prompt tokens, 360 completion tokens, 585 total.
- Finish reason: `length` (output cap reached).
- Output: `direction-01.txt` (195 words), capped during the mobile reading
  order section. The navigation model section was not reached.

## Run 2 — homepage header/hero fragment

- Prompt: `prompt-02-hero.txt`
- Direct local backend: `temperature=0.3`, `top_p=0.9`, `max_tokens=700`.
- Wall time: 294.44 s.
- Usage: 288 prompt tokens, 700 completion tokens, 988 total.
- Finish reason: `length`.
- Output: 68 lines, all CSS. It stopped mid-value at
  `.subtitle { font-family: "Courier New", mono` and never reached the body.
- Raw response: `raw/hero-02.response.json`

## Run 3 — smaller recovery slice

- Prompt: `prompt-03-hero-recovery.txt`
- Direct local backend: `temperature=0.3`, `top_p=0.9`, `max_tokens=450`.
- Wall time: 203.63 s.
- Usage: 292 prompt tokens, 450 completion tokens, 742 total.
- Finish reason: `length`.
- Output: header, hero, and two and a half cards. It stopped at
  `<p>Voice-first email</p><` and did not emit a style block.
- Raw response: `raw/hero-03.response.json`

## Rendered previews

- `rendered/inkling-original.html` — a reconstruction of run 2's CSS and
  run 3's body. The only completion is a labelled block for classes run 2 did
  not reach, the third card, and closing tags.
- `rendered/inkling-edited.html` — the repaired variant. See
  `design/COMPARISON.md` for the change list.
- Served previews: `/design/inkling/original.html` and
  `/design/inkling/edited.html`.

## Notes

- The first request was intentionally capped at 360 output tokens to keep the
  run bounded. The cap was reached, so the direction is a partial response.
- The second request is a smaller, concrete slice: a self-contained header and
  hero fragment. It is rendered before any repairs.
- The original civic endpoint health check (`GET /v1/models`) returned 200
  before the runs.
