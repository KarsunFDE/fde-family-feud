# Host Answer Key — FDE Family Feud (Weeks 1–3)

**How to run it (read this first).**
1. Open `index.html` (projected) on screen 1; keep THIS doc open on screen 2.
2. Read the question aloud. A team guesses. If it's on the board, click that slot to flip it (points → round pot). If not, hit **STRIKE**. 3 strikes → the other team gets one steal guess; if right, click **Award Pot** to them.
3. The **trap** column flags the tempting *pure-developer* answer that ranks LOW or isn't on the board — call it out: "That's the dev instinct, but an FDE thinks about the *outcome*."
4. Point values per board sum to ~100; higher rank = more "survey" support (= how heavily the brief emphasizes it). Fast Money is the finale — first to 200 wins.

**Legend:** ⭐ = the FDE-thinking answer to reward out loud. 🪤 = trap / low-value dev answer.

---

## Board 1 — FDE Mindset
**Q: We surveyed 100 FDEs: name something a GREAT FDE does on their FIRST customer site visit.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Watch the customer do their real job (observe the workflow) | 35→**33** | ⭐ "Become a user before you become a builder." #1 first-90-days behavior. — brief Part 4 / S2 | |
| 2 | Find the daily papercut nobody complains about (the 45-min Excel ritual) | 24 | Highest-leverage fix is the pain they've stopped noticing. — Part 4 / S2 | |
| 3 | Listen for the problem BEHIND the request (XY problem) | 18 | Customers ask for Y when they need X. — Part 3 / S2 | |
| 4 | Build a glossary / learn the domain language | 11 | Speak their vocabulary; beats the telephone game. — Part 4 / S2 | |
| 5 | Ship one small fix before leaving (build trust) | 9 | Early credibility = points to spend later. — Part 3+4 / S2 | |
| 6 | Come in hot with strong opinions / start coding immediately | 5 | 🪤 Named anti-pattern — learn first 30 days. — Part 5 / S2 | 🪤 |

---

## Board 2 — FDE Mindset
**Q: We surveyed 100 FDEs: name a TRAP or anti-pattern that gets forward-deployed engineers in trouble.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Solving the wrong problem (building Y, not X) | 30 | ⭐ Most common, most expensive mistake. — Part 5 / S2 | |
| 2 | Overengineering (config engine when a SQL query was needed) | 24 | 2 wks on fuzzy-match dedup; customer just needed the answer by Friday. — Part 5 / S2 | |
| 3 | Building without seeing the real data (the Cassandra OOM story) | 18 | epoch-1970 date → 2.3M keyspaces → 14TB RAM → OOM. — Part 5 / S2 | |
| 4 | Overpromising ('done Monday' → delivered Wednesday) | 12 | Underpromise + overdeliver instead. — Part 3+5 / S2 | |
| 5 | Retreating into code when a meeting gets tense | 9 | Stay present, don't hide behind the laptop. — Part 5 / S2 | |
| 6 | Throwing it over the wall / can't set boundaries | 7 | The old SI model the FDE corrects; saying no is survival. — Part 5 / S2 | |

---

## Board 3 — FDE Mindset
**Q: Name one of the 6 TRAITS that separate a GREAT FDE from a good one.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Relentlessly curious about the customer's world (surfaces unarticulated problems) | 28 | ⭐ Surfaces the problem they gave up on. Trait #1. — Part 2 / S2 | |
| 2 | Owns outcomes, not the ticket (without authority) | 23 | The analyst's morning 45 min shorter > the merged PR. — Part 1+2 / S2 | |
| 3 | Calibrates engineering to the situation (no over/under-engineering) | 18 | Robust system vs. a script that just works. Trait #2. — Part 2 / S2 | |
| 4 | Communicates across audiences (CTO vs eng lead) | 13 | One page, no jargon. Trait #3. — Part 2 / S2 | |
| 5 | Stays calm when things break | 10 | CEO-demo-crash: fixed in 4 min. Trait #4. — Part 2 / S2 | |
| 6 | Knows when to push back — with an alternative, not a no | 8 | Understand the real need first. Trait #6. — Part 2 / S2 | |

