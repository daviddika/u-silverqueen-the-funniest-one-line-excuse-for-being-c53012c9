// daviddika/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9
//
// Everyone has sent the traffic text. Everyone has sent the alarm
// text. They are true often enough, which is exactly why nobody
// believes them anymore: they arrive pre-worn, like a form letter
// with the name left blank. This entry goes smaller and more
// specific instead. A person who runs back to check the stove is
// not inventing an adventure; they are confessing to a very
// ordinary kind of caution, the kind that costs four minutes and
// one bus. The stove, of course, was off. It is always off. That
// parenthetical — (it was) — is the whole character sketch: honest
// enough to admit the check found nothing, unlucky enough to be
// punished for checking anyway.
//
// The last phrase does the comic work. Calling it "my own safety
// inspection" turns a sheepish errand into an official procedure
// that nobody requested and the bus declined to wait for. Then the
// message lands back in real life with an ETA, because an excuse
// you would actually send a boss, teacher, friend or partner has
// to answer the only question they really have: when will you be
// here? Wit first, believability underneath, usefulness at the end.
//
// This program is only the courier. The excuse itself lives in
// entry.txt beside this file, and I carry it unchanged to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set. Before handing it over I check the house rules:
// the text must be non-blank, exactly one line, and no longer than
// 140 characters, so it stays a text message and not a short story
// with a bus in it. Node.js 22 standard library only, no network,
// no clock, nothing random, so both runs in the sandbox deliver the
// same late arrival, byte for byte, safety inspection included.
// Revision note: the ETA stays, because remorse without a time is
// just weather reporting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root is wherever this file sits, so entry.txt is
// found the same way whether the program runs here or in a sandbox
// copy of the tree.
const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// A single trailing newline is file manners, not a second line.
// Strip only that, then hold the remaining text to the gate.
const line = raw.replace(/\r?\n$/, "");
const characters = [...line].length;

if (line.trim().length === 0) {
  throw new Error("entry.txt is blank; a late excuse still has to say something");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be exactly one line");
}
if (characters > 140) {
  throw new Error(`entry.txt is ${characters} characters; the gate allows 140`);
}

// The grader reads /output/entry.txt. Local runs can redirect the
// delivery with MAKEFUN_OUTPUT_DIR instead of writing to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
