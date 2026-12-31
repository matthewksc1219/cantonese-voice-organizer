import fs from "fs";
const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const core=html.split("<script>")[1].split("/* UI */")[0];
const window={}; eval(core.replace("window.CVO","window.CVO"));
const C=window.CVO; let pass=0,fail=0;
const check=(n,c,d="")=>{console.log((c?"PASS ":"FAIL ")+n+" "+String(d).slice(0,140));c?pass++:fail++};
const samples=[
"今日同阿明開會，出席：阿明、阿珍。我哋決定星期五推出新版。阿明要記得完成測試報告，聽日跟進截圖。",
"媽媽話要買餸，記得買雞同菜。星期六去飲茶，要打電話訂位。爸爸負責買水果。",
"教會團契今日分享經文，大家同意下個月做探訪。阿珍要聯絡新朋友，12月25日之前準備禮物。",
"課堂筆記：今日學咗廣東話整理。功課要喺星期三交，記得溫習生字。老師提醒要準時。",
"公司會議決定增加預算，阿強負責跟進供應商，月底之前提交報價。要確認交貨日期係1月10日。",
"今日跑步好開心，天氣好。聽日要早啲起身，記得帶水樽。星期日同朋友行山，要準備食物。",
"覆診提醒：下星期二上午十點去醫院，要帶身份證同藥單。記得前一晚早瞓，唔好食太飽。",
"影片製作會議，出席：Kenny、阿明。決定用廣東話旁白，星期四完成初剪。要跟進字幕同封面，記得檢查同步。",
"商戶備忘：今日入貨，要檢查存貨。聽日聯絡供應商補貨，月底結算。要記得交租，日期係12月31日。"];
samples.forEach((s,i)=>{const r=C.organize(s,"full","trad",{});check(`sample${i+1} summary+todo+kw`,r.sum.length>=1&&r.td.length>=1,r.td.map(x=>x.dates))});
const allDates=samples.flatMap(s=>C.todos(s).flatMap(x=>x.dates));
check("dates >=6",allDates.length>=6,allDates.join(","));
const mt=C.meeting("出席：阿明、阿珍。大家決定星期五推出。阿明要跟進測試。");
check("meeting attend/decide/action",mt.attend.length&&mt.decide.length&&mt.actions.length,JSON.stringify(mt).slice(0,120));
const simp=C.organize("會議決定要跟進廣東話整理，記得星期五交報告。","full","simp",{}).body;
check("simp conversion",simp.includes("会议")&&simp.includes("广东话"),simp.slice(0,80));
const en=C.organize("今日開會決定推出新版，要記得跟進。","meeting","en",{}).body;
check("en headings+honest note",en.includes("Meeting Minutes")&&en.includes("does not pretend"),en.slice(0,100));
const csv=C.toCSV(C.organize("要記得星期五交報告。今日開會決定推出。","full","trad",{}));
check("csv export",csv.charCodeAt(0)===0xFEFF&&csv.includes("todo"),csv.slice(0,80));
check("written conversion",C.toWritten("佢哋聽日嚟，唔好唔記得。").includes("他們"));
check("vocab replace",C.organize("阿明要交報告。","full","trad",{vocab:"阿明=陳小明"}).body.includes("陳小明"));
const ks=Object.keys(C.I["zh-Hant"]);
for(const l of ["zh-Hant","zh-Hans","en"])check("i18n "+l,ks.every(k=>C.I[l][k]),Object.keys(C.I[l]).length+" strings");
check("offline no external src/link",!/<script[^>]+src=|<link[^>]+href="http|<img[^>]+src="http/.test(html));
// Update-check is the only automatic network call allowed, and only inside its
// marked block: same-origin version.json first, then the raw-GitHub fallback
// for this repo. Everything outside the block keeps the original guard:
// exactly the 2 user-triggered user-key fetches, no XHR/beacon/WS/SSE, and no
// external URL beyond the known AI endpoints / key-guide links.
const ucBlocks=html.match(/<!-- update-check:start -->[\s\S]*?<!-- update-check:end -->/g)||[];
const uc=ucBlocks[0]||"";
const outside=uc?html.replace(uc,""):html;
check("update-check block exactly one",ucBlocks.length===1,ucBlocks.length+" block(s)");
check("fetch outside update-check only user-key endpoints",(outside.match(/fetch\(/g)||[]).length===2,"2 fetch: test+AI, user-triggered");
check("no XHR/beacon/WS/SSE outside update-check",!/XMLHttpRequest|sendBeacon|WebSocket|EventSource/.test(outside));
check("no version.json/raw-github outside update-check",!/version\.json|raw\.githubusercontent\.com/.test(outside));
const allowedUrls=["http://localhost:11434/v1","http://localhost:1234/v1","https://api.deepseek.com/v1","https://api.groq.com/openai/v1","https://api.openai.com/v1","https://console.groq.com/keys","https://lmstudio.ai/","https://ollama.com/download","https://openrouter.ai/api/v1","https://openrouter.ai/keys","https://platform.deepseek.com/api_keys","https://platform.openai.com/api-keys"];
const outsideUrls=[...new Set(outside.match(/https?:\/\/[^"' )]+/g)||[])].sort();
check("external URLs outside update-check allowlist only",JSON.stringify(outsideUrls)===JSON.stringify([...allowedUrls].sort()),outsideUrls.join(","));
check("update-check single fetch, no XHR/beacon/WS/SSE",(uc.match(/fetch\(/g)||[]).length===1&&!/XMLHttpRequest|sendBeacon|WebSocket|EventSource/.test(uc));
check("update-check same-origin version.json first",uc.includes('urls.push("version.json")')&&uc.indexOf('urls.push("version.json")')<uc.indexOf("raw.githubusercontent.com"));
check("update-check remote fallback is this repo raw version.json",uc.includes('REPO="matthewksc1219/cantonese-voice-organizer"')&&uc.includes('"https://raw.githubusercontent.com/"+REPO+"/main/version.json"'));
check("update-check no other external URL",(uc.match(/https?:\/\/[^"' )]+/g)||[]).join(",")==="https://raw.githubusercontent.com/");
check("update-check fetch sends no data/credentials",uc.includes('fetch(urls[i],{cache:"no-store",credentials:"omit"})')&&!/method:|body:|Authorization/.test(uc));
const versionJson=JSON.parse(fs.readFileSync(new URL("../version.json",import.meta.url),"utf8"));
check("version.json matches update-check CUR",uc.includes('CUR="'+versionJson.version+'"'),versionJson.version);
check("free key first",html.indexOf("Groq（★免費優先")<html.indexOf("DeepSeek（付費"));
check("max5 keys guard",html.includes("ks.length>=5"));
check("export excludes keys",!html.split("data-exp")[1].includes("cvo_keys"));
check("responsive css",html.includes("max-width:980px")&&html.includes("@media(max-width:640px)")&&html.includes("box-sizing:border-box"));
check("a11y aria",html.includes("aria-live")&&html.includes("aria-pressed")&&html.includes(":focus-visible"));
check("speech zh-HK",html.includes('recog.lang="zh-HK"')&&html.includes("webkitSpeechRecognition"));
check("mediaRecorder honest fail",html.includes("MediaRecorder")&&html.includes("recFail"));

// v1.1.0 encrypted backup + CSV guard
const payload={app:"cantonese-voice-organizer",kind:"backup",v:1,hist:[{ts:1,inp:"阿珍覆診提醒",out:"摘要"}],vocab:"阿明=陳小明",apiKey:"SECRETKEY123",settings:{lang:"zh-Hant"}};
const env=await C.encryptBackup(payload,"correct-horse-8");
check("backup envelope params",env.kind==="encrypted-backup"&&env.iterations===600000&&env.kdf==="PBKDF2-SHA256");
check("ciphertext hides content+key",!JSON.stringify(env).includes("阿珍")&&!JSON.stringify(env).includes("SECRETKEY123"));
const back=await C.decryptBackup(env,"correct-horse-8");
check("backup roundtrip strips keys",back.hist[0].inp.includes("阿珍")&&!("apiKey" in back));
let wrong=false;try{await C.decryptBackup(env,"wrong-password")}catch(e){wrong=true}
check("wrong password rejected",wrong);
let short=false;try{await C.encryptBackup(payload,"short")}catch(e){short=true}
check("short password rejected",short);
let weak=false;try{await C.decryptBackup({...env,iterations:1000},"correct-horse-8")}catch(e){weak=true}
check("weak iterations rejected",weak);
let weakSalt=false;try{await C.decryptBackup({...env,salt:btoa("12345678")},"correct-horse-8")}catch(e){weakSalt=true}
check("short salt rejected",weakSalt);
const env2=await C.encryptBackup(payload,"correct-horse-8");
check("random salt/iv",env.salt!==env2.salt&&env.iv!==env2.iv);
check("csv formula guard",C.csvGuard("=SUM(A1:A2)").startsWith("'=")&&C.csvGuard("@cmd").startsWith("'@")&&C.csvGuard("正常文字")==="正常文字");
check("csv export guarded",C.toCSV({td:[{text:"=2+2",dates:[]}],sum:[],kw:[]}).includes("'=2+2"));
check("backup UI present",html.includes("backupExportBtn")&&html.includes("backupFile"));
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
