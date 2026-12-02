import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function contrast(a,b){
  const rgb=h=>{if(typeof h!=="string"||!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(h))throw Error("expected opaque hex color");let s=h.slice(1);if(s.length===3)s=s.split("").map(c=>c+c).join("");return [0,2,4].map(i=>{const c=parseInt(s.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;});};
  const lum=h=>rgb(h).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}

export function validateDesign(d){
 const errors=[],checks=[];const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x),str=x=>typeof x==="string"&&x.trim().length>0;
 if(!obj(d))return {errors:["contract must be an object"],checks};
 if(d.schema_version!==1||!str(d.title))errors.push("schema_version must be 1 and title required");
 const collections=["requirements","tokens","components","screens","contrast_checks","acceptance_tests","issues"];
 for(const k of collections)if(!Array.isArray(d[k])||(k!=="issues"&&!d[k].length))errors.push(k+": expected "+(k==="issues"?"":"nonempty ")+"array");
 if(errors.length)return {errors,checks};
 const maps={};
 const patterns={requirements:/^R[1-9]\d*$/,tokens:/^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/,components:/^C[1-9]\d*$/,screens:/^S[1-9]\d*$/,contrast_checks:/^K[1-9]\d*$/,acceptance_tests:/^T[1-9]\d*$/,issues:/^I[1-9]\d*$/};
 for(const k of collections){const m=new Map();maps[k]=m;for(const x of d[k]){if(!obj(x)||typeof x.id!=="string"||!patterns[k].test(x.id)||m.has(x.id)){errors.push(k+": invalid or duplicate ID");continue;}m.set(x.id,x);}}
 const refs=(x,m,label)=>{if(!Array.isArray(x)||!x.length||new Set(x).size!==x.length||x.some(i=>!m.has(i))){errors.push(label+": missing, duplicate or unknown references");return false;}return true;};
 const states=(x,required,label)=>{if(!Array.isArray(x)||x.some(s=>!str(s))||new Set(x).size!==x.length||required.some(s=>!x.includes(s)))errors.push(label+": missing or invalid states");};
 for(const [id,r] of maps.requirements)if(!str(r.text)||!["observed","user-stated","assumption"].includes(r.basis))errors.push(id+": invalid requirement");
 for(const [id,t] of maps.tokens)if(!str(t.value))errors.push(id+": invalid token value");
 for(const [id,c] of maps.components){if(!str(c.name)||typeof c.interactive!=="boolean")errors.push(id+": name and interactive boolean required");states(c.states,c.interactive?["default","focus","disabled"]:["default"],id);refs(c.token_ids,maps.tokens,id+" token_ids");}
 for(const [id,s] of maps.screens){if(!str(s.name)||!["static","data"].includes(s.kind)||!obj(s.layouts)||!str(s.layouts.narrow)||!str(s.layouts.wide))errors.push(id+": invalid name, kind or layouts");states(s.states,s.kind==="data"?["default","loading","empty","error"]:["default"],id);refs(s.requirement_ids,maps.requirements,id+" requirement_ids");refs(s.component_ids,maps.components,id+" component_ids");}
 for(const [id,k] of maps.contrast_checks){const min={"normal-text":4.5,"large-text":3,"non-text":3}[k.kind];if(!Object.hasOwn({"normal-text":1,"large-text":1,"non-text":1},k.kind)||(k.minimum!==undefined&&(typeof k.minimum!=="number"||!Number.isFinite(k.minimum)||k.minimum<min||k.minimum>21))){errors.push(id+": invalid contrast kind or minimum");continue;}try{const ratio=contrast(maps.tokens.get(k.foreground_token)?.value,maps.tokens.get(k.background_token)?.value);const threshold=k.minimum??min;checks.push({id,ratio:Number(ratio.toFixed(4)),minimum:threshold,pass:ratio>=threshold});if(ratio<threshold)errors.push(id+": contrast below threshold");}catch{errors.push(id+": invalid or unknown opaque color tokens");}}
 for(const [id,t] of maps.acceptance_tests){const s=maps.screens.get(t.screen_id);if(!str(t.text)||!maps.requirements.has(t.requirement_id)||!s||!Array.isArray(s.requirement_ids)||!s.requirement_ids.includes(t.requirement_id))errors.push(id+": invalid test or requirement-screen mapping");}
 for(const [id] of maps.requirements){if(![...maps.screens.values()].some(s=>Array.isArray(s.requirement_ids)&&s.requirement_ids.includes(id)))errors.push(id+": no screen coverage");if(![...maps.acceptance_tests.values()].some(t=>t.requirement_id===id))errors.push(id+": no acceptance test");}
 for(const [id,i] of maps.issues)if(!str(i.text)||!["blocker","major","minor"].includes(i.severity)||!["open","resolved"].includes(i.status))errors.push(id+": invalid issue");
 if(!["pass","revise","incomplete"].includes(d.review_status))errors.push("invalid review_status");if(d.review_status==="pass"&&[...maps.issues.values()].some(i=>i.status==="open"&&["blocker","major"].includes(i.severity)))errors.push("pass with unresolved blocker or major issue");
 return {errors,checks};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw Error('Usage: node tools/validate-design.mjs <contract.json>');
    const result = validateDesign(JSON.parse(readFileSync(process.argv[2], 'utf8')));
    console.log(JSON.stringify(result, null, 2));
    if (result.errors.length) process.exitCode = 1;
    else console.log('PASS: selected mechanical checks only; usability and conformance not verified.');
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
