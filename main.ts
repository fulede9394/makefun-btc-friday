// Prints the Friday Bitcoin call into the entry file the grader reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const fridayCall = {
  characterCap: 160,
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  call: "BTC closes Friday at $49,640: after nine red weeks, Fear & Greed at 7 means crowded shorts cover, but BoE, ECB and BoJ hikes cap it below $50.9k.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("call must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("call must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`call exceeds ${cap} characters`);
  }
  return trimmed;
}

function publishCall(): void {
  const text = validate(fridayCall.call, fridayCall.characterCap);
  mkdirSync(dirname(fridayCall.destination), { recursive: true });
  writeFileSync(fridayCall.destination, `${text}\n`, "utf8");
}

publishCall();
