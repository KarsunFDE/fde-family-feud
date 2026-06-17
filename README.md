# FDE Family Feud — Weeks 1–3

An interactive, Family Feud-style review game for the **Karsun-FDE 6-Week Intensive** (Weeks 1–3 + a light touch of brownfield modernization). The game rewards the **Forward Deployed Engineer (FDE) mindset** — owning customer outcomes, asking *"what are you trying to accomplish?"*, calibrating engineering to the situation — alongside the W1–W3 technical spine (LLM essentials, RAG, agentic systems, HITL).

The instructor runs this live as **host** on a projected screen; learners split into 2 teams (or 3 pairs rotating). Keep [`HOST-GUIDE.md`](HOST-GUIDE.md) open on a second screen for the ranked answers, point values, and the FDE rationale behind each.

## Run locally

It's pure static HTML/CSS/JS — no build step. The board data is fetched from `data/boards.json`, so serve over HTTP (browsers block `fetch` on `file://`):

```bash
python3 -m http.server
# then open http://localhost:8000
```

## How to play

- **14 survey boards** + a **Fast Money** finale. Host poses the question; teams guess; click a numbered slot to flip it and reveal the answer + points (added to the round pot). A wrong guess is a **STRIKE** (giant red X); 3 strikes lets the other team steal.
- **Award Pot** buttons move the accumulated pot to a team's score.
- Toggle **sound** (Web Audio ding/buzzer, off by default).
- Keyboard shortcuts on the board: `←`/`→` prev/next board, `X` strike, `1`–`9` flip that slot.

## Deploy (GitHub Pages)

`.github/workflows/pages.yml` deploys the **whole repo root** on every push to `main` — no build. Enable Pages → "GitHub Actions" in repo settings.

**Pages URL:** _<set after first deploy>_

## Notes

- All content is **client-side** in `data/boards.json` — edit that file to retune questions, answers, or point values (values per board sum to ~100).
- The public board never renders the `rationale`/`source` fields — those are host-only and live in `HOST-GUIDE.md`.
- Content is grounded in `research/fde-mindset-20260617.md` (the FDE mindset brief) and the W1–W3 curriculum.
