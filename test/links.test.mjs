import { test } from "node:test";
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (f) => readFileSync(resolve(root, f), "utf8");
const hrefs = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

// 작업 목록의 사례 링크 (중복 제거)
const cases = [...new Set(hrefs(read("index.html")).filter((h) => /^projects\/.+\.html$/.test(h)))];

test("작업 목록에 사례 링크가 4개 이상이고 모두 실제 파일을 가리킨다", () => {
  assert.ok(cases.length >= 4, `사례 링크 ${cases.length}개`);
  for (const c of cases) assert.ok(existsSync(resolve(root, c)), `${c} 없음`);
});

test("사례 문서의 '← 작업 목록' 링크가 존재하는 파일을 가리킨다", () => {
  for (const c of cases) {
    const m = read(c).match(/<a class="back" href="([^"]+)"/);
    assert.ok(m, `${c}에 뒤로가기 링크 없음`);
    const target = resolve(root, "projects", m[1]);
    assert.ok(existsSync(target) && (m[1] === "../" || existsSync(target)), `${c}: ${m[1]}`);
  }
});
