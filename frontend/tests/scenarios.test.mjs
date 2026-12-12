import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../lib/scenarios.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { scenarios, transcript, suggestedReply } = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));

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