---

## Board 4 — FDE Mindset
**Q: An FDE is MEASURED on ___ — name a KPI of forward-deployed success.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Time-to-value / time-to-deployment | 28 | ⭐ Top KPI. How fast real value lands. — Part 4 / S7 | |
| 2 | Adoption & active usage (not shelfware) | 25 | Adopted software is worth infinitely more than shelfware. — Part 3+4 | |
| 3 | The customer OUTCOME actually achieved | 20 | Outcomes over outputs. — Part 1 / S2 | |
| 4 | Renewal / expansion | 12 | The deployment flywheel. — Part 4 / S7 | |
| 5 | Product feedback fed back to product development | 8 | Field pain → better product. — Part 3+4 / S7 | |
| 6 | Lines of code shipped / number of PRs merged | 7 | 🪤 Pure-dev output metric — NOT how an FDE is measured. — Part 1 (anti) / S2 | 🪤 |

---

## Board 5 — FDE Mindset
**Q: What is the SINGLE MOST IMPORTANT question in an FDE's toolkit? (Name the family of questions an FDE asks.)**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | "What are you trying to accomplish?" (the X behind the Y) | 40 | ⭐ Brief calls this THE most important question. Runaway #1. — Part 3 / S2 | |
| 2 | "Can I watch you do this for real?" | 22 | Become a user before a builder. — Part 4 / S2 | |
| 3 | "What happens today when this breaks / who gets the call?" | 16 | Mom Test — ask about their life, not your idea. — Part 3 / S2 | |
| 4 | "What does success look like in 6 months?" (the outcome) | 13 | Anchors on outcome. — Part 1 / S2 | |
| 5 | "Does this discussion have to be a meeting, and do I have to be there?" | 9 | FDE time-discipline. — Part 8 / S1 | |

---

## Board 6 — FDE Mindset
**Q: Why does AI make the FDE model the DEFAULT now? Name a reason.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | You can't throw an LLM over the wall — it needs ongoing tuning/eval/adjustment | 34 | ⭐ AI makes deployment HARDER, not easier. — Part 6 / S2+S9 | |
| 2 | The valuable engineer does what AI can't: sit with a customer, own the outcome | 26 | Durable skill = understand the real problem. — Part 6 / S2 | |
| 3 | AI labs (Anthropic, OpenAI, xAI) are all building FDE-style functions | 18 | They copy the Palantir model. — Part 6 / S9 | |
| 4 | Adoption gap: models are powerful but enterprises can't operationalize alone | 13 | Someone bridges capability → outcome. — Part 6 / S10 | |
| 5 | Federal/regulated deployment needs an owner to defend it (CIO/OIG) | 9 | Karsun thesis: AI into a brownfield, defended to a CO. — Part 6 / S2 | |

---

## Board 7 — FDE Mindset
**Q: Name a way an FDE earns the RIGHT to push back on a customer.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Deliver consistently / be right (credibility = points you can spend) | 32 | ⭐ Earn the right to disagree by being right. — Part 3 / S2 | |
| 2 | Understand the real need FIRST, then offer an alternative (not a no) | 27 | Push-back is finding the right solution. — Part 2 / S2 | |
| 3 | Frame the why in their language (revenue, renewal, their own words) | 19 | Own outcomes without authority. — Part 2 / S2 | |
| 4 | Underpromise and overdeliver to build a trust bank | 13 | "Done Wed, finished Tue." — Part 3 / S2 | |
| 5 | Show up in the room (short-circuit the telephone game) | 9 | In-person = less message decay. — Part 3 / S2 | |

---

