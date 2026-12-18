import test from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/data/projects.ts";
import { experience } from "../src/data/experience.ts";
import { getExperienceCopy } from "../src/data/locales/experience.ts";
import { projectCopyId } from "../src/data/locales/projects.ts";
import { chapters, layers } from "../src/data/story.ts";
import { pose } from "../src/story/progress.ts";
test("legacy archive and localized story", () => {
  assert.equal(projects.length, 19);
  assert.equal(experience.length, 7);
  const ids = projects.map((p) => p.id);
  for (const [i, p] of projects.entries()) {
    assert.equal(p.id, "q" + String(i + 1).padStart(3, "0"));
    assert.ok(p.filters.length);
    assert.ok(!p.demoUrl?.includes("example.com"));
    for (const copy of [p, projectCopyId[p.id]])
      assert.ok(copy.title && copy.description && copy.sector);
  }
  for (const item of experience) {
    const id = getExperienceCopy("id", item);
    assert.notEqual(id, item);
    assert.ok(id.role && item.role && id.summary && item.summary);
    if (item.projectId) assert.ok(ids.includes(item.projectId));
  }
  assert.equal(new Set(chapters.map((c) => c.id)).size, 6);
  for (const chapter of chapters) {
    if (chapter.project) assert.ok(ids.includes(chapter.project));
    for (const lang of ["id", "en"]) assert.ok(chapter.name[lang] && chapter.body[lang]);
  }
});
test("layer intervals and reverse scroll", () => {
  assert.deepEqual(
    layers.map((l) => l.node),
    ["Display", "Interface", "Logic", "Integration", "Backplate"],
  );
  assert.deepEqual(pose(-1), pose(0));
  assert.deepEqual(pose(2), pose(1));
  assert.deepEqual(pose(0).depths, pose(1).depths);
  for (const [i, l] of layers.entries()) {
    for (const lang of ["id", "en"]) assert.ok(l.title[lang] && l.body[lang]);
    assert.equal(l.start, layers[i - 1]?.end ?? 0.15);
    assert.ok(l.start < l.end);
    assert.equal(pose(l.start).active, i);
    assert.equal(pose(l.end).active, i === 4 ? -1 : i + 1);
  }
  const points = Array.from({ length: 101 }, (_, i) => i / 100);
  const forward = points.map(pose);
  assert.deepEqual(points.reverse().map(pose).reverse(), forward);
  for (const { depths } of forward) assert.ok(depths.every((z, i) => i === 0 || z < depths[i - 1]));
});
