import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function validateLedger(d) {
  const errors=[];
  const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
  const nonempty=x=>typeof x==="string"&&x.trim().length>0;
  const date=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
  const id=(x,p)=>typeof x==="string"&&new RegExp("^"+p+"[1-9][0-9]*$").test(x);
  const one=(x,a)=>a.includes(x);
  const location=x=>nonempty(x)&&(/^https?:\/\/[^/\s?#@]+(?:[/?#][^\s]*)?$/i.test(x)||(!/^(?:[A-Za-z][A-Za-z0-9+.-]*:|[\\/])/.test(x)&&!x.split(/[\\/]/).includes("..")&&!/[\r\n]/.test(x)));
  if(!obj(d))return ["ledger must be an object"];
  if(!nonempty(d.question))errors.push("question must be nonempty");
  if(!one(d.mode,["quick","standard","deep"]))errors.push("invalid mode");
  if(!date(d.as_of))errors.push("invalid as_of date");
  if(!Array.isArray(d.sources)||!Array.isArray(d.claims))return [...errors,"sources and claims must be arrays"];
  if(!d.claims.length)errors.push("at least one claim required");
  const sources=new Map(), locations=new Set(), claims=new Set();
  for(const [i,s] of d.sources.entries()){
    const p=`sources[${i}]`;
    if(!obj(s)){errors.push(`${p}: object required`);continue;}
    if(!id(s.id,"S")||sources.has(s.id))errors.push(`${p}: invalid or duplicate id`);else sources.set(s.id,s);
    for(const k of ["title","publisher","independence_group"])if(!nonempty(s[k]))errors.push(`${p}: ${k} required`);
    if(!location(s.location)||locations.has(s.location))errors.push(`${p}: invalid or duplicate location`);else locations.add(s.location);
    if(!one(s.kind,["primary","secondary"]))errors.push(`${p}: invalid kind`);
    if(typeof s.inspected!=="boolean")errors.push(`${p}: inspected must be boolean`);
    if(s.published!==null&&!date(s.published))errors.push(`${p}: invalid published date`);
    if(!date(s.accessed))errors.push(`${p}: invalid accessed date`);
    if(date(s.accessed)&&date(d.as_of)&&s.accessed>d.as_of)errors.push(`${p}: accessed after as_of`);
    if(date(s.published)&&date(s.accessed)&&s.published>s.accessed)errors.push(`${p}: publication after access`);
  }
  for(const [i,c] of d.claims.entries()){
    const p=`claims[${i}]`;
    if(!obj(c)){errors.push(`${p}: object required`);continue;}
    if(!id(c.id,"C")||claims.has(c.id))errors.push(`${p}: invalid or duplicate id`);else claims.add(c.id);
    if(!id(c.question_id,"Q")||!nonempty(c.text))errors.push(`${p}: question_id and text required`);
    if(!one(c.status,["verified","tentative","disputed","unsupported"]))errors.push(`${p}: invalid status`);
    if(!one(c.confidence,["high","medium","low"]))errors.push(`${p}: invalid confidence`);
    if(!Array.isArray(c.evidence)){errors.push(`${p}: evidence array required`);continue;}
    const supporting=[],contrary=[],pairs=new Set();
    for(const [j,e] of c.evidence.entries()){
      const q=`${p}.evidence[${j}]`;
      if(!obj(e)){errors.push(`${q}: object required`);continue;}
      const s=sources.get(e.source_id);
      if(!s)errors.push(`${q}: unknown source_id`);
      if(!one(e.stance,["supports","contradicts","context"])||!nonempty(e.locator)||!nonempty(e.note))errors.push(`${q}: invalid stance, locator or note`);
      const key=JSON.stringify([e.source_id,e.stance,e.locator]);
      if(pairs.has(key))errors.push(`${q}: duplicate evidence`);else pairs.add(key);
      if(s?.inspected===true&&e.stance==="supports")supporting.push(s);
      if(s?.inspected===true&&e.stance==="contradicts")contrary.push(s);
    }
    const groups=new Set(supporting.filter(s=>nonempty(s.independence_group)).map(s=>s.independence_group.trim().toLowerCase()));
    if(c.status==="verified"&&(!supporting.length||contrary.length))errors.push(`${p}: verified requires inspected support and no unresolved contradiction`);
    if(c.status==="disputed"&&!contrary.length)errors.push(`${p}: disputed requires inspected contradictory evidence`);
    if(c.status==="unsupported"&&supporting.length)errors.push(`${p}: unsupported cannot have inspected support`);
    if(c.confidence==="high"&&(c.status!=="verified"||groups.size<2||!supporting.some(s=>s.kind==="primary")||contrary.length))errors.push(`${p}: high confidence requires verified status, two independent groups, primary support and no contradiction`);
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node tools/validate-ledger.mjs <ledger.json>');
    const errors = validateLedger(JSON.parse(readFileSync(process.argv[2], 'utf8')));
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
    else console.log('PASS: structural checks only; factual accuracy not verified.');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