## Board 8 — Technical — LLM Essentials
**Q: Name a way an LLM FAILS you in production.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Hallucination (confident wrong answer — e.g. a fake FAR clause) | 30 | ⭐ W1 Thu anchor; "48 CFR 47.305-2" fake-citation thread. FDE: never ship a guess. — W1 Thu | |
| 2 | Wrong / hallucinated tool call (calls the wrong function or bad args) | 21 | W3 agentic failure — wrong function or bad args. — W3 Tue | |
| 3 | Cost blowup (reached for the biggest model) | 16 | W1 Thu cost structure. FDE: calibrate, don't reach for the biggest. — W1 Thu | |
| 4 | Context overflow / window exceeded | 13 | W1 Fri context engineering. — W1 Fri | |
| 5 | Latency / slow streaming response | 11 | W1 Thu streaming. — W1 Thu | |
| 6 | Prompt injection (untrusted input hijacks the prompt) | 9 | OWASP LLM01 (W4), surfaces W2 Fri. — W2 Fri / W4 | |

---

## Board 9 — Technical — LLM Essentials
**Q: Name a technique to make an LLM call PRODUCTION-SAFE.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Structured JSON output | 26 | W1 Fri — typed shape downstream code can trust. — W1 Fri | |
| 2 | Output validation gates (Pydantic schema on the response) | 24 | W1 Fri + debt Item 4 (no schema on 4 AI endpoints). — W1 Fri / W2 | |
| 3 | Retry logic with backoff | 18 | W1 Thu — "just enough" resilience, calibrated. — W1 Thu | |
| 4 | Human In The Loop (HITL) escalation | 16 | W1 Fri HITL #1 — escalate when unsure. — W1 Fri | |
| 5 | Context engineering / compression (assemble just the right context) | 9 | W1 Fri dynamic context assembly. — W1 Fri | |
| 6 | Prompt evaluations / lifecycle management | 7 | W1 Fri — measure prompts as they evolve. — W1 Fri | |

---

## Board 10 — Technical — RAG
**Q: Name a DECISION you must make when designing a RAG system.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Chunking strategy (how you split the corpus) | 24 | W2 Mon ADR + Tue impl (parent-child, contextual compression). — W2 | |
| 2 | Embedding model choice (e.g. Bedrock Titan Embeddings v2) | 22 | W2 Mon ADR; Tue real InvokeModel. — W2 Tue | |
| 3 | Vector store choice (MongoDB Atlas Vector Search) | 18 | Collocated w/ doc store; Pinecone listed-but-unused (Item 7). — W2 | |
| 4 | Retrieval mode (dense vs sparse/BM25 vs hybrid + RRF) | 16 | W2 Tue: $vectorSearch + $search + RRF. — W2 Tue | |
| 5 | Citation grounding (link every quote to its source chunk) | 12 | W2 Thu — link quote to source chunk. FDE: "show the data." — W2 Thu | |
| 6 | Evaluation pattern (faithfulness / recall / precision harness) | 8 | W2 Fri RAGAS-style; faithfulness regression blocks PR. — W2 Fri | |

---

