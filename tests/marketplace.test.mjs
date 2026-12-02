import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
function checkPackage(get){
const m=JSON.parse(get(".claude-plugin/marketplace.json")),p=JSON.parse(get("plugins/deep-research/.claude-plugin/plugin.json"));
const dir="plugins/deep-research/", entry=m.plugins.find(x=>x.name===p.name);
const results=[];
function check(name,condition){results.push({name,pass:!!condition});}
check("marketplace identity and owner",m.name==="ai-agent-library"&&!!m.owner.name);
check("entry resolves to plugin root",entry?.source==="./"+dir.slice(0,-1));
check("version and metadata",/^\d+\.\d+\.\d+$/.test(p.version)&&p.license==="MIT");
for(const w of ["research-strategist","primary-source-researcher","independent-researcher","research-synthesizer","evidence-auditor","research-analyst"]){
const s=get(dir+"agents/"+w+".md");
check(w+" metadata and source parity",s===get(".claude/agents/"+w+".md")&&s.startsWith("---\nname: "+w+"\n")&&/^tools: /m.test(s)&&!/^tools: .*\b(?:Bash|Write|Edit)\b/m.test(s));
}
const sk=get(dir+"skills/deep-research/SKILL.md");
check("skill manually invoked",/^disable-model-invocation: true$/m.test(sk));
check("all five workers namespaced",["research-strategist","primary-source-researcher","independent-researcher","research-synthesizer","evidence-auditor"].every(w=>sk.includes("deep-research:"+w)));
check("validator path rooted and quoted",sk.includes('node "${CLAUDE_PLUGIN_ROOT}/tools/validate-ledger.mjs"'));
check("protocol path rooted",sk.includes("${CLAUDE_PLUGIN_ROOT}/skills/deep-research/protocol.md"));
for(const f of ["tools/validate-ledger.mjs","tests/validate-ledger.test.mjs","examples/fixtures/deep-research-ledger.json","LICENSE"])check(f+" bundled and matches",get(dir+f)===get(f)&&get(dir+f).length>0);
check("protocol bundled and matches",get(dir+"skills/deep-research/protocol.md")===get(".claude/skills/deep-research/protocol.md"));
check("manual install preserved",get("README.md").includes("git clone")&&get("README.md").includes("/deep-research mode=standard"));
return results;
}
test('marketplace package consistency', () => { const results = checkPackage(p => readFileSync(new URL('../' + p, import.meta.url), 'utf8')); for (const result of results) assert.ok(result.pass, result.name); });
