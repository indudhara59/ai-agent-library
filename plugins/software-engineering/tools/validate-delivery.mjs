import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function safePath(p,dir=false){
 return typeof p==="string"&&p.length>0&&p.length<=1024&&!p.startsWith("/")&&!/[\\:*?"<>|\x00-\x1f]/.test(p)&&(!p.endsWith("/")||dir)&&p.replace(/\/$/,"").split("/").every(x=>x!==""&&x!=="."&&x!==".."&&x!==".git");
}

export function inScope(path,allowed){return safePath(path)&&Array.isArray(allowed)&&allowed.some(a=>safePath(a,true)&&(a.endsWith("/")?path.startsWith(a):path===a));}

export function validateDelivery(d){
 const errors=[],obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x),str=x=>typeof x==="string"&&x.trim().length>0;
 if(!obj(d))return ["record must be an object"];
 if(d.schema_version!==1||!str(d.title)||!["ready","blocked","incomplete"].includes(d.status))errors.push("invalid schema_version, title or status");
 if(!obj(d.scope)||!Array.isArray(d.scope.allowed_paths)||!d.scope.allowed_paths.length||!Array.isArray(d.scope.changed_paths))errors.push("scope requires nonempty allowed_paths and changed_paths array");
 else{const a=d.scope.allowed_paths,c=d.scope.changed_paths;if(a.some(p=>!safePath(p,true))||new Set(a).size!==a.length)errors.push("invalid/duplicate allowed paths");if(c.some(p=>!inScope(p,a))||new Set(c).size!==c.length)errors.push("invalid, duplicate or out-of-scope changed paths");}
 const groups=["requirements","acceptance","checks","reviews","issues"];
 for(const k of groups)if(!Array.isArray(d[k])||(["requirements","acceptance","checks"].includes(k)&&!d[k].length))errors.push(k+": expected array"+(["requirements","acceptance","checks"].includes(k)?" with entries":""));
 if(!str(d.recovery)||!Array.isArray(d.limitations)||d.limitations.some(x=>!str(x)))errors.push("recovery and limitations required");
 if(groups.some(k=>!Array.isArray(d[k])))return errors;
 const map=(k,prefix)=>{const m=new Map();for(const x of d[k]){if(!obj(x)||typeof x.id!=="string"||!new RegExp("^"+prefix+"[1-9][0-9]*$").test(x.id)||m.has(x.id)){errors.push(k+": invalid or duplicate ID");continue;}m.set(x.id,x);}return m;};
 const req=map("requirements","R"),acc=map("acceptance","A"),checks=map("checks","K"),issues=map("issues","I");
 const refs=(x,m)=>Array.isArray(x)&&x.length>0&&new Set(x).size===x.length&&x.every(k=>m.has(k));
 for(const [id,r] of req){if(!str(r.text)||!refs(r.acceptance_ids,acc)||r.acceptance_ids.some(a=>acc.get(a).requirement_id!==id))errors.push(id+": invalid acceptance mapping");}
 for(const [id,a] of acc){const r=req.get(a.requirement_id);if(!str(a.text)||!r||!Array.isArray(r.acceptance_ids)||!r.acceptance_ids.includes(id)||!refs(a.check_ids,checks)||!["pass","fail","not-run"].includes(a.status))errors.push(id+": invalid requirement/check mapping");if(a.status==="pass"&&(!refs(a.check_ids,checks)||a.check_ids.some(k=>checks.get(k).status!=="pass")))errors.push(id+": pass requires all linked checks passed");}
 for(const [id,k] of checks){if(!["test","lint","typecheck","build","manual"].includes(k.kind)||typeof k.required!=="boolean"||!str(k.command)||!["pass","fail","not-run"].includes(k.status))errors.push(id+": invalid check");if(k.status==="not-run"||k.kind==="manual"){if(k.exit_code!==null)errors.push(id+": exit_code must be null");}else if(!Number.isInteger(k.exit_code)||(k.status==="pass"&&k.exit_code!==0)||(k.status==="fail"&&k.exit_code===0))errors.push(id+": exit code inconsistent");if(k.status!=="not-run"&&!str(k.evidence))errors.push(id+": executed check needs evidence");}
 const reviews=new Map();for(const r of d.reviews){if(!obj(r)||!["code","security"].includes(r.role)||reviews.has(r.role)||!["pass","revise","not-run"].includes(r.status)||(r.status!=="not-run"&&!str(r.evidence))){errors.push("invalid or duplicate review");continue;}reviews.set(r.role,r);}
 for(const [id,i] of issues)if(!str(i.text)||!["blocker","major","minor"].includes(i.severity)||!["open","resolved"].includes(i.status))errors.push(id+": invalid issue");
 if(d.status==="ready"){
  if([...acc.values()].some(a=>a.status!=="pass"))errors.push("ready requires passed acceptance");
  if([...checks.values()].some(k=>k.status==="fail"||(k.required&&k.status!=="pass")))errors.push("ready requires passed required checks and no failed checks");
  if(![...checks.values()].some(k=>k.required&&["test","manual"].includes(k.kind)&&k.status==="pass"))errors.push("ready requires executed required test or manual check");
  if(["code","security"].some(r=>reviews.get(r)?.status!=="pass"))errors.push("ready requires both independent reviews");
  if([...issues.values()].some(i=>i.status==="open"&&["blocker","major"].includes(i.severity)))errors.push("ready has unresolved important issues");
 }
 return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw Error('Usage: node tools/validate-delivery.mjs <delivery.json>');
    const errors = validateDelivery(JSON.parse(readFileSync(process.argv[2], 'utf8')));
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
    else console.log('PASS: declared delivery record is structurally consistent; code and test evidence not independently verified.');
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
