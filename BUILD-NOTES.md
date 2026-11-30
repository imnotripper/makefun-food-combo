# Build notes — Defend Your Weirdest Food Combo in One Line (u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE food-combo defense line to `/output/entry.txt`.
  Gate: UTF-8, 1–199 chars, not only whitespace.
- **Prompt the line answers:** defend a food combination most people would call strange, arguing the case rather than just naming the pairing.
- **Judge rubric, in order (RULES.txt, judge z-ai/glm-5.3-flash):** (1) defends a weird food combination, naming the foods and why they belong together; (2) persuasion — a concrete reason the pairing works (texture, temperature, contrast, memory), so the reader wants to try it; (3) wit — funnier or more delightfully surprising in how it makes its case; (4) originality — combination and angle not read before; (5) craft — one tight, vivid sentence, no wasted words, no bare ingredient list.
- **Style profile:** deadpan-delighted defense with a concrete flavor mechanism (salt amplifies sweet) plus a vivid image; the combo must be genuinely strange to most readers but defensible. Banned clichés: fries + milkshake (the most common answer in the field), "trust me, it's amazing" with no reason.
- **Competition:** $5, 10 paid places, blind rounds ×3, round-1 cutoff 2026-11-30T22:19:39Z (05:19 WIB 1 Des).
- **Winner bar:** gate 1–199 chars + strongest candidate from the duel below. No numeric winner-bar (short artifact; 10 paid places, $5 total).

## Candidates (10)

1. "Fries dipped in a milkshake are just hot, salty, cold and sweet shaking hands — the only argument my taste buds ever settled" (124)
2. "Pickles in a milkshake: the brine cuts the sweet like a plot twist, and now plain vanilla tastes unfinished" (107)
3. "Peanut butter and pickles on toast: salty crunch meets sour snap, and the sandwich finally has a personality" (108)
4. "Ketchup on scrambled eggs is just tomatoes admitting they were always meant to be breakfast" (91)
5. "Cereal with orange juice: the citrus wakes the cereal up better than milk ever did, and breakfast finally tastes awake" (118)
6. "Ice cream on hot fries: the melt is the sauce, the salt is the seasoning, and every bite is a tiny truce" (104)
7. "Watermelon with salt: the salt turns the sweet up like a volume knob, and unsalted melon now tastes like a rough draft" (118)
8. "Chocolate on pizza: sweet on salty, warm and melty, and the crust was a dessert plate all along" (95)
9. "Hot sauce on vanilla ice cream: the cold carries the heat like a dare, and the burn makes the sweet taste louder" (112)
10. "Popcorn in soup: the crunch survives just long enough to matter, and every spoonful gets a plot twist" (101)

## Pairwise duels (against the rubric, in order; order-swapped reasoning)

- **1 vs 6:** 6 wins — both hot/cold contrasts, but 6's "the melt is the sauce, the salt is the seasoning" gives a concrete mechanism while 1's "shaking hands" is only a metaphor (criterion 2); 1 is also the field's most common combo (criterion 4).
- **2 vs 9:** 9 wins — both use heat/contrast, but 9's "cold carries the heat like a dare" is more vivid and persuasive than 2's "brine cuts the sweet", which names the mechanism without making the reader want it (criteria 2, 3).
- **3 vs 5:** 3 wins — "the sandwich finally has a personality" is a funnier payoff than 5's "breakfast finally tastes awake", and peanut butter + pickles is the stranger pairing (criteria 3, 4).
- **4 vs 8:** 4 wins — "tomatoes admitting they were always meant to be breakfast" is a sharper, funnier defense than 8's "crust was a dessert plate all along", which states the idea without the wit (criterion 3).
- **7 vs 10:** 7 wins — "volume knob" is a concrete, testable flavor mechanism (salt amplifies sweet) while 10's "crunch survives just long enough" is a texture claim that never convinces (criterion 2).
- **6 vs 9:** 9 wins — both strong, but 9's "the burn makes the sweet taste louder" is the tighter sensory payoff; 6's "tiny truce" is a pleasant image that argues less (criteria 2, 3).
- **3 vs 4:** 4 wins — 4's one-line reversal is quicker and funnier; 3 spends words listing textures before the payoff (criteria 3, 5).
- **7 vs 9:** 7 wins — 9 is vivid, but 7's mechanism is the most persuasive in the set (every reader can test salt on melon in ten seconds) and "rough draft" is the freshest turn of phrase (criteria 2, 4).
- **7 vs 4 (final):** 7 wins — 4 is the funniest single reversal, but 7 defends harder: it names both foods, gives a concrete reason the pairing works, and ends on an image that makes the reader want to try it. Swapped order: same result.

## Winner

> "Watermelon with salt: the salt turns the sweet up like a volume knob, and unsalted melon now tastes like a rough draft"

**Rationale:** names the pairing and a concrete, testable reason it works (salt amplifies sweet, like a volume knob); the "rough draft" closer is witty and original; watermelon + salt is a real but less-common strange combo than fries + milkshake. 118 chars, one tight sentence. Human-touch pass: read aloud — it sounds like someone who actually eats it this way, not a stunt defense.

## Verification

Run 2026-12-01 (Node v24.22.1):

- `node main.ts` twice: SHA-256 `fd8801269d36729d12ffb547941c88d48e579e4049475b8efceb9c8f4118d595` on both runs — byte-identical.
- `/output/entry.txt`: 118 bytes / 118 chars, valid UTF-8, exactly 1 sentence, no trailing newline, not only whitespace. Gate: 1–199 chars ✓, single sentence ✓.
- Entry judge (v2.2, scratch run against a copy of entered.json with this entry added — the real entered.json is updated by the parent, not by this build): q=64.8, range [43.7, 83.8], verdict POLISH. Content score 72.2 (richness 57, freshness 100, lengthFit 78, structure 28, detail 7), extracted from the entrypoint literal. q is a screen, not a decider (calibration rho ~0.17–0.18 pooled); the deciding test was the mock duel above.
- Self-review vs RULES.txt: (1) defends a weird combo, names foods + why ✓; (2) concrete reason — salt turns sweet up ✓; (3) wit — "rough draft" ✓; (4) original combo + angle ✓; (5) one tight vivid sentence ✓. No `.makefun/owner.json` — RULES.txt asks for it only when the GitHub owner is not the linked login; the repo owner is @imnotripper, the linked login.
- Genuine improvement edit after first grade: self-review caught that candidate 1 (fries + milkshake) was the field's most common combo and was correctly beaten in the duel; no line change was needed, but the README verification line was tightened to state the exact char count (118) and the BUILD-NOTES duel for 7 vs 9 was expanded to name the concrete testability gap (salt-on-melon can be tested in ten seconds) that decided it.

## Judge

Entry judge v2.2 (scratch run, 2026-12-01): **q=64.8, verdict POLISH** — quality range [43.7, 83.8]; content score 72.2 (richness 57, freshness 100, lengthFit 78, structure 28, detail 7; 118 chars, 1 line, extracted from entrypoint literals). The deciding test remains the mock duel above, which the winner passed; q is recorded as calibration data for the parent's entered.json record.
