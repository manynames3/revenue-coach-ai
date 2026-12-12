import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/scenarios.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { scenarios, transcript, suggestedReply, reviewReply } = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

test("sample points match the score and add up to 100 possible points", () => {
  for (const scene of scenarios) {
    assert.equal(scene.rationale.reduce((sum, [, earned]) => sum + earned, 0), scene.score);
    assert.equal(scene.rationale.reduce((sum, [, , possible]) => sum + possible, 0), 100);
  }
});

test("free replies recognize each coaching goal and its distinct second turn", () => {
  for (const scene of scenarios) {
    const opening = reviewReply(scene, suggestedReply(scene));
    assert.ok(opening.recommended, scene.id);
    const missed = reviewReply(scene, "Can we move on?", true);
    assert.equal(missed.recommended, false);
    const follow = reviewReply(scene, missed.example, true);
    assert.ok(follow.recommended, scene.id);
    assert.notEqual(opening.buyer, follow.buyer);
    assert.equal(reviewReply(scene, "I agree.").recommended, false);
    assert.equal(reviewReply(scene, suggestedReply(scene) + " Last chance!").recommended, false);
  }
});

test("practice flags premature concessions and stacked questions", () => {
  const price = scenarios[0];
  assert.ok(reviewReply(price, "How did you arrive at that budget?").recommended);
  assert.equal(reviewReply(price, "Will a discount fit your budget?").recommended, false);
  assert.equal(reviewReply(price, "What was your budget? Can we sign?").recommended, false);
});

test("each practice moment has distinct branches and one coaching recommendation", () => {
  assert.equal(new Set(scenarios.map(s => s.id)).size, 3);
  for (const scene of scenarios) {
    assert.equal(transcript[scene.line][1], "Buyer");
    assert.equal(transcript[scene.line + 1][1], "Rep");
    assert.equal(new Set(scene.options.map(o => o.reply)).size, 3);
    assert.equal(scene.options.filter(o => o.recommended).length, 1);
    assert.match(suggestedReply(scene), /\?$/);
    for (const option of scene.options) {
      assert.ok(option.buyer.trim());
      assert.ok(option.feedback.trim());
    }
  }
});

test("demo quotes and scores match the signed-in synthetic example", async () => {
  const sample = await readFile(new URL("../../backend/app/sample_call.py", import.meta.url), "utf8");
  assert.ok(sample.includes(transcript.map(([time, role, line]) => `[${time}] ${role}: ${line}`).join("\n")));
  for (const scene of scenarios) {
    const skill = scene.skill.toLowerCase().replaceAll(" ", "_");
    assert.ok(sample.includes(`"${skill}": (${scene.score},`), scene.skill);
  }
});
