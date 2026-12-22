#!/usr/bin/env node
// 마켓플레이스 검사: node scripts/check.mjs
// 1) marketplace.json 규칙(이름 kebab-case, 중복 없음, github 출처는 40자 sha로 고정)
// 2) 고정한 커밋에 MCP 서버 파일과 skills/<이름>/SKILL.md가 실제로 있는지(GitHub에서 확인, 키 없음)
// 3) 설명과 README에 적은 MCP 도구가 고정한 커밋의 서버 코드에 등록된 도구와 같은지(고정 커밋만 올리고 글을 안 고친 것을 잡음)
// 4) 공식 검사 `claude plugin validate --strict .` (claude가 설치돼 있을 때)
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const m = JSON.parse(readFileSync(new URL("../.claude-plugin/marketplace.json", import.meta.url), "utf8"));
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const errors = [];
const need = (ok, msg) => { if (!ok) errors.push(msg); return !!ok; };

need(kebab.test(m.name), `marketplace 이름이 kebab-case가 아님: ${m.name}`);
need(m.owner?.name, "owner.name 없음");
need(new Set(m.plugins.map((p) => p.name)).size === m.plugins.length, "플러그인 이름 중복");

for (const p of m.plugins) {
  const s = p.source;
  need(kebab.test(p.name), `${p.name}: 이름이 kebab-case가 아님`);
  need(p.description, `${p.name}: description 없음`);
  if (s?.source !== "github") continue;
  if (!need(/^[0-9a-f]{40}$/.test(s.sha ?? ""), `${p.name}: github 출처는 40자 sha로 고정할 것`)) continue;
  // ${CLAUDE_PLUGIN_ROOT}/경로 로 적힌 파일과 같은 이름의 스킬이 그 커밋에 있어야 설치 뒤 동작한다
  const files = Object.values(p.mcpServers ?? {})
    .flatMap((srv) => srv.args ?? [])
    .flatMap((a) => (a.match(/^\$\{CLAUDE_PLUGIN_ROOT\}\/(.+)$/) ?? []).slice(1))
    .concat(`skills/${p.name}/SKILL.md`);
  for (const f of files) {
    const url = `https://raw.githubusercontent.com/${s.repo}/${s.sha}/${f.split("/").map(encodeURIComponent).join("/")}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!need(res.ok, `${p.name}: ${s.repo}@${s.sha.slice(0, 7)}에 ${f} 없음 (HTTP ${res.status})`)) continue;
    if (f.endsWith("SKILL.md")) continue;
    // TypeScript SDK의 registerTool("이름") 또는 Python SDK의 @….tool() 다음 def 이름
    const tools = [...(await res.text()).matchAll(/registerTool\(\s*"(\w+)"|@\w+\.tool\([^)]*\)\s*(?:async )?def (\w+)/g)].map((x) => x[1] ?? x[2]);
    need(tools.length, `${p.name}: ${f}에서 도구 등록을 찾지 못함`);
    const said = /MCP 도구 (\d+)개/.exec(p.description)?.[1];
    need(!said || +said === tools.length, `${p.name}: 설명은 MCP 도구 ${said}개, 고정한 커밋은 ${tools.length}개`);
    const row = readme.split("\n").find((l) => l.startsWith(`| \`${p.name}\` |`)) ?? "";
    need(row.includes(`MCP 도구 ${tools.length}개`) && tools.every((t) => row.includes(`\`${t}\``)), `${p.name}: README 표의 도구가 고정한 커밋과 다름(${tools.join(", ")})`);
  }
}

let validated = "건너뜀(claude 없음)";
try {
  execFileSync("claude", ["plugin", "validate", "--strict", "."], { cwd: new URL("..", import.meta.url), stdio: "pipe" });
  validated = "통과";
} catch (e) {
  if (e.code !== "ENOENT") errors.push(`claude plugin validate --strict 실패:\n${e.stdout}${e.stderr}`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✓ 플러그인 ${m.plugins.length}개: 규칙·고정 커밋의 파일·도구 수 확인, claude plugin validate --strict ${validated}`);