## Board 11 — Technical — RAG
**Q: The Contracting Officer asks: FAR vs DFARS timing conflict — name what your RAG system MUST get right.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Resolve clause precedence (DFARS supplements FAR — 48 CFR §201.104) | 30 | ⭐ W2 Tue war-room; the precedence rule must be encoded. — W2 Tue | |
| 2 | Retrieve from BOTH sources (don't miss the DFARS supplement) | 24 | Folder-walk bug dropped DFARS 215.3xx entirely. — W2 Tue/Wed | |
| 3 | Cite the exact clause + revision date | 18 | Auditable, reproducible for the CO. — W2 Thu | |
| 4 | Escalate to the Contracting Officer when faithfulness is low | 16 | needs_human_review envelope; only CO publishes. — W2 Thu | |
| 5 | Filter by agency_id (no cross-tenant clause leak) | 12 | Item 10 — DLA must not see a GSA-FAS draft clause. — W2 Wed | |

---

## Board 12 — Technical — Agentic
**Q: Name a MULTI-AGENT anti-pattern.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Multi-agent when a single ReAct agent would do (overengineering) | 30 | ⭐ FDE calibration in technical form — don't overengineer. — W3 Tue/Wed | |
| 2 | No HITL gate between handoffs (e.g. consensus → SSA) | 22 | FAR 15.308 SSA authority can't be delegated to an agent. — W3 Wed | |
| 3 | Unbounded fan-out / runaway agent loops (cost + latency blowup) | 18 | W3 Thu cost & latency mgmt. — W3 Wed/Thu | |
| 4 | Non-idempotent state-mutating tools (double-writes on retry) | 18 | W3 Tue idempotency is mandatory once agents retry. — W3 Tue | |
| 5 | Lost audit trail across handoffs (no correlation IDs) | 12 | Debt Item 6 — cross-service write boundaries. — W3 Thu | |

---

## Board 13 — Technical — Agentic / HITL
**Q: Name a reason to keep a HUMAN IN THE LOOP.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | Legally/contractually the human can't delegate the decision (SSA, CO) | 28 | ⭐ FAR 15.308 SSA + 15.206 amendments. interrupt_before the irreversible node. — W3 Mon/Thu | |
| 2 | Low model confidence / faithfulness check failed | 24 | W2 Thu HITL #2 — escalate, don't guess. — W2 Thu | |
| 3 | Irreversible / high-blast-radius action (record_award, publish) | 20 | W3 Thu interrupt_before. Hard interrupt before point of no return. — W3 Thu | |
| 4 | Need an auditable, defensible record (OIG reproducibility) | 16 | Human approval = the audit trail you defend. — W3 Thu | |
| 5 | It's a named authority boundary, not just a confidence check | 12 | Soft vs hard interrupts. — W3 Thu | |

---

## Board 14 — Brownfield Modernization
**Q: Name a change you make migrating acquire-gov off its legacy stack.**

| Rank | Answer | Pts | Rationale / source | Trap? |
|------|--------|-----|--------------------|-------|
| 1 | javax.* → jakarta.* namespace (Spring Boot 3.x mandate) | 30 | SB 3.x is the Jakarta EE 9+ generation; must change to compile. — SB brief | |
| 2 | AWS SDK v1 → v2 (com.amazonaws.* → software.amazon.awssdk.*) | 24 | v1 EOS 31 Dec 2025; v2 immutable builders + Response (not Result). — AWS brief | |
| 3 | Spring Boot 2.7.18 → 3.5.x (and Java 11 → 17/21) | 20 | 2.7.18 OSS-unsupported since 2023; J21 virtual threads on the table. — SB brief | |
| 4 | Run OpenRewrite recipe (UpgradeSpringBoot_3_5) — automate the mechanical churn | 16 | Calibrate effort — automate mechanical churn, review the diff. — SB brief / W4 | |
| 5 | WebSecurityConfigurerAdapter → SecurityFilterChain bean | 10 | Spring Security 6 removed the adapter. — SB brief | |

---

## FAST MONEY (finale — first to 200 wins)

| # | Question | Top answer | Pts | Source |
|---|----------|-----------|-----|--------|
| 1 | In one phrase: what does an FDE OWN? | Customer outcomes (not outputs/tickets) | 38 | brief Part 1 / S2 |
| 2 | The single most important FDE question is...? | "What are you trying to accomplish?" | 42 | brief Part 3 / S2 |
| 3 | Software that sits on a shelf is worth ___ vs software that gets ___. | Nothing vs adopted | 33 | brief Part 3 / S2 |
| 4 | When the LLM isn't sure, the FDE move is...? | Escalate to a human (HITL) — don't ship a guess | 30 | W2 Thu HITL #2 |
| 5 | Before you build, an FDE first becomes a ___. | User (become a user before a builder) | 36 | brief Part 3 / S2 |

> Note: Board 1's #1 answer shows as **33** on screen (point values were normalized so each board sums to ~100). The host-key keeps the FDE rationale; the on-screen number is the canonical one.
