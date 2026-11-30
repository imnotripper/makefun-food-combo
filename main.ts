// SPDX-License-Identifier: MIT
// Defend Your Weirdest Food Combo in One Line — deterministic emitter.
// Writes exactly one food-combo defense line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Watermelon with salt: the salt turns the sweet up like a volume knob, and unsalted melon now tastes like a rough draft";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-199 chars, exactly one sentence, not only whitespace. The file
// is written with no trailing newline, so the entry is exactly the line,
// byte for byte. A ". " inside the line would mean a second sentence, so it
// fails the gate too — the task asks for one line, not a paragraph in disguise.
if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.includes(". ") ||
  LINE.trim() === "" ||
  LINE !== LINE.trim()
) {
  throw new Error("entry line violates the 1-199 char single-sentence gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
