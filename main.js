const APP_VER="27";
/* ตรวจว่า index.html กับ main.js เป็นเวอร์ชันเดียวกัน ถ้าไม่ตรงให้แจ้งเตือนแทนที่จะเป็นหน้าจอมืด */
(function(){
  const m=document.querySelector('meta[name="app-version"]'),iv=m?m.content:"เก่า";
  if(iv!==APP_VER||!document.getElementById("cmotor")||!document.getElementById("fChange")||!document.getElementById("pphBox")||!document.getElementById("cqBox")||!document.getElementById("cbDlg")||!document.getElementById("mdDlg")||!document.getElementById("dcDlg")||!document.getElementById("pmDlg")||!document.getElementById("ptype")||!document.getElementById("mtQr")){
    document.body.style.cssText="display:block;background:#0e1116;color:#e8ebf0;padding:28px;font:16px/1.7 sans-serif";
    document.body.innerHTML='<h2>ไฟล์ของระบบไม่ตรงกัน</h2><p>index.html = เวอร์ชัน <b>'+iv+'</b> แต่ main.js = เวอร์ชัน <b>'+APP_VER+'</b></p><p>วิธีแก้: อัปโหลด <b>index.html</b>, <b>main.js</b>, <b>sw.js</b> และ <b>qrcode.js</b> ที่ได้ล่าสุดขึ้น repo ให้ครบทั้ง 4 ไฟล์ (Add file → Upload files) รอ 1-2 นาที แล้วกด Ctrl+Shift+R</p><p style="color:#8b93a1">ข้อมูลที่บันทึกไว้ไม่ได้หายไปไหน เก็บอยู่ใน Gist ตามเดิม</p>';
    throw new Error("index.html / main.js version mismatch");
  }
  const v=document.getElementById("ver");if(v)v.textContent="เวอร์ชัน "+APP_VER;
  /* ลบตัวอักษรแปลกปลอมที่อาจหลุดอยู่นอกแท็กใน index.html (เช่น พิมพ์ตัวอักษรเกินตอนแก้ไฟล์) */
  const ok="#auth,#side,.main,#dlg,#cbDlg,#mdDlg,#dcDlg,#pmDlg,#sticker,script,style,noscript,link,meta";
  document.querySelectorAll("body,html,#side,.main,#auth").forEach(el=>[...el.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim())n.remove()}));
  [...document.body.children].forEach(el=>{if(!el.matches(ok)&&!el.children.length&&el.textContent.trim().length<=2)el.remove()});
})();
const BRANDS=["TECO","SIEMENS","HASCON","CALPEDA","BARDIGAIL"];
const STORES=["Store เถื่อน","Store HTP","หลัง Store"];
const MOUNTS=["B3","B5","B14","B34","B35"];
const MOUNT_TXT={B3:"B3 (ขาตั้ง / Foot Mounted)",B5:"B5 (หน้าแปลนใหญ่ / Flange Mounted)",B14:"B14 (หน้าแปลนเล็ก / Face Mounted)",B34:"B34 (ขาตั้ง + หน้าแปลนเล็ก / Foot & Face Mounted)",B35:"B35 (ขาตั้ง + หน้าแปลนใหญ่ / Foot & Flange Mounted)"};
/* ผลตรวจสภาพมอเตอร์ */
const INS=[["i_ug","U - G"],["i_vg","V - G"],["i_wg","W - G"],["i_uv","U - V"],["i_uw","U - W"],["i_vw","V - W"],["i_u12","U1 - U2"],["i_v12","V1 - V2"],["i_w12","W1 - W2"]];
const PLATE_TXT={clear:"ชัดเจน",unclear:"ไม่ชัด"};
const INSK=INS.map(x=>x[0]),EXTRA=[...INSK,"plate","cond"];
const ST={stock:"ในสต็อก",used:"นำไปใช้งานแล้ว",scrap:"เสียหาย ซ่อมไม่ได้"};
const DCU_N=24,DCU_ST={using:"กำลังใช้งาน",spare:"ใช้งานได้ Spare part",test:"รอติดตั้งทดสอบการทำงาน",wait:"รอซ่อม",repair:"ส่งซ่อมภายนอก"};
const LBL={name:"ชื่องาน PM",kw:"คำที่ใช้ค้นหา",zone:"Zone",sNo:"Number",sItem:"ITEM",sOld:"OLD ITEM",sEquip:"Equipment",sSize:"SIZE",sGrade:"GRADE",sQty:"Quantity",sStore:"Store",sShelf:"Shelf",hide:"ซ่อนรายการ",no:"DCU No.",loc:"จุดที่ใช้งาน",instDate:"วันที่ติดตั้ง",faultDate:"วันที่ถอด",fault:"อาการเสีย",repairDate:"วันที่ส่งซ่อม",repairNote:"รายละเอียดการส่งซ่อม",operator:"ผู้ดำเนินการ",i_ug:"Insulation Phase U-G",i_vg:"Insulation Phase V-G",i_wg:"Insulation Phase W-G",i_uv:"Insulation Phase U-V",i_uw:"Insulation Phase U-W",i_vw:"Insulation Phase V-W",i_u12:"Insulation U1-U2",i_v12:"Insulation V1-V2",i_w12:"Insulation W1-W2",plate:"Name plate",cond:"สภาพภายนอก (%)",date:"วันที่",type:"ประเภทงาน",hp:"Hp",kw:"kW",pole:"Pole",rpm:"RPM",frame:"Frame",mount:"Mounting",brand:"Brand",store:"ที่เก็บ",status:"สถานะ",usedAt:"ใช้งานที่",remark:"Remark",photos:"รูปภาพ",wo:"Work Order",desc:"Description work",people:"ผู้ปฏิบัติงาน",motor:"DC Motor",pct:"ความยาวที่เหลือ (%)",inspector:"ผู้ตรวจเช็ค"};
// รายชื่อ DC Motor ในเมนู Inspection Carbon Brush (แก้ไข/เพิ่มชื่อได้ที่นี่)
const CB_PM=["FAN PUMP","WIRE DRIVE","SUCTION CR.","DANDY ROOL","SUCTION PICK-UP","2 RD PRESS","1ST DRYER #1","2ND DRYER #2","3RD DRYER #3","SIZEPRESS BTM","SIZEPRESS TOP","4TH DRYER #4","5TH DRYER #5","CALENDER","POPE RELL","WINDER DRUM#1","WINDER DRUM#2"];
const CB_ZONES=[{k:"pm",n:"PM",motors:CB_PM},{k:"cz8",n:"CZ#8",motors:["CASE PACKER MACHINE"]},{k:"pas",n:"Pasaban",motors:["CUTTING 1 OPERATION BOTTOM","CUTTING 2 OPERATION TOP","PULL ROLL","SLOW BELT","FAST BELT"]}];
const CB_MOTORS=CB_ZONES.flatMap(z=>z.motors),CB_ZN=Object.fromEntries(CB_ZONES.map(z=>[z.k,z.n]));
// ตาราง Size Carbon brush (Number, ITEM, OLD ITEM, Equipment, SIZE, GRADE, Quantity, Store, Shelf)
const CB_SIZE=[["SA.01","10009690","504335","Fan Pump","2(8) x 32 x 40","EG283","12 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["","10009700","","New Fan pump","2(10) x 32 x 40","EG283","","PP-SPARE-JIT-HTP","HI 1-3"],["SA.02","10009690","504335","Wire Drive","2(8) x 32 x 40","EG283","16 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.03","10009670","504334","Suction Couch Roll","2(8) x 32 x 36","IM-128","12 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.04","10009672","504389","Dandy Roll","","IM-91","2 EA.","PP-SPARE-HTP","HI 1-3"],["SA.05","10009670","504334","Suction Pick-up","2(8) x 32 x 36","IM-128","12 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.06","10009670","504334","Press 2 Roll","2(8) x 32 x 36","IM-128","12 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.09","10009699","524041","1st Dryer Group","12.5 x 32 x 40","EG283","8 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.10","10009699","524041","2nd Dryer Group","12.5 x 32 x 40","EG283","8 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.11","10009699","524041","3rd Dryer Group","12.5 x 32 x 40","EG283","8 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["","10009698","","New Dryer Green","","","","",""],["SA.12","10009678","524049","Size Press BTM","10 x 20 x 30","EG260Z","8 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.13","10009678","524049","Size Press Top","10 x 20 x 30","EG260Z","8 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.14","10009678","524049","4th Dryer Group","10 x 20 x 30","EG260Z","4 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.15","10009670","504334","5th Dryer Group","2(8) x 32 x 36","IM-128","8 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.16","10009670","504334","Calender","2(8) x 32 x 36","IM-128","12 EA.","PP-SPARE-JIT-HTP","HI 1-3"],["SA.17","10009683","524046","Pope Rell","12.5 x 20 x 30","EG260Z","8 EA.","PP-SPARE-HTP","HI 1-3"],["SA.18","10009681","524038","Winder Drum 1","10 x 32 x 36","EG367","8 EA.","PP-SPARE-HTP","HI 1-3"],["SA.19","10009681","524038","Winder Drum 2","10 x 32 x 36","EG367","8 EA.","PP-SPARE-HTP","HI 1-3"]];
const MN=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const MS=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
const WD=["อา.","จ.","อ.","พ.","พฤ.","ศ.","ส."];
const OTHER="อื่นๆ (ระบุ)",SK="overhaul_settings_v1",SYNC_MS=120000; // ลดการใช้ GitHub API เมื่อพนักงานหลายคนเปิดพร้อมกัน
const SZF=["sNo","sItem","sOld","sEquip","sSize","sGrade","sQty","sStore","sShelf"],SZH=["Number","ITEM","OLD ITEM","Equipment","SIZE","GRADE","Quantity","Store","Shelf"];
const SZ_SEED=[...CB_SIZE.map(r=>["pm",...r]),["cz8","1","10009660","504472","Case packer Machine","2(11) x 16 x 35","IM9101","4 EA.","PP-SPARE-JIT-HTP","HI 1-3"],
  ...["Cutting 1 operation bottom","Cutting 2 operation top","Pull roll","Slow belt","Fast belt"].map(e=>["pas","","","",e,"","","","",""])]
  .map((r,i)=>({id:"z"+i,zone:r[0],...Object.fromEntries(SZF.map((f,j)=>[f,r[j+1]]))}));
const NAV=[["home","Home","home"],{g:"Overhaul Motor",items:[["mform","กรอกข้อมูล"],["mdata","ข้อมูลที่เก็บไว้"]]},{g:"แผนงานประจำวัน",items:[["pform","กรอกข้อมูล"],["pdata","ข้อมูลที่เก็บไว้"]]},{g:"Inspection Carbon Brush",items:[["cform","กรอกข้อมูล"],["cdata","ประวัติและกราฟ"],["csize","Size Carbon brush"]]},{g:"DCU",items:[["dform","กรอกข้อมูล"],["ddata","ประวัติ DCU"]]}]; // เพิ่มเมนูใหม่ในอนาคตที่นี่
const IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=m=>parseInt(String(m).slice(3))||0;
const hpKey=v=>v===""||v==null?"":String(parseFloat(v));
const pad=n=>String(n).padStart(2,"0");
function today(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
function fmtDate(s){if(!s)return"";const[a,b,c]=s.split("-");return `${c}/${b}/${a}`}
function fmtTs(t){const d=new Date(t);return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`}
function addM(ym,n){const[y,m]=ym.split("-").map(Number),d=new Date(y,m-1+n,1);return `${d.getFullYear()}-${pad(d.getMonth()+1)}`}
function dayLbl(ds){const[y,m,d]=ds.split("-").map(Number);return WD[new Date(y,m-1,d).getDay()]+" "+fmtDate(ds)}
/* ระยะเวลาตั้งแต่ตรวจล่าสุดถึงวันนี้: 1-3 เดือน เขียว / 3.1-6 เหลือง / 6.1+ แดง */
function monthsAgo(ds){
  if(!ds)return{days:null,months:null,text:"ยังไม่ตรวจ",lv:"none"};
  const t=Date.parse(ds+"T00:00:00"),n=Date.parse(today()+"T00:00:00");
  if(!isFinite(t)||!isFinite(n))return{days:null,months:null,text:"ยังไม่ตรวจ",lv:"none"};
  const days=Math.max(0,Math.round((n-t)/864e5)),months=days/30.44;
  /* เทียบเป็นทศนิยม 1 ตำแหน่งตามสเปก: ≤3.0 เขียว / 3.1-6.0 เหลือง / 6.1+ แดง */
  const r1=Math.round(months*10)/10;
  const lv=r1<=3?"ok":r1<=6?"watch":"low";
  const text=days===0?"วันนี้":months<1?days+" วันที่แล้ว":r1.toFixed(1)+" เดือนที่แล้ว";
  return{days,months,text,lv};
}
const agoBadge=ds=>{const a=monthsAgo(ds);return `<span class="ago ago-${a.lv}" title="ตรวจล่าสุด ${fmtDate(ds)} · ผ่านมา ${a.days} วัน">⏱ ${a.text}</span>`};
/* QR Code มอเตอร์: สแกนแล้วเปิดฟอร์มแก้ไขของตัวนั้นเลย */
function mtUrl(mt){const base=location.href.split("?")[0].split("#")[0];return base+"?mt="+encodeURIComponent(mt)}
const qrCache={};
function qrDataUrl(text,size){
  size=size||160;const key=text+"|"+size;if(qrCache[key])return qrCache[key];
  try{
    if(typeof qrcode!=="function")throw new Error("no qrcode lib");
    const qr=qrcode(0,"M");qr.addData(text);qr.make();
    const n=qr.getModuleCount(),quiet=2,cell=Math.max(2,Math.floor(size/(n+quiet*2))),dim=(n+quiet*2)*cell;
    /* ลองวาดด้วย canvas ก่อน ถ้าเบราว์เซอร์ไม่รองรับให้ใช้ SVG (ออฟไลน์ได้ ไม่ต้องพึ่งเน็ต) */
    try{
      const c=document.createElement("canvas");c.width=dim;c.height=dim;
      const g=c.getContext&&c.getContext("2d");if(!g)throw new Error("no 2d context");
      g.fillStyle="#fff";g.fillRect(0,0,dim,dim);g.fillStyle="#000";
      for(let r=0;r<n;r++)for(let col=0;col<n;col++)if(qr.isDark(r,col))g.fillRect((col+quiet)*cell,(r+quiet)*cell,cell,cell);
      const url=c.toDataURL("image/png");qrCache[key]=url;return url;
    }catch(e1){
      let rects="";
      for(let r=0;r<n;r++)for(let col=0;col<n;col++)if(qr.isDark(r,col))rects+=`<rect x="${(col+quiet)*cell}" y="${(r+quiet)*cell}" width="${cell}" height="${cell}"/>`;
      const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}"><rect width="${dim}" height="${dim}" fill="#fff"/><g fill="#000">${rects}</g></svg>`;
      const url="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);qrCache[key]=url;return url;
    }
  }catch(e){return "https://api.qrserver.com/v1/create-qr-code/?size="+size+"x"+size+"&margin=8&data="+encodeURIComponent(text)}
}
const qrImg=(mt,size)=>`<img src="${qrDataUrl(mtUrl(mt),size||160)}" alt="QR ${esc(mt)}" width="${size||160}" height="${size||160}" style="image-rendering:pixelated">`;
let pendingMt=null;
(function(){try{const u=new URL(location.href);const m=u.searchParams.get("mt")||((location.hash.match(/mt=([^&]+)/)||[])[1]);if(m)pendingMt=decodeURIComponent(m).toUpperCase().trim()}catch(e){}})();
function handlePendingMt(){
  if(!pendingMt||!TOKEN||!M.length)return;
  const want=pendingMt;pendingMt=null;
  try{const u=new URL(location.href);u.searchParams.delete("mt");history.replaceState(null,"",u.pathname+u.search+u.hash)}catch(e){}
  const r=M.find(x=>String(x.mt).toUpperCase()===want);
  if(r){editM(r.id);say("สแกน QR "+r.mt+" แล้ว เปิดข้อมูลให้แก้ไข")}
  else alert("ไม่พบเลข "+want+" ในระบบ");
}

let M=[],P=[],CB=[],DCU=[],CSZ=[],PMJ=[],PEOPLE=[],REV="",ME=null,TOKEN="",PAGE="home",busy=false,poll=null;
let mEdit=null,mVer=null,pEdit=null,pVer=null,cEdit=null,cVer=null,last=null,PM=today().slice(0,7),HY=+today().slice(0,4);
const PC={};
let S=(()=>{try{return Object.assign({w:70,h:40},JSON.parse(localStorage.getItem(SK)))}catch(e){return{w:70,h:40}}})();
try{TOKEN=sessionStorage.getItem("oh_t")||"";ME=JSON.parse(sessionStorage.getItem("oh_me")||"null")}catch(e){}

/* ===== ฐานข้อมูล: GitHub Gist (ไฟล์ JSON) ===== */
/* ถ้าตั้ง URL ของ Cloudflare Worker ไว้ที่นี่ (หรือเปิดลิงก์ที่ลงท้ายด้วย #api=URL ครั้งเดียว) แอปจะใช้ Worker แทนการถือ GitHub Token ในเบราว์เซอร์ */
const WORKER_URL="https://elechtp.kittipopjd.workers.dev";
let API_URL=WORKER_URL;
(function(){const m=/#api=([^&]+)/.exec(location.hash);try{if(m){const u=decodeURIComponent(m[1]);if(/^https:\/\/[^\s]+$/.test(u))localStorage.setItem("oh_api",u.replace(/\/+$/,""));try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}
  if(!API_URL)API_URL=localStorage.getItem("oh_api")||""}catch(e){}})();
const WM=!!API_URL;
let CFG=null;try{if(!WM)CFG=JSON.parse(localStorage.getItem("oh_cfg")||"null");else localStorage.removeItem("oh_cfg")}catch(e){}
(function(){const m=/#setup=([^&]+)/.exec(location.hash);if(!m||WM)return;
  try{const o=JSON.parse(atob(decodeURIComponent(m[1])));if(o.g&&o.t){CFG={gist:o.g,token:o.t};localStorage.setItem("oh_cfg",JSON.stringify(CFG))}}catch(e){}
  try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}})();
const fmtMt=n=>"MT-"+String(n).padStart(4,"0");
const uuid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function pbk(pw,salt){
  if(!crypto.subtle)throw new Error("เบราว์เซอร์นี้ไม่รองรับการเข้ารหัส (ต้องเปิดผ่าน https)");
  const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(salt),iterations:150000},k,256));
}
function ghError(r,j,path,method){
  const msg=String(j&&j.message||"").trim(),low=msg.toLowerCase();
  const remain=r.headers.get("x-ratelimit-remaining"),retry=r.headers.get("retry-after"),reset=Number(r.headers.get("x-ratelimit-reset"));
  if(r.status===401)return "Token ไม่ถูกต้อง หมดอายุ หรือถูกเพิกถอน กรุณาสร้าง Token ใหม่";
  if(r.status===404)return "ไม่พบฐานข้อมูล (Gist ID ผิด, Gist ถูกลบ หรือ Token ไม่มีสิทธิ์เข้าถึง)";
  if(r.status===429||remain==="0"||low.includes("rate limit")||low.includes("secondary rate")){
    const when=retry?` ลองใหม่อีกครั้งในประมาณ ${retry} วินาที`:reset?` ลองใหม่หลัง ${new Date(reset*1000).toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"})}`:" กรุณารอสักครู่แล้วลองใหม่";
    return "GitHub จำกัดจำนวนการเรียกใช้งาน"+when;
  }
  if(r.status===403){
    const action=method==="POST"&&path==="/gists"?"สร้าง Gist":"เข้าถึง Gist";
    return `GitHub ปฏิเสธสิทธิ์${action} (403) กรุณาตรวจว่า Token มีสิทธิ์อ่าน/เขียน Gist และอนุมัติ SSO แล้ว${msg?` — ${msg}`:""}`;
  }
  if(r.status===422)return `ข้อมูลที่ส่งให้ GitHub ไม่ถูกต้อง (422)${msg?` — ${msg}`:""}`;
  return `${msg||"GitHub API error"} (HTTP ${r.status})`;
}
async function gh(path,method="GET",body){
  if(!CFG||!CFG.token)throw new Error("ยังไม่ได้ตั้งค่าการเชื่อมต่อฐานข้อมูล");
  let r;
  try{
    r=await fetch("https://api.github.com"+path,{method,headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+CFG.token,"X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined});
  }catch(e){
    throw new Error("เชื่อมต่อ GitHub ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ต, URL เว็บไซต์ และการบล็อก api.github.com");
  }
  if(r.status===204)return null;
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(ghError(r,j,path,method));
  return j;
}
const J=(s,d)=>{try{const v=JSON.parse(s);return v==null?d:v}catch(e){return d}};
// ทำรหัสพนักงานให้เป็นรูปแบบเดียวกัน และลบอักขระซ่อนที่อาจติดมาจากการ copy/paste
const cleanId=s=>String(s||"").normalize("NFKC").replace(/[\u200B-\u200D\u2060\uFEFF]/g,"").trim();
const lines=s=>String(s||"").split(/\r?\n/).map(cleanId).filter(x=>x&&!x.startsWith("#"));
async function readState(sha){
  const g=await gh(`/gists/${CFG.gist}${sha?"/"+sha:""}`),f={};
  for(const [n,x] of Object.entries(g.files))f[n]=x.truncated?await (await fetch(x.raw_url)).text():x.content;
  const ver=g.history[0].version;
  return{ver,expect:ver,raw:f,motors:J(f["motors.json"],[]),plans:J(f["plans.json"],[]),users:J(f["users.json"],{}),meta:J(f["meta.json"],{counter:0}),
    hm:J(f["hist_motor.json"],[]),hp:J(f["hist_plan.json"],[]),cb:J(f["cb.json"],[]),hc:J(f["hist_cb.json"],[]),dcu:J(f["dcu.json"],[]),hd:J(f["hist_dcu.json"],[]),csz:J(f["csz.json"],[]),hz:J(f["hist_csz.json"],[]),pmj:J(f["pmj.json"],[]),hpj:J(f["hist_pmj.json"],[]),allowed:lines(f["allowed.txt"]),reset:lines(f["reset.txt"])};
}
async function headVer(){return (await gh(`/gists/${CFG.gist}/commits?per_page=1`))[0].version}
/* เขียนแบบ optimistic: ถ้ามีคนบันทึกแทรกระหว่างอ่านกับเขียน (ตรวจจาก commit ก่อนหน้า) จะคำนวณใหม่บนข้อมูลล่าสุดแล้วเขียนซ้ำ */
async function mutate(op){
  let st=await readState();
  for(let i=0;i<8;i++){
    const out=op(st);if(!out.files)return out.res;
    const files={};for(const [n,v] of Object.entries(out.files))files[n]=v===null?null:{content:typeof v==="string"?v:JSON.stringify(v)};
    const g=await gh(`/gists/${CFG.gist}`,"PATCH",{files}),h=g.history||[];
    if(!h[1]||h[0].version===st.expect||h[1].version===st.expect)return out.res;
    st=await readState(h[1].version);st.expect=h[0].version;
  }
  throw new Error("มีการบันทึกพร้อมกันจำนวนมาก กรุณาลองใหม่อีกครั้ง");
}
const TBL={motor:{key:"motors",file:"motors.json",hkey:"hm",hfile:"hist_motor.json",ref:"mt",fields:["date","hp","kw","pole","rpm","frame","mount","brand","store","status","usedAt","remark","photos","i_ug","i_vg","i_wg","i_uv","i_uw","i_vw","i_u12","i_v12","i_w12","plate","cond"]},
  plan:{key:"plans",file:"plans.json",hkey:"hp",hfile:"hist_plan.json",ref:"id",fields:["date","type","wo","desc","people","remark","photos"]},
  cb:{key:"cb",file:"cb.json",hkey:"hc",hfile:"hist_cb.json",ref:"id",fields:["date","motor","pct","inspector","remark","photos"]},
  dcu:{key:"dcu",file:"dcu.json",hkey:"hd",hfile:"hist_dcu.json",ref:"id",fields:["date","no","status","loc","instDate","faultDate","fault","repairDate","repairNote","operator","remark","photos"]},
  csz:{key:"csz",file:"csz.json",hkey:"hz",hfile:"hist_csz.json",ref:"id",fields:["zone",...SZF,"seed","hide"]},
  pmj:{key:"pmj",file:"pmj.json",hkey:"hpj",hfile:"hist_pmj.json",ref:"id",fields:["name","kw"]}};
const need=(st,uid)=>{if(!st.allowed.includes(uid)||!st.users[uid])throw new Error("UNAUTHORIZED")};
const initFiles=a=>({"allowed.txt":{content:"# รายชื่อรหัสพนักงานที่อนุญาตให้ใช้ระบบ (หนึ่งรหัสต่อบรรทัด) เพิ่ม/ลบได้ที่ไฟล์นี้\n"+a+"\n"},
  "reset.txt":{content:"# ใส่รหัสพนักงานที่ต้องการรีเซ็ตรหัสผ่านไว้ที่นี่ (หนึ่งรหัสต่อบรรทัด) คนนั้นจะสมัครตั้งรหัสใหม่ได้\n"},
  "users.json":{content:"{}"},"meta.json":{content:'{"counter":0}'},"motors.json":{content:"[]"},"plans.json":{content:"[]"},"hist_motor.json":{content:"[]"},"hist_plan.json":{content:"[]"},"cb.json":{content:"[]"},"hist_cb.json":{content:"[]"},"dcu.json":{content:"[]"},"hist_dcu.json":{content:"[]"},"csz.json":{content:"[]"},"hist_csz.json":{content:"[]"},"pmj.json":{content:"[]"},"hist_pmj.json":{content:"[]"}});
function lockInfo(){try{return JSON.parse(localStorage.getItem("oh_f")||"{}")}catch(e){return{}}}
function locked(id){const x=lockInfo()[id];return !!x&&x.n>=5&&x.u>Date.now()}
function noteFail(id){const o=lockInfo(),now=Date.now(),x=o[id]&&o[id].u>now?o[id]:{n:0,u:now+6e5};x.n++;o[id]=x;try{localStorage.setItem("oh_f",JSON.stringify(o))}catch(e){}}
function clearFail(id){const o=lockInfo();delete o[id];try{localStorage.setItem("oh_f",JSON.stringify(o))}catch(e){}}

async function api_login(id,pw){
  id=cleanId(id);pw=String(pw||"");
  if(locked(id))return{ok:false,msg:"ใส่รหัสผิดหลายครั้ง กรุณารอ 10 นาทีแล้วลองใหม่"};
  const st=await readState(),u=st.users[id];
  if(!st.allowed.includes(id)||!u||await pbk(pw,u.salt)!==u.hash){noteFail(id);return{ok:false,msg:"รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง (ถ้ายังไม่เคยสมัคร กรุณากด สมัครสมาชิก)"}}
  clearFail(id);return{ok:true,token:id,me:{id,name:u.name||id}};
}
async function api_register(name,id,pw){
  name=String(name||"").trim();id=cleanId(id);pw=String(pw||"");
  if(!name||!id)return{ok:false,msg:"กรุณากรอกชื่อ-สกุลและรหัสพนักงาน"};
  if(pw.length<6)return{ok:false,msg:"รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร"};
  const salt=uuid(),hash=await pbk(pw,salt);
  return mutate(st=>{
    const rs=st.reset.includes(id);
    if(!st.allowed.includes(id))return{res:{ok:false,msg:`รหัส ${id} ไม่อยู่ใน allowed.txt ของ Gist ${CFG.gist} (ระบบอ่านพบ: ${st.allowed.join(", ")||"ไม่มีรหัส"})`}};
    if(st.users[id]&&!rs)return{res:{ok:false,msg:"รหัสพนักงานนี้สมัครสมาชิกแล้ว ถ้าลืมรหัสผ่านให้ติดต่อผู้ดูแลระบบ"}};
    st.users[id]={name,salt,hash,at:Date.now()};
    const files={"users.json":st.users};
    if(rs)files["reset.txt"]=String(st.raw["reset.txt"]||"").split(/\r?\n/).filter(l=>l.trim()!==id).join("\n")||"# reset";
    return{files,res:{ok:true,token:id,me:{id,name}}};
  });
}
async function api_change_password(id,oldPw,newPw){
  id=cleanId(id);oldPw=String(oldPw||"");newPw=String(newPw||"");
  if(newPw.length<6)return{ok:false,msg:"รหัสผ่านใหม่ต้องยาวอย่างน้อย 6 ตัวอักษร"};
  if(locked(id))return{ok:false,msg:"ใส่รหัสผิดหลายครั้ง กรุณารอ 10 นาทีแล้วลองใหม่"};
  const st=await readState(),u=st.users[id];
  if(!st.allowed.includes(id)||!u||await pbk(oldPw,u.salt)!==u.hash){noteFail(id);return{ok:false,msg:"รหัสพนักงานหรือรหัสผ่านเดิมไม่ถูกต้อง"}}
  if(oldPw===newPw)return{ok:false,msg:"รหัสผ่านใหม่ต้องต่างจากรหัสผ่านเดิม"};
  clearFail(id);
  const salt=uuid(),hash=await pbk(newPw,salt),oldHash=u.hash;
  return mutate(s=>{
    const cur=s.users[id];
    if(!s.allowed.includes(id)||!cur)return{res:{ok:false,msg:"ไม่พบผู้ใช้นี้ในระบบ"}};
    if(cur.hash!==oldHash)return{res:{ok:false,msg:"รหัสผ่านเพิ่งถูกเปลี่ยนโดยผู้อื่น กรุณาลองใหม่"}};
    s.users[id]={...cur,salt,hash,pwAt:Date.now()};
    return{files:{"users.json":s.users},res:{ok:true}};
  });
}
async function api_rev(uid){return headVer()}
async function api_list(uid){
  const st=await readState();need(st,uid);
  return{motors:st.motors,plans:st.plans,cb:st.cb,dcu:st.dcu,csz:st.csz,pmj:st.pmj,rev:st.ver,me:{id:uid,name:st.users[uid].name||uid},
    people:Object.entries(st.users).filter(([i,u])=>st.allowed.includes(i)&&u.name).map(([i,u])=>({id:i,name:u.name}))};
}
async function api_history(uid,kind,ref){
  const T=TBL[kind],st=await readState();need(st,uid);
  return st[T.hkey].filter(h=>String(h.ref)===String(ref)).map(h=>({ts:h.ts,u:h.user,act:h.act,ch:h.ch||[]})).sort((a,b)=>b.ts-a.ts);
}
/* รูปภาพ: เก็บเป็นไฟล์ข้อความ base64 ใน Gist ย่อย (secret) ต่อการบันทึก 1 ครั้ง เพื่อไม่ให้ไฟล์ฐานข้อมูลหลักใหญ่ขึ้น */
async function putPhotos(list){
  if(!list.length)return[];
  const files={},t=Date.now();list.forEach((d,i)=>files[`ph_${t}_${i}.b64`]={content:d});
  const g=await gh("/gists","POST",{description:"OH photos",public:false,files});
  return Object.keys(files).map(n=>g.id+":"+n);
}
async function dropPhotos(refs){
  const by={};refs.forEach(r=>{const[g,n]=r.split(":");(by[g]=by[g]||[]).push(n)});
  for(const g of Object.keys(by)){try{const d=await gh("/gists/"+g);
    if(Object.keys(d.files).every(n=>by[g].includes(n)))await gh("/gists/"+g,"DELETE");
    else{const f={};by[g].forEach(n=>f[n]=null);await gh("/gists/"+g,"PATCH",{files:f})}}catch(e){}}
}
async function api_photo(uid,ref){
  const[gid,name]=String(ref).split(":"),g=await gh("/gists/"+gid),f=g.files&&g.files[name];
  if(!f)throw new Error("ไม่พบรูป");
  return f.truncated?await (await fetch(f.raw_url)).text():f.content;
}
function saveOp(st,T,kind,uid,rec,expVer,refs){
  need(st,uid);
  const list=st[T.key],hist=st[T.hkey],now=Date.now(),clean={};
  T.fields.forEach(k=>clean[k]=String(rec[k]==null?"":rec[k]).trim());
  if(kind!=="csz"&&kind!=="pmj"&&!clean.date)throw new Error("กรุณาระบุวันที่");
  if(kind==="pmj"){if(!clean.name)throw new Error("กรุณากรอกชื่องาน PM");if(!clean.kw)throw new Error("กรุณากรอกคำที่ใช้ค้นหา");clean.name=clean.name.slice(0,80);clean.kw=clean.kw.slice(0,200)}
  if(kind==="csz"){if(!CB_ZN[clean.zone])throw new Error("กรุณาเลือก Zone");if(!clean.sEquip)throw new Error("กรุณากรอกชื่อ Equipment");
    SZF.forEach(k=>{clean[k]=clean[k].slice(0,80)});clean.hide=clean.hide==="1"?"1":"";clean.seed=clean.seed.slice(0,12)}
  if(kind==="motor"){INSK.forEach(k=>{clean[k]=clean[k].slice(0,16)});
    if(clean.plate&&!PLATE_TXT[clean.plate])throw new Error("ค่า Name plate ไม่ถูกต้อง");
    if(clean.cond!==""){const n=Number(clean.cond);if(!isFinite(n)||n<1||n>100)throw new Error("สภาพภายนอกต้องเป็นตัวเลข 1-100 %");clean.cond=String(n)}}
  if(kind==="dcu"){const n=Number(clean.no);if(!Number.isInteger(n)||n<1||n>DCU_N)throw new Error("เลข DCU ต้องเป็นจำนวนเต็ม 1-"+DCU_N);clean.no=String(n);
    if(!DCU_ST[clean.status])throw new Error("กรุณาเลือกสถานะ");if(!clean.operator)throw new Error("กรุณาเลือกผู้ดำเนินการ");
    ["instDate","faultDate","repairDate"].forEach(k=>{if(clean[k]&&!/^\d{4}-\d{2}-\d{2}$/.test(clean[k]))throw new Error("รูปแบบวันที่ไม่ถูกต้อง")});
    if(clean.instDate&&clean.faultDate&&clean.faultDate<clean.instDate)throw new Error("วันที่ถอดต้องไม่ก่อนวันที่ติดตั้ง");
    clean.fault=clean.fault.slice(0,600);clean.loc=clean.loc.slice(0,120);clean.repairNote=clean.repairNote.slice(0,300)}
  if(kind==="plan"&&!clean.wo&&!clean.desc)throw new Error("กรุณากรอก Work Order หรือรายละเอียดงาน");
  if(kind==="cb"){if(!clean.motor)throw new Error("กรุณาเลือก DC Motor");if(!clean.inspector)throw new Error("กรุณาเลือกผู้ตรวจเช็ค");const n=Number(clean.pct);if(clean.pct===""||!isFinite(n)||n<0||n>100)throw new Error("ความยาวที่เหลือต้องเป็นตัวเลข 0-100 %");clean.pct=String(n)}
  const isNew=!rec.id;let cur=null,idx=-1;
  if(!isNew){idx=list.findIndex(r=>r.id===rec.id);if(idx<0)return{res:{gone:true}};cur=list[idx];
    if(expVer!==null&&expVer!==undefined&&cur.version!==Number(expVer))return{res:{conflict:true,current:cur}}}
  let o,trash=[],used=[];
  if(isNew){o={id:uuid(),user:uid,createdAt:now,updatedAt:now,updatedBy:uid,version:1};
    if(kind==="motor"){const c=Math.max(st.meta.counter||0,0,...list.map(r=>num(r.mt)))+1;o.mt=fmtMt(c);st.meta.counter=c}}
  else o={...cur};
  if(T.fields.includes("photos")){
    const have=isNew?[]:String(cur.photos||"").split(",").filter(Boolean),keep=String(clean.photos).split(",").filter(x=>have.includes(x));
    trash=have.filter(x=>!keep.includes(x));used=refs.slice(0,Math.max(0,4-keep.length));clean.photos=keep.concat(used).join(",");
  }
  const ch=isNew?[]:T.fields.filter(k=>String(cur[k]??"")!==clean[k]).map(k=>({k,a:cur[k]??"",b:clean[k]}));
  if(!isNew&&!ch.length)return{res:{ok:true,rec:cur,noChange:true,changes:0,used:[],trash:[]}};
  Object.assign(o,clean);if(!isNew){o.updatedAt=now;o.updatedBy=uid;o.version=cur.version+1}
  if(isNew)list.unshift(o);else list[idx]=o;
  hist.push({ts:now,ref:o[T.ref],user:uid,act:isNew?"บันทึกครั้งแรก":"แก้ไขข้อมูล",ch});
  const files={[T.file]:list,[T.hfile]:hist};if(kind==="motor")files["meta.json"]=st.meta;
  return{files,res:{ok:true,rec:o,isNew,changes:ch.length,used,trash}};
}
async function api_save(uid,kind,rec,expVer,newPhotos){
  const T=TBL[kind];if(!T)throw new Error("ชนิดข้อมูลไม่ถูกต้อง");
  const hasPh=T.fields.includes("photos"),kept=hasPh?String(rec.photos||"").split(",").filter(Boolean).length:0;
  const refs=hasPh?await putPhotos((newPhotos||[]).filter(d=>/^data:image\/(jpeg|png|webp);base64,/.test(d)).slice(0,Math.max(0,4-kept))):[];
  let res;
  try{res=await mutate(st=>saveOp(st,T,kind,uid,rec,expVer,refs))}catch(e){await dropPhotos(refs);throw e}
  if(hasPh){const un=refs.filter(r=>!(res.used||[]).includes(r));if(un.length)await dropPhotos(un);if(res.trash&&res.trash.length)await dropPhotos(res.trash)}
  return res;
}
async function api_delete(uid,kind,id,expVer){
  const T=TBL[kind];if(!T)throw new Error("ชนิดข้อมูลไม่ถูกต้อง");
  return mutate(st=>{need(st,uid);const list=st[T.key],i=list.findIndex(r=>r.id===id);if(i<0)return{res:{ok:true}};const cur=list[i];
    if(expVer!=null&&cur.version!==Number(expVer))return{res:{conflict:true,current:cur}};
    list.splice(i,1);st[T.hkey].push({ts:Date.now(),ref:cur[T.ref],user:uid,act:"ลบรายการ",ch:[],snap:cur});
    return{files:{[T.file]:list,[T.hfile]:st[T.hkey]},res:{ok:true}}});
}
async function api_import(uid,arr){
  if(!Array.isArray(arr))throw new Error("รูปแบบข้อมูลไม่ถูกต้อง");
  return mutate(st=>{need(st,uid);
    const now=Date.now(),ids=new Set(st.motors.map(r=>r.id)),mts=new Set(st.motors.map(r=>r.mt));
    let c=Math.max(st.meta.counter||0,0,...st.motors.map(r=>num(r.mt)),...arr.map(r=>r?num(r.mt):0),0),renum=0;
    const inc=arr.filter(r=>r&&r.id&&!ids.has(String(r.id)));
    inc.filter(r=>!r.mt).sort((a,b)=>(a.ts||0)-(b.ts||0)).forEach(r=>{r.mt=fmtMt(++c)});
    inc.forEach(r=>{
      if(mts.has(r.mt)){r.mt=fmtMt(++c);renum++}mts.add(r.mt);
      const ts=Number(r.ts)||now,o={id:String(r.id),mt:r.mt};
      TBL.motor.fields.forEach(k=>o[k]=String(r[k]==null?"":r[k]));
      o.photos="";if(o.store==="Store เดือน")o.store="Store เถื่อน";o.status=o.status||"stock";
      o.user=String(r.user||"");o.createdAt=ts;o.updatedAt=ts;o.updatedBy=o.user;o.version=1;st.motors.push(o);
      (Array.isArray(r.history)?r.history:[]).forEach(h=>st.hm.push({ts:Number(h.ts)||ts,ref:o.mt,user:String(h.u||""),act:String(h.act||""),ch:h.ch||[]}));
      st.hm.push({ts:now,ref:o.mt,user:uid,act:"นำเข้าจากไฟล์สำรอง",ch:[]});
    });
    st.meta.counter=c;
    return{files:{"motors.json":st.motors,"hist_motor.json":st.hm,"meta.json":st.meta},res:{added:inc.length,skipped:arr.length-inc.length,renumbered:renum}};
  });
}
async function api_save_many(uid,kind,items){
  const T=TBL[kind];if(kind!=="cb"||!T)throw new Error("ชนิดข้อมูลไม่ถูกต้อง");
  if(!Array.isArray(items)||!items.length)throw new Error("ไม่มีรายการให้บันทึก");
  if(items.length>60)throw new Error("บันทึกได้ครั้งละไม่เกิน 60 รายการ");
  const refs=[];
  try{
    for(const it of items)refs.push(await putPhotos((it.photos||[]).filter(d=>/^data:image\/(jpeg|png|webp);base64,/.test(d)).slice(0,4)));
    return await mutate(st=>{
      need(st,uid);const recs=[];let files=null;
      items.forEach((it,i)=>{const o=saveOp(st,T,kind,uid,{...it.rec,id:"",photos:""},null,refs[i]);files=o.files;recs.push(o.res.rec)});
      return{files,res:{ok:true,recs}};
    });
  }catch(e){for(const r of refs){try{await dropPhotos(r)}catch(x){}}throw e}
}
const API={api_save_many,api_login,api_register,api_change_password,api_list,api_rev,api_save,api_delete,api_history,api_photo,api_import};
async function wpost(fn,args,tok){
  let r;
  try{r=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json",...(tok?{Authorization:"Bearer "+tok}:{})},body:JSON.stringify({fn,args})})}
  catch(e){throw new Error("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ต")}
  const j=await r.json().catch(()=>null);
  if(!j)throw new Error("เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง (HTTP "+r.status+")");
  if(!j.ok)throw new Error(j.error||"เกิดข้อผิดพลาด");
  return j.data;
}
/* โหมด Worker: รหัสผ่านถูกแฮชในเบราว์เซอร์ก่อนส่ง (ไม่ส่งรหัสผ่านจริง) แล้วเซิร์ฟเวอร์ออก session ให้ */
async function wapi(fn,a){
  if(fn==="api_login"){const id=cleanId(a[0]),sl=await wpost("api_salt",[id]);return wpost("api_login",[id,await pbk(String(a[1]||""),sl.salt)])}
  if(fn==="api_register"){const salt=uuid(),pw=String(a[2]||"");return wpost("api_register",[a[3]||"",a[0],cleanId(a[1]),salt,await pbk(pw,salt)])}
  if(fn==="api_change_password"){const id=cleanId(a[0]),sl=await wpost("api_salt",[id]),salt=uuid();return wpost("api_change_password",[id,await pbk(String(a[1]||""),sl.salt),salt,await pbk(String(a[2]||""),salt)])}
  return wpost(fn,a.slice(1),a[0]);
}
async function api(fn,...a){
  try{return WM?await wapi(fn,a):await API[fn](...a)}
  catch(e){if(e&&e.message==="UNAUTHORIZED")logout("สิทธิ์การเข้าใช้งานถูกเปลี่ยน กรุณาเข้าสู่ระบบใหม่");throw e}
}
const call=(fn,...a)=>api(fn,TOKEN,...a);

const L=k=>k==="motor"?M:k==="cb"?CB:k==="dcu"?DCU:k==="csz"?CSZ:k==="pmj"?PMJ:P;
function upsert(k,r){const l=L(k),i=l.findIndex(d=>d.id===r.id);if(i>=0)l[i]=r;else l.unshift(r)}
function stamp(t){$("sync").textContent=t||"อัปเดตล่าสุด "+new Date().toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"})}
async function refresh(){
  const r=await call("api_list");M=r.motors;P=r.plans;CB=r.cb||[];DCU=r.dcu||[];CSZ=r.csz||[];PMJ=r.pmj||[];PEOPLE=r.people;REV=r.rev;setMe(r.me);
  fillLists();render();stamp();handlePendingMt();
  const c=mEdit&&M.find(d=>d.id===mEdit);
  if(c&&c.version!==mVer)say("คำเตือน: "+c.mt+" ถูกแก้ไขโดย "+(c.updatedBy||"ผู้อื่น")+" ระหว่างที่คุณกำลังแก้ไข ถ้ากดบันทึกระบบจะถามยืนยัน");
  const q=pEdit&&P.find(d=>d.id===pEdit);
  if(q&&q.version!==pVer)psay("คำเตือน: รายการนี้ถูกแก้ไขโดย "+(q.updatedBy||"ผู้อื่น")+" ระหว่างที่คุณกำลังแก้ไข");
}
async function checkRev(){
  if(!TOKEN||document.hidden||busy)return;
  try{const v=await call("api_rev");if(v!==REV)await refresh();else stamp()}catch(e){stamp("เชื่อมต่อไม่ได้")}
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkRev()});
function setBusy(b){busy=b;$("save").disabled=$("saveP").disabled=$("psave").disabled=$("csave").disabled=$("cadd").disabled=$("dsave").disabled=$("szsave").disabled=b}
async function doSave(kind,rec,ver,add,say2){
  let res=await call("api_save",kind,rec,ver,add||[]);
  if(res.gone){say2("รายการนี้ถูกลบโดยผู้อื่นแล้ว");await refresh();return null}
  if(res.conflict){
    const c=res.current;
    if(confirm(`รายการนี้ถูกแก้ไขโดย ${c.updatedBy||"ผู้อื่น"} เมื่อ ${fmtTs(c.updatedAt)} ระหว่างที่คุณกำลังแก้ไข\n\nOK = โหลดข้อมูลล่าสุดมาแก้ไขใหม่ (ค่าที่คุณกรอกจะหายไป)\nCancel = ดูตัวเลือกอื่น`)){upsert(kind,c);return{reload:c}}
    if(!confirm("ต้องการบันทึกทับข้อมูลล่าสุดด้วยค่าที่คุณกรอกหรือไม่?")){say2("ยังไม่ได้บันทึก (ข้อมูลถูกแก้ไขโดยผู้อื่นแล้ว)");return null}
    res=await call("api_save",kind,rec,c.version,add||[]);
    if(res.conflict){say2("มีคนแก้ไขซ้ำอีกครั้ง กรุณาลองใหม่");return null}
  }
  return res;
}
async function delRec(kind,id){
  const r=L(kind).find(d=>d.id===id);if(!r)return;
  const nm=kind==="pmj"?r.name:kind==="csz"?r.sEquip:kind==="motor"?r.mt:kind==="cb"?(r.motor+" "+fmtDate(r.date)):kind==="dcu"?("DCU No."+r.no+" "+fmtDate(r.date)):(r.wo||"แผนงาน");
  if(!confirm(`ลบ ${nm} พร้อมประวัติทั้งหมด?`+(kind==="motor"?'\nถ้าเสียหายใช้ไม่ได้ ให้ใช้สถานะ "เสียหาย ซ่อมไม่ได้" แทนการลบ':"")))return;
  try{
    const res=await call("api_delete",kind,id,r.version);
    if(res.conflict){alert("รายการนี้ถูกแก้ไขโดยผู้อื่นแล้ว กรุณาตรวจสอบข้อมูลล่าสุดก่อนลบ");upsert(kind,res.current)}
    else{const l=L(kind),i=l.findIndex(d=>d.id===id);if(i>=0)l.splice(i,1)}
    fillLists();render();
  }catch(e){alert("ลบไม่สำเร็จ: "+(e.message||e))}
}
async function showHist(kind,id){
  const r=L(kind).find(d=>d.id===id);if(!r)return;
  const ref=kind==="motor"?r.mt:r.id;
  $("dlgT").textContent="ประวัติ "+(kind==="motor"?r.mt:kind==="cb"?(r.motor+" "+fmtDate(r.date)):(r.wo||"แผนงาน"));$("dlgB").textContent="กำลังโหลด...";$("dlg").showModal();
  try{
    const h=await call("api_history",kind,ref);
    $("dlgB").innerHTML=h.map(x=>`<div class="hi"><b>${esc(x.act)}</b><small>${fmtTs(x.ts)}${x.u?" โดย "+esc(x.u):""}</small>${x.ch&&x.ch.length?"<ul>"+x.ch.map(c=>`<li>${esc(LBL[c.k]||c.k)}: ${esc(hv(c.k,c.a))} → ${esc(hv(c.k,c.b))}</li>`).join("")+"</ul>":""}</div>`).join("")||"ไม่มีประวัติ";
  }catch(e){$("dlgB").textContent="โหลดประวัติไม่สำเร็จ: "+(e.message||e)}
}
function hv(k,v){return k==="no"?"DCU No."+v:(k==="instDate"||k==="faultDate"||k==="repairDate")?(fmtDate(v)||"-"):k==="plate"?(PLATE_TXT[v]||v||"-"):k==="cond"?(v===""||v==null?"-":v+" %"):k==="status"?(ST[v]||DCU_ST[v]||v||"-"):k==="date"?fmtDate(v):k==="pct"?(v===""||v==null?"-":v+" %"):k==="photos"?String(v||"").split(",").filter(Boolean).length+" รูป":(v||"-")}
$("dlgX").onclick=()=>$("dlg").close();

/* ---- ธีม / เมนู ---- */
function setTheme(t){document.documentElement.dataset.theme=t;$("thm").checked=t==="dark";try{localStorage.setItem("oh_theme",t)}catch(e){}}
$("thm").onchange=()=>setTheme($("thm").checked?"dark":"light");
try{setTheme(localStorage.getItem("oh_theme")||"dark")}catch(e){setTheme("dark")}
$("nav").innerHTML=NAV.map(n=>Array.isArray(n)?`<button class="ni" data-go="${n[0]}">${ico(n[2])}<span>${n[1]}</span></button>`:
 `<div class="grp"><button class="lab" data-t="1"><span>${n.g}</span><span>▾</span></button><div class="sub">${n.items.map(i=>`<button class="ni" data-go="${i[0]}">${ico(i[0].endsWith("form")?"pen":"list")}<span>${i[1]}</span></button>`).join("")}</div></div>`).join("");
$("nav").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.go){go(b.dataset.go);$("side").classList.remove("open")}else if(b.dataset.t)b.parentNode.classList.toggle("shut")};
$("menuBtn").onclick=()=>$("side").classList.toggle("open");
function go(p){PAGE=p;route()}
function route(){
  document.querySelectorAll(".page").forEach(e=>e.classList.toggle("on",e.id==="pg-"+PAGE));
  document.querySelectorAll("#nav .ni").forEach(e=>e.classList.toggle("on",e.dataset.go===PAGE));
  render();window.scrollTo(0,0);
}
function render(){if(PAGE==="home")renderHome();else if(PAGE==="mdata")renderMotors();else if(PAGE==="pdata")renderPlans();else if(PAGE==="cdata")renderCB();else if(PAGE==="ddata")renderDcu();else if(PAGE==="csize")renderSize()}
function setMe(m){ME=m;if(m){try{sessionStorage.setItem("oh_me",JSON.stringify(m))}catch(e){}$("meName").textContent=m.name;$("meId").textContent="User "+m.id;$("meAv").textContent=(m.name||m.id).trim().charAt(0).toUpperCase()}}

/* ---- Home / Dashboard ---- */
let uidC=0;
/* เกณฑ์สีของ Carbon brush บนหน้า Home (ปรับตัวเลขได้): ≥ watch = ปกติ, low ถึง watch = ควรเฝ้าดู, < low = ต่ำ */
const CB_LEVELS={watch:50,low:30};
const cbLevel=p=>p<CB_LEVELS.low?"low":p<CB_LEVELS.watch?"watch":"ok",LV_TXT={ok:"ปกติ",watch:"ควรเฝ้าดู",low:"ต่ำ"};
function barChart(el,vals,aria,unit){
  const W=Math.max(300,Math.round(el.clientWidth||600)),H=240,L=34,R=8,T=20,B=30,top=Math.max(4,Math.ceil(Math.max(...vals)/4)*4),slot=(W-L-R)/12,bw=Math.min(36,slot*.62),id="bg"+(++uidC);
  let g=`<defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#004df3"/><stop offset="1" stop-color="#00e5fa"/></linearGradient></defs>`;
  for(let i=0;i<=4;i++){const y=T+(H-T-B)*(1-i/4);g+=`<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" style="stroke:var(--ln)"/><text x="${L-7}" y="${y+4}" text-anchor="end" style="fill:var(--mu);font-size:12px">${top*i/4}</text>`}
  vals.forEach((v,i)=>{const h=(H-T-B)*v/top,x=L+slot*i+(slot-bw)/2;
    g+=`<rect x="${x}" y="${H-B-h}" width="${bw}" height="${h}" rx="5" fill="url(#${id})"><title>${MN[i]} · ${v} ${unit}</title></rect>${v?`<text x="${x+bw/2}" y="${H-B-h-7}" text-anchor="middle" style="fill:var(--ink);font-size:12px;font-weight:600">${v}</text>`:""}<text x="${x+bw/2}" y="${H-9}" text-anchor="middle" style="fill:var(--mu);font-size:${W<420?10:12}px">${MS[i]}</text>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${aria}">${g}</svg>`;
}
/* กราฟแท่งแนวนอน: ค่า Carbon brush ล่าสุดของแต่ละตัว เรียงจากน้อยไปมาก (ใช้ทั้งหน้า Home และหน้าประวัติ) */
function cbBars(el,sel,onPick,tiles){
  const last=m=>CB.filter(r=>r.motor===m).sort((x,y)=>cbSort(y,x))[0];
  const rows=CB_MOTORS.map(m=>{const r=last(m);return{m,r,p:r?Math.max(0,Math.min(100,+r.pct)):null}});
  const have=rows.filter(x=>x.r),none=rows.length-have.length;
  const cnt={low:0,watch:0,ok:0};have.forEach(x=>cnt[cbLevel(x.p)]++);
  const W=CB_LEVELS.watch,Lw=CB_LEVELS.low;
  const lg=`<div class="lg2"><span class="lv-ok"><i></i>ปกติ ≥${W}% <b>${cnt.ok}</b></span><span class="lv-watch"><i></i>ควรเฝ้าดู ${Lw}–${W-1}% <b>${cnt.watch}</b></span><span class="lv-low"><i></i>ต่ำ &lt;${Lw}% <b>${cnt.low}</b></span>${none?`<span class="lv-none"><i></i>ยังไม่ตรวจ <b>${none}</b></span>`:""}</div><div class="lg2" style="margin-top:2px"><span class="ago-ok"><i style="background:var(--ok)"></i>ตรวจเมื่อ 1–3 เดือน <b>เขียว</b></span><span class="ago-watch"><i style="background:var(--wr)"></i>3.1–6 เดือน <b>เหลือง</b></span><span class="ago-low"><i style="background:var(--bad)"></i>6.1+ เดือน <b>แดง</b></span></div>`;
  const row=x=>{const lv=x.r?cbLevel(x.p):"none",a=x.r?monthsAgo(x.r.date):null;
    return `<div class="r lv-${lv}${sel===x.m?" on":""}" data-m="${esc(x.m)}" role="button" tabindex="0"${x.r?` title="${esc(x.m)} · ${x.p}% · ${fmtDate(x.r.date)} (${a.text})${x.r.inspector?" · "+esc(x.r.inspector):""} · คลิกเพื่ออัปเดทข้อมูลล่าสุด"`:` title="${esc(x.m)} · คลิกเพื่อบันทึกการตรวจครั้งแรก"`}><span class="nm">${esc(x.m)}${x.r?`<br>${agoBadge(x.r.date)}`:""}</span><div class="tr">${x.r?`<i style="width:${Math.max(x.p,1.5)}%"></i>`:"<em>ยังไม่มีข้อมูล</em>"}</div><span class="vl">${x.r?esc(x.r.pct)+"%":"-"}</span></div>`};
  const tile=x=>{const lv=x.r?cbLevel(x.p):"none";
    return `<button type="button" class="dct cbtl lv-${lv}" data-m="${esc(x.m)}" aria-label="${esc(x.m)} คลิกเพื่ออัปเดทข้อมูลล่าสุด"${x.r?` title="${esc(x.m)} · ${x.p}% · ${fmtDate(x.r.date)} (${monthsAgo(x.r.date).text}) · คลิกเพื่ออัปเดทข้อมูลล่าสุด"`:` title="${esc(x.m)} · คลิกเพื่อบันทึกการตรวจครั้งแรก"`}><b>${esc(x.m)}</b>${x.r?`<span class="dcs lv-${lv}">${LV_TXT[lv]} ${esc(x.r.pct)}%</span><span class="trk"><i style="width:${Math.max(x.p,1.5)}%"></i></span><small>ตรวจล่าสุด ${fmtDate(x.r.date)}</small>${agoBadge(x.r.date)}<span class="upd-hint">✎ คลิกเพื่ออัปเดท</span>`:`<small>ยังไม่มีข้อมูล</small><span class="upd-hint">✎ คลิกเพื่อบันทึกครั้งแรก</span>`}</button>`};
  const byM=Object.fromEntries(rows.map(x=>[x.m,x]));
  const zone=z=>{const zr=z.motors.map(m=>byM[m]),dn=zr.filter(x=>x.r).length;
    return `<h4 class="zh">Zone ${z.n} <small>${z.motors.length} ตัว · ตรวจแล้ว ${dn}</small></h4>`+(tiles?`<div class="dcg">${zr.map(tile).join("")}</div>`:zr.map(row).join(""))};
  el.innerHTML=`<div class="cbb">${lg}${CB_ZONES.map(zone).join("")}</div>`;
  const pick=onPick||cbPick;
  el.onclick=e=>{const r=e.target.closest(".r[data-m],.cbtl[data-m]");if(r)pick(r.dataset.m)};
  el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){const r=e.target.closest(".r[data-m],.cbtl[data-m]");if(r){e.preventDefault();pick(r.dataset.m)}}};
}
/* popup กราฟประวัติของมอเตอร์แต่ละตัว (หน้า Home) */
function cbPopup(m){
  const dlg=$("cbDlg"),pts=CB.filter(r=>r.motor===m).sort(cbSort),l=pts[pts.length-1];
  $("cbDT").textContent=m;
  if(!dlg.open)dlg.showModal();
  if(!l){$("cbDS").innerHTML=`<button class="btn" id="cbDUpd" type="button">✎ บันทึกการตรวจครั้งแรก</button>`;$("cbDC").innerHTML='<div class="empty">ยังไม่มีข้อมูล Inspection ของ '+esc(m)+'</div>';$("cbDK").innerHTML="";$("cbDH").innerHTML="";$("cbDUpd").onclick=()=>cbQuickUpdate(m);return}
  const lv=cbLevel(+l.pct),v=pts.map(r=>+r.pct).filter(isFinite),a=monthsAgo(l.date);
  $("cbDS").innerHTML=`<span class="pill lv-${lv}"><i></i>${esc(l.pct)}% · ${LV_TXT[lv]}</span>${agoBadge(l.date)}<span class="mu">ตรวจล่าสุด ${fmtDate(l.date)}${l.inspector?" · "+esc(l.inspector):""}</span><button class="btn" id="cbDUpd" type="button">✎ อัปเดทข้อมูลล่าสุด</button>`;
  $("cbDC").innerHTML=cbChart(m,$("cbDC").clientWidth);
  $("cbDK").innerHTML=`<span>ตรวจแล้ว <b>${pts.length}</b> ครั้ง</span><span>ต่ำสุด <b>${Math.min(...v)}%</b></span><span>สูงสุด <b>${Math.max(...v)}%</b></span><span>ผ่านมาแล้ว <b>${a.text}</b></span>`;
  const rec=pts.slice().reverse(),show=rec.slice(0,8);
  $("cbDH").innerHTML=`<table class="tq"><thead><tr><th>วันที่</th><th class="n">เหลือ</th><th>ผู้ตรวจเช็ค</th><th>Remark</th></tr></thead><tbody>${show.map(r=>`<tr><td data-l="วันที่">${fmtDate(r.date)}</td><td class="n" data-l="เหลือ"><b>${esc(r.pct)}%</b></td><td data-l="ผู้ตรวจเช็ค">${esc(r.inspector)||"-"}</td><td data-l="Remark">${esc(r.remark)||"-"}</td></tr>`).join("")}</tbody></table>${rec.length>show.length?`<p class="mu" style="margin:8px 0 0;font-size:12.5px">แสดง ${show.length} จาก ${rec.length} ครั้งล่าสุด</p>`:""}<button class="btn gh sm" id="cbDAll" type="button" style="margin-top:10px">ดูประวัติทั้งหมด / แก้ไข</button>`;
  $("cbDAll").onclick=()=>{$("cbDlg").close();cbPick(m)};
  $("cbDUpd").onclick=()=>cbQuickUpdate(m);
}
/* กดที่การ์ด Carbon brush บน Home แล้วอัปเดทข้อมูลล่าสุดได้ทันที */
function cbQuickUpdate(m){
  try{if($("cbDlg").open)$("cbDlg").close()}catch(e){}
  resetC();
  $("cdate").value=today();
  $("cmotor").value=m;
  fillInsp(ME&&ME.name?ME.name:"");
  const last=CB.filter(r=>r.motor===m).sort(cbSort).pop();
  csay(last?`อัปเดท ${m} · ล่าสุด ${last.pct}% เมื่อ ${fmtDate(last.date)} (${monthsAgo(last.date).text})`:`บันทึก ${m} ครั้งแรก`);
  go("cform");
  setTimeout(()=>$("cpct").focus(),60);
}
$("cbDX").onclick=()=>$("cbDlg").close();
$("cbDlg").addEventListener("click",e=>{if(e.target===$("cbDlg"))$("cbDlg").close()});
function cbPick(m){$("cfm").value=m;if(PAGE==="cdata"){renderCB();window.scrollTo({top:0,behavior:"smooth"})}else go("cdata")}
function renderHome(){
  const t=today(),ym=t.slice(0,7),pm=addM(ym,-1),ymOf=r=>(r.date||"").slice(0,7),sum=a=>a.reduce((x,y)=>x+y,0);
  const cm=m=>M.filter(r=>ymOf(r)===m).length,a=cm(ym),b=cm(pm),cs=s=>M.filter(r=>r.status===s).length,pc=m=>P.filter(r=>ymOf(r)===m).length;
  const delta=(x,y,u,short)=>{const d=y?Math.round((x-y)/y*100):null,tail=short?"":` (${y} ${u})`;
    return d===null?`<span class="dl">เดือนก่อน ${y} ${u}</span>`:d===0?`<span class="dl">เท่ากับเดือนก่อน${tail}</span>`:`<span class="dl ${d>0?"up":"dn"}">${d>0?"▲":"▼"} ${Math.abs(d)}% vs เดือนก่อน${tail}</span>`};
  const card=(l,v,s)=>`<div class="card stat"><small>${l}</small><b>${v}</b>${s||""}</div>`;
  const lastCb=m=>CB.filter(r=>r.motor===m).sort((x,y)=>cbSort(y,x))[0],cbDone=CB_MOTORS.filter(m=>lastCb(m)).length;
  const cbLast=CB.slice().sort((x,y)=>cbSort(y,x))[0];
  $("hsub").textContent=`สรุปข้อมูล ณ ${fmtDate(t)}`;
  $("hstats").innerHTML=card("มอเตอร์ทั้งหมดในระบบ",M.length,`<span class="dl">ในสต็อก ${cs("stock")} · ใช้งานอยู่ ${cs("used")}</span>`)+
    card(`Overhaul เดือน${MN[+ym.slice(5)-1]}`,a+" ตัว",delta(a,b,"ตัว"))+card("ซ่อมไม่ได้ (เสียหาย)",cs("scrap")+" ตัว")+
    card("งานประจำวัน เดือนนี้",pc(ym)+" งาน",`<span class="dl">วันนี้ ${P.filter(r=>r.date===t).length} งาน</span>`)+
    card("Carbon brush ตรวจแล้ว",`${cbDone}/${CB_MOTORS.length} ตัว`,`<span class="dl">${cbLast?"ล่าสุด "+fmtDate(cbLast.date):"ยังไม่มีข้อมูล"}</span>`);
  const years=[...new Set([...M.map(r=>+ymOf(r).slice(0,4)),...P.map(r=>+ymOf(r).slice(0,4))].filter(Boolean).concat(+t.slice(0,4)))].sort((x,y)=>y-x);
  $("hy").innerHTML=years.map(y=>`<option${y===HY?" selected":""}>${y}</option>`).join("");
  const mv=Array.from({length:12},(_,i)=>cm(`${HY}-${pad(i+1)}`)),pv=Array.from({length:12},(_,i)=>pc(`${HY}-${pad(i+1)}`)),pt=sum(pv);
  barChart($("hchart"),mv,"จำนวน Overhaul รายเดือน ปี "+HY,"ตัว");$("hchartN").textContent=`รวมปี ${HY}: ${sum(mv)} ตัว`;
  barChart($("pchart"),pv,"จำนวนงานประจำวันรายเดือน ปี "+HY,"งาน");$("pchartN").textContent=`รวมปี ${HY}: ${pt} งาน`;
  const mx=Math.max(...pv),mi=pv.indexOf(mx);
  $("pkv").innerHTML=[["วันนี้",P.filter(r=>r.date===t).length+" งาน",""],["เดือนนี้",pc(ym)+" งาน",delta(pc(ym),pc(pm),"งาน",true)],
    [`รวมปี ${HY}`,pt+" งาน",""],["เดือนที่ทำมากที่สุด",pt?`${MN[mi]}`:"-",pt?`${mx} งาน`:""]]
    .map(([l,v,s])=>`<div><span>${l}</span><b>${v}${s?`<small>${s}</small>`:""}</b></div>`).join("");
  $("hstatus").innerHTML=Object.entries(ST).map(([k,v])=>{const c=cs(k);return `<div><span>${v}</span> <b style="float:right">${c}</b><i><u style="width:${M.length?c/M.length*100:0}%"></u></i></div>`}).join("");
  $("cbHomeSub").textContent=`ตรวจแล้ว ${cbDone}/${CB_MOTORS.length} ตัว`;
  cbBars($("cbHome"),"",cbPopup,true);renderDcuHome();renderPmHome();
  const by={};M.forEach(r=>{const k=ymOf(r);if(k)by[k]=(by[k]||0)+1});
  let cum=0;const rows=Object.keys(by).sort().map(k=>({k,n:by[k],c:cum+=by[k]})).reverse();
  $("hmonths").innerHTML=rows.map(r=>`<tr><td>${MN[+r.k.slice(5)-1]} ${r.k.slice(0,4)}</td><td class="n" data-l="Overhaul (ตัว)">${r.n}</td><td class="n" data-l="สะสม (ตัว)">${r.c}</td></tr>`).join("")||'<tr><td colspan="3" class="empty">ยังไม่มีข้อมูล</td></tr>';
}
$("hy").onchange=()=>{HY=+$("hy").value;renderHome()};
$("cbMore").onclick=()=>go("cdata");

/* ---- Sticker (มี QR Code สแกนแล้วเปิดฟอร์มแก้ไขของมอเตอร์ตัวนั้น) ---- */
function sticker(r){
  const el=$("sticker");el.style.setProperty("--w",S.w+"mm");el.style.setProperty("--h",S.h+"mm");
  $("pageStyle").textContent=`@page{size:${S.w}mm ${S.h}mm;margin:0}`;
  const c=(l,v)=>`<div><small>${l}</small> <b>${esc(v||"-")}</b></div>`;
  el.innerHTML=`<div class="st-wrap"><div class="st-info"><div class="st-mt">${esc(r.mt)}</div><div class="st-g">${c("Hp",r.hp)}${c("kW",r.kw)}${c("Pole",r.pole)}${c("RPM",r.rpm)}${c("Frame",r.frame)}${c("วันที่",fmtDate(r.date))}</div></div><div class="st-qr">${qrImg(r.mt,160)}<small>สแกนเพื่อกรอกข้อมูล</small></div></div>${r.status==="scrap"?'<div class="st-x">ซ่อมไม่ได้</div>':""}`;
}
function printSticker(r){
  if(r.status==="scrap"&&!confirm(r.mt+" ถูกบันทึกว่าซ่อมไม่ได้ ยังต้องการพิมพ์ Sticker หรือไม่?"))return;
  sticker(r);window.print();
}
$("sw").value=S.w;$("sh").value=S.h;
function saveS(){S.w=Math.min(200,Math.max(20,+$("sw").value||70));S.h=Math.min(200,Math.max(15,+$("sh").value||40));try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}}
$("sw").onchange=$("sh").onchange=saveS;
$("testPrint").onclick=()=>{saveS();sticker({mt:"MT-0000",hp:"10",kw:"7.5",pole:"4",rpm:"1450",frame:"132M",date:today(),status:"stock"});window.print()};

/* ---- ฟอร์มมอเตอร์ ---- */
const ERRT=/^(กรุณา|เลข DCU|วันที่ถอด|รูปแบบวันที่|บันทึกไม่สำเร็จ|ความยาว|แนบรูป|เชื่อมต่อไม่ได้|แก้ไข.*ไม่ได้)/;
const putMsg=(id,t)=>{const e=$(id);e.textContent=t;e.style.color=ERRT.test(t)?"var(--bad)":""};
const say=t=>putMsg("msg",t),psay=t=>putMsg("pmsg",t),csay=t=>putMsg("cmsg",t);
const npc=r=>String(r.photos||"").split(",").filter(Boolean).length;
const opts=(a,first)=>(first?`<option value="">${first}</option>`:"")+a.map(b=>`<option>${esc(b)}</option>`).join("");
function fillSelects(){
  $("brand").innerHTML=opts([...BRANDS,OTHER],"-- เลือก --");$("store").innerHTML=opts(STORES,"-- เลือก --");$("mount").innerHTML='<option value="">-- เลือก --</option>'+MOUNTS.map(v=>`<option value="${v}">${esc(MOUNT_TXT[v])}</option>`).join("");
  $("status").innerHTML=Object.entries(ST).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  $("fStatus").innerHTML='<option value="">ทุกสถานะ</option>'+Object.entries(ST).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
}
function fillLists(){
  $("mtList").innerHTML=[...M].sort((a,b)=>num(a.mt)-num(b.mt)).map(r=>`<option value="${r.mt}">${esc([r.hp&&r.hp+" Hp",r.frame,r.brand].filter(Boolean).join(" "))}</option>`).join("");
  const keep=["fHp","fBrand","fStore"].map(i=>$(i).value);
  const hps=[...new Set(M.map(d=>hpKey(d.hp)).filter(Boolean))].sort((a,b)=>a-b);
  $("fHp").innerHTML='<option value="">ทุก Hp</option>'+hps.map(h=>`<option value="${h}">${h} Hp</option>`).join("");
  $("fBrand").innerHTML=opts([...new Set([...BRANDS,...M.map(d=>d.brand).filter(Boolean)])],"ทุกยี่ห้อ");
  $("fStore").innerHTML=opts([...new Set([...STORES,...M.map(d=>d.store).filter(Boolean)])],"ทุกที่เก็บ");
  ["fHp","fBrand","fStore"].forEach((i,k)=>$(i).value=keep[k]);
  $("ppick").innerHTML='<option value="">+ เลือกผู้ปฏิบัติงานจากรายชื่อสมาชิก</option>'+PEOPLE.map(p=>`<option value="${esc(p.name)}">${esc(p.name)} (${esc(p.id)})</option>`).join("");
  fillInsp();fillDcu();
}
function shrink(file,max=900,q=.7){return new Promise((res,rej)=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL("image/jpeg",q))};
  im.onerror=()=>rej(new Error("อ่านไฟล์รูปไม่ได้"));im.src=u})}
/* ตัวเลือกรูปแนบ (ใช้ซ้ำในฟอร์มมอเตอร์ / แผนงาน / Carbon brush) */
function Picker(boxId,inId,sayFn){
  const box=$(boxId),p={keep:[],add:[],
    render(){
      box.innerHTML=p.keep.map((id,i)=>`<div>${PC[id]&&PC[id]!=="…"?`<img src="${PC[id]}" alt="">`:"กำลังโหลด"}<button type="button" data-rk="${i}" aria-label="ลบรูป">×</button></div>`).join("")+
        p.add.map((d,i)=>`<div><img src="${d}" alt=""><button type="button" data-ra="${i}" aria-label="ลบรูป">×</button></div>`).join("");
      p.keep.filter(id=>!PC[id]).forEach(id=>{PC[id]="…";call("api_photo",id).then(d=>{PC[id]=d;p.render()}).catch(()=>{PC[id]=""})});
    },
    reset(){p.keep=[];p.add=[];p.render()}};
  box.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.rk!=null)p.keep.splice(+b.dataset.rk,1);else p.add.splice(+b.dataset.ra,1);p.render()};
  $(inId).onchange=async e=>{
    const fs=[...e.target.files];e.target.value="";
    for(const f of fs){if(p.keep.length+p.add.length>=4){sayFn("แนบรูปได้สูงสุด 4 รูป");break}
      try{p.add.push(await shrink(f))}catch(x){sayFn(x.message)}}
    p.render();
  };
  return p;
}
const ph=Picker("phBox","phIn",t=>say(t)),pph=Picker("pphBox","pphIn",t=>psay(t)),cph=Picker("cphBox","cphIn",t=>csay(t));
function resetForm(){
  mEdit=null;mVer=null;ph.reset();
  ["hp","kw","pole","rpm","frame","remark","brandOther","usedAt","mtq",...INSK,"cond"].forEach(i=>$(i).value="");setPlate("");
  $("date").value=today();$("brand").value="";$("mount").value="";$("store").value="";$("status").value="stock";
  $("brandOther").style.display="none";$("usedRow").style.display="none";
  $("mfTitle").textContent="เพิ่มมอเตอร์ใหม่";$("mtNo").textContent="MT-????";$("mtNote").textContent="ระบบออกเลขให้อัตโนมัติเมื่อบันทึก";
  $("mtQr").style.display="none";$("mtQr").innerHTML="";
  $("cancel").style.display="none";$("mfBox").classList.remove("editing");
}
function showMtQr(mt){
  const el=$("mtQr");if(!el)return;
  el.style.display="block";
  el.innerHTML=`<div class="qrbox">${qrImg(mt,120)}<div class="qrl"><b>${esc(mt)}</b><br>พิมพ์ Sticker นี้ติดมอเตอร์ สแกน QR เพื่อเปิดฟอร์มแก้ไขตัวนี้ได้ทันที<br><span style="font-size:11.5px">${esc(mtUrl(mt))}</span></div></div>`;
}
$("brand").onchange=()=>{$("brandOther").style.display=$("brand").value===OTHER?"block":"none"};
$("status").onchange=()=>{$("usedRow").style.display=$("status").value==="used"?"block":"none"};
function setPlate(v){$("plC").checked=v==="clear";$("plU").checked=v==="unclear"}
$("plC").onchange=()=>{if($("plC").checked)$("plU").checked=false};$("plU").onchange=()=>{if($("plU").checked)$("plC").checked=false};
function mVals(){
  let brand=$("brand").value;if(brand===OTHER)brand=$("brandOther").value.trim();const status=$("status").value;
  return{date:$("date").value,hp:$("hp").value,kw:$("kw").value,pole:$("pole").value,rpm:$("rpm").value,frame:$("frame").value.trim(),mount:$("mount").value,brand,store:$("store").value,status,usedAt:status==="used"?$("usedAt").value.trim():"",remark:$("remark").value.trim(),photos:ph.keep.join(","),...Object.fromEntries(INSK.map(k=>[k,$(k).value.trim()])),plate:$("plC").checked?"clear":$("plU").checked?"unclear":"",cond:$("cond").value.trim()};
}
async function saveM(pr){
  if(busy)return;const v=mVals();if(!v.date){say("กรุณาเลือกวันที่ Overhaul");return}
  if(v.cond!==""){const n=Number(v.cond);if(!isFinite(n)||n<1||n>100){say("สภาพภายนอกต้องเป็นตัวเลข 1-100 %");$("cond").focus();return}}
  const was=!!mEdit;setBusy(true);say("กำลังบันทึก...");
  try{
    const out=await doSave("motor",{...v,id:mEdit||""},was?mVer:null,ph.add,say);if(!out)return;
    if(out.reload){editM(out.reload.id);say("โหลดข้อมูลล่าสุดแล้ว");return}
    const r=out.rec;upsert("motor",r);fillLists();last=r;
    const note=out.noChange?`${r.mt} ไม่มีการเปลี่ยนแปลง`:was?`แก้ไข ${r.mt} แล้ว (เก็บประวัติ ${out.changes} รายการ)`:`บันทึกแล้ว ${r.mt}`;
    resetForm();say(note);$("reprint").style.display="inline-block";$("reprint").textContent="พิมพ์ Sticker "+r.mt+" ซ้ำ";
    showMtQr(r.mt);
    if(pr)printSticker(r);
    if(was)go("mdata");else $("date").focus();
  }catch(e){say("บันทึกไม่สำเร็จ: "+(e.message||e)+" (ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่)")}
  finally{setBusy(false)}
}
$("save").onclick=()=>saveM(false);$("saveP").onclick=()=>saveM(true);
$("reprint").onclick=()=>last&&printSticker(last);
$("cancel").onclick=()=>{resetForm();say("");go("mdata")};$("clear").onclick=()=>{resetForm();say("")};
function editM(id){
  const r=M.find(d=>d.id===id);if(!r)return;
  mEdit=id;mVer=r.version;
  ["date","hp","kw","pole","rpm","frame","mount","remark","store","status","usedAt",...INSK,"cond"].forEach(k=>$(k).value=r[k]||"");setPlate(r.plate||"");
  $("usedRow").style.display=r.status==="used"?"block":"none";
  if(BRANDS.includes(r.brand)||!r.brand){$("brand").value=r.brand||"";$("brandOther").style.display="none"}
  else{$("brand").value=OTHER;$("brandOther").style.display="block";$("brandOther").value=r.brand}
  ph.keep=String(r.photos||"").split(",").filter(Boolean);ph.add=[];ph.render();
  $("mfTitle").textContent="แก้ไขมอเตอร์ที่เคยลงข้อมูล";$("mtNo").textContent=r.mt;$("mtNote").textContent="ใช้เลขเดิม การแก้ไขจะถูกเก็บในประวัติ";
  showMtQr(r.mt);
  $("cancel").style.display="inline-block";$("mfBox").classList.add("editing");say("");go("mform");
}
function lookup(){
  const n=parseInt($("mtq").value.trim().toUpperCase().replace(/^MT-?/,"")),r=M.find(x=>num(x.mt)===n);
  if(!r){say("ไม่พบเลข MT นี้ในระบบ");return}editM(r.id);$("mtq").value="";
}
$("mtGo").onclick=lookup;$("mtq").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();lookup()}};

/* ---- ข้อมูลมอเตอร์ ---- */
function match(r,skipHp){
  const q=$("q").value.trim().toLowerCase(),h=$("fHp").value,b=$("fBrand").value,s=$("fStore").value,t=$("fStatus").value;
  return(skipHp||!h||hpKey(r.hp)===h)&&(!b||r.brand===b)&&(!s||r.store===s)&&(!t||r.status===t)&&
    (!q||[r.mt,r.date,r.hp,r.kw,r.pole,r.rpm,r.frame,r.mount,r.brand,r.store,r.remark,r.usedAt,r.user,ST[r.status]].join(" ").toLowerCase().includes(q));
}
function renderMotors(){
  const base=M.filter(r=>match(r,true)),m={};base.forEach(r=>{const k=hpKey(r.hp)||"-";m[k]=(m[k]||0)+1});
  const keys=Object.keys(m).sort((a,b)=>a==="-"?1:b==="-"?-1:a-b),cur=$("fHp").value;
  $("hpNote").textContent=`(รวม ${base.length} ตัว · กดที่ Hp เพื่อกรอง)`;
  $("hpChips").innerHTML=keys.length?keys.map(k=>`<button class="chip${cur===k?" on":""}" data-hp="${k==="-"?"":k}" ${k==="-"?"disabled":""}><b>${m[k]}</b><span>ตัว</span><small>${k==="-"?"ไม่ระบุ Hp":k+" Hp"}</small></button>`).join(""):'<span class="cnt">ยังไม่มีข้อมูล</span>';
  const list=M.filter(r=>match(r)).sort((a,b)=>num(b.mt)-num(a.mt));
  $("rows").innerHTML=list.length?list.map(r=>`<tr class="mrow${r.status==="scrap"?" dead":""}" data-id="${r.id}">
   <td class="keep" data-l="เลข MT"><b>${r.mt}</b></td><td data-l="วันที่ Overhaul">${fmtDate(r.date)}</td><td class="n" data-l="Hp">${esc(r.hp)}</td><td class="n" data-l="kW">${esc(r.kw)}</td><td class="n" data-l="Pole">${esc(r.pole)}</td><td class="n" data-l="RPM">${esc(r.rpm)}</td>
   <td data-l="Frame / Mounting" title="${esc(MOUNT_TXT[r.mount]||"")}">${esc([r.frame,r.mount].filter(Boolean).join(" · "))}</td><td data-l="Brand">${esc(r.brand)}</td>
   <td class="keep" data-l="สถานะ"><span class="st ${r.status}">${ST[r.status]||""}</span>${r.usedAt?`<div class="cnt">${esc(r.usedAt)}</div>`:""}</td>
   <td class="act"><button class="btn sm" data-m="${r.id}">รายละเอียด</button> <button class="btn gh sm" data-p="${r.id}" title="พิมพ์ Sticker" aria-label="พิมพ์ Sticker">🖨</button></td></tr>`).join("")
   :`<tr><td colspan="10" class="empty">${M.length?"ไม่พบรายการที่ตรงกับตัวกรอง":"ยังไม่มีข้อมูล ไปที่เมนู กรอกข้อมูล เพื่อเพิ่มรายการ"}</td></tr>`;
  $("count").textContent=`แสดง ${list.length} จาก ${M.length} รายการ`;
}
async function showPhotos(kind,id){
  const r=L(kind).find(d=>d.id===id);if(!r)return;const nm=kind==="pmj"?r.name:kind==="csz"?r.sEquip:kind==="motor"?r.mt:kind==="cb"?r.motor:(r.wo||"แผนงาน");
  $("dlgT").textContent="รูปภาพ "+nm;$("dlgB").innerHTML='<div class="gal" id="gal">กำลังโหลด...</div>';$("dlg").showModal();
  const ids=String(r.photos||"").split(",").filter(Boolean);let h="";
  for(const p of ids){try{if(!PC[p]||PC[p]==="…")PC[p]=await call("api_photo",p);h+=`<img src="${PC[p]}" alt="รูป ${esc(nm)}">`}catch(e){h+=`<div class="cnt">โหลดรูปไม่สำเร็จ</div>`}}
  $("gal").innerHTML=h||"ไม่มีรูป";
}
/* popup รายละเอียดมอเตอร์ (แท็บข้อมูล / ประวัติการแก้ไข) */
let MD=null;
const kv2=(k,v)=>`<div class="kv2"><span>${k}</span><b>${v||"-"}</b></div>`;
function openMD(id,tab){
  const r=M.find(x=>x.id===id);if(!r)return;MD=id;
  $("mdT").textContent=r.mt;
  $("mdS").innerHTML=`<span class="st ${r.status}">${ST[r.status]||""}</span>${r.usedAt?`<span class="mu">${esc(r.usedAt)}</span>`:""}<span class="mu">Overhaul ${fmtDate(r.date)}</span>`;
  if(!$("mdDlg").open)$("mdDlg").showModal();
  mdTab(tab||"info");
}
async function mdTab(t){
  const r=M.find(x=>x.id===MD);if(!r)return;
  $("mdTabInfo").classList.toggle("on",t==="info");$("mdTabHist").classList.toggle("on",t==="hist");
  const box=$("mdBody");
  if(t==="hist"){
    box.innerHTML='<p class="mu">กำลังโหลดประวัติ...</p>';
    try{const h=await call("api_history","motor",r.mt);if(MD!==r.id)return;
      box.innerHTML=h.map(x=>`<div class="hi"><b>${esc(x.act)}</b><small>${fmtTs(x.ts)}${x.u?" โดย "+esc(x.u):""}</small>${x.ch&&x.ch.length?"<ul>"+x.ch.map(c=>`<li>${esc(LBL[c.k]||c.k)}: ${esc(hv(c.k,c.a))} → ${esc(hv(c.k,c.b))}</li>`).join("")+"</ul>":""}</div>`).join("")||"ไม่มีประวัติ"}
    catch(e){box.textContent="โหลดประวัติไม่สำเร็จ: "+(e.message||e)}
    return;
  }
  const ins=(t,a)=>`<div class="insr"><span>${t}</span>${a.map(k=>`<div><small>${INS.find(x=>x[0]===k)[1]}</small><b>${esc(r[k])||"-"}</b></div>`).join("")}</div>`;
  const hasIns=INSK.some(k=>r[k]);
  box.innerHTML=`<div class="kvg">${kv2("Hp",esc(r.hp))}${kv2("kW",esc(r.kw))}${kv2("Pole",esc(r.pole))}${kv2("RPM",esc(r.rpm))}${kv2("Frame",esc(r.frame))}${kv2("Mounting",esc(MOUNT_TXT[r.mount]||r.mount))}${kv2("Brand",esc(r.brand))}${kv2("สถานที่จัดเก็บ",esc(r.store))}</div>
   <h4 class="mdh">QR Code (สแกนเพื่อเปิดฟอร์มแก้ไข)</h4><div class="qrbox">${qrImg(r.mt,140)}<div class="qrl"><b>${esc(r.mt)}</b><br>สแกน QR นี้ด้วยมือถือ จะเปิดข้อมูลมอเตอร์ตัวนี้ให้กรอก/แก้ไขทันที<br><span style="font-size:11.5px">${esc(mtUrl(r.mt))}</span></div></div>
   <h4 class="mdh">ตรวจสภาพ</h4><div class="kvg">${kv2("Name plate",PLATE_TXT[r.plate]?`<span class="pl ${r.plate}">${PLATE_TXT[r.plate]}</span>`:"")}${kv2("สภาพภายนอกของ Motor",r.cond?esc(r.cond)+" %":"")}</div>
   ${hasIns?`<h4 class="mdh">Insulation test</h4>${ins("ต่อกราวด์",["i_ug","i_vg","i_wg"])}${ins("ระหว่างเฟส",["i_uv","i_uw","i_vw"])}${ins("ขดลวด",["i_u12","i_v12","i_w12"])}`:'<p class="mu" style="margin:4px 0 0;font-size:13px">ยังไม่มีค่า Insulation test</p>'}
   <h4 class="mdh">Remark</h4><p style="margin:0;white-space:pre-wrap">${esc(r.remark)||"-"}</p>
   <p class="mu" style="margin:14px 0 0;font-size:12.5px">บันทึกโดย ${esc(r.user)||"-"} · อัปเดตล่าสุด ${fmtTs(r.updatedAt||r.createdAt||Date.now())}</p>
   <div class="gal" id="mdGal"></div>`;
  const ids=String(r.photos||"").split(",").filter(Boolean);
  if(ids.length){const g=$("mdGal");g.innerHTML='<div class="cnt">กำลังโหลดรูป...</div>';let h="";
    for(const p of ids){try{if(!PC[p]||PC[p]==="…")PC[p]=await call("api_photo",p);h+=`<img src="${PC[p]}" alt="รูป ${esc(r.mt)}">`}catch(e){h+='<div class="cnt">โหลดรูปไม่สำเร็จ</div>'}}
    if(MD===r.id)g.innerHTML=h}
}
$("mdDlg").addEventListener("close",()=>{MD=null});
$("mdX").onclick=()=>$("mdDlg").close();
$("mdDlg").addEventListener("click",e=>{if(e.target===$("mdDlg"))$("mdDlg").close()});
$("mdTabInfo").onclick=()=>mdTab("info");$("mdTabHist").onclick=()=>mdTab("hist");
$("mdEdit").onclick=()=>{const id=MD;$("mdDlg").close();if(id)editM(id)};
$("mdPrint").onclick=()=>{const r=M.find(x=>x.id===MD);if(r)printSticker(r)};
$("mdDel").onclick=()=>{const id=MD;$("mdDlg").close();if(id)delRec("motor",id)};
$("rows").onclick=e=>{const t=e.target.closest("button"),d=t&&t.dataset;
  if(t){if(d.m)openMD(d.m);else if(d.p)printSticker(M.find(x=>x.id===d.p));return}
  const tr=e.target.closest("tr[data-id]");if(tr)openMD(tr.dataset.id)};
$("hpChips").onclick=e=>{const c=e.target.closest(".chip");if(!c||c.disabled)return;const h=c.dataset.hp;$("fHp").value=$("fHp").value===h?"":h;renderMotors()};
["q","fHp","fBrand","fStore","fStatus"].forEach(i=>$(i).oninput=renderMotors);
$("reset").onclick=()=>{["q","fHp","fBrand","fStore","fStatus"].forEach(i=>$(i).value="");renderMotors()};
$("refreshBtn").onclick=()=>refresh().catch(e=>alert("โหลดข้อมูลไม่สำเร็จ: "+(e.message||e)));

/* ---- ส่งออก / นำเข้า ---- */
function download(name,text,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function csv(head,rows,name){const q=v=>`"${String(v??"").replace(/"/g,'""')}"`;download(name,"\ufeff"+[head,...rows].map(r=>r.map(q).join(",")).join("\r\n"),"text/csv;charset=utf-8")}
$("exCsv").onclick=()=>csv(["เลข MT","วันที่ Overhaul","Hp","kW","Pole","RPM","FRAME SIZE","Mounting Type","BRAND","สถานที่จัดเก็บ","สถานะ","ใช้งานที่","Remark","จำนวนรูป","User",...INS.map(x=>"Insulation "+x[1]),"Name plate","สภาพภายนอก (%)"],
  M.filter(r=>match(r)).sort((a,b)=>num(a.mt)-num(b.mt)).map(r=>[r.mt,fmtDate(r.date),r.hp,r.kw,r.pole,r.rpm,r.frame,r.mount,r.brand,r.store,ST[r.status],r.usedAt,r.remark,String(r.photos||"").split(",").filter(Boolean).length,r.user,...INSK.map(k=>r[k]||""),PLATE_TXT[r.plate]||"",r.cond||""]),`overhaul_motor_${today()}.csv`);
$("exJson").onclick=()=>download(`overhaul_backup_${today()}.json`,JSON.stringify(M,null,1),"application/json");
$("imJson").onclick=()=>$("file").click();
$("file").onchange=e=>{
  const f=e.target.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=async()=>{try{
    const arr=JSON.parse(rd.result);if(!Array.isArray(arr))throw new Error("รูปแบบไฟล์ไม่ถูกต้อง");
    if(!confirm(`นำเข้าข้อมูล ${arr.length} รายการจากไฟล์ ${f.name} เข้าสู่ระบบกลาง?\nรายการที่มีอยู่แล้ว (id ซ้ำ) จะถูกข้าม`))return;
    const res=await call("api_import",arr);await refresh();
    alert(`นำเข้าสำเร็จ ${res.added} รายการ ข้าม ${res.skipped} รายการ`+(res.renumbered?`\nเลข MT ซ้ำกับของเดิม ออกเลขใหม่ให้ ${res.renumbered} รายการ`:""));
  }catch(x){alert("นำเข้าไม่สำเร็จ: "+(x.message||x))}e.target.value=""};
  rd.readAsText(f);
};

/* ---- แผนงานประจำวัน ---- */
function resetP(){
  pEdit=null;pVer=null;pph.reset();["pwo","pdesc","ppeople","prem"].forEach(i=>$(i).value="");$("pdate").value=today();$("ptype").value="";$("ppick").value="";
  $("pfTitle").textContent="เพิ่มแผนงานประจำวัน";$("pcancel").style.display="none";$("pfBox").classList.remove("editing");
}
$("ppick").onchange=()=>{const v=$("ppick").value;if(!v)return;const cur=$("ppeople").value.split(",").map(x=>x.trim()).filter(Boolean);if(!cur.includes(v))cur.push(v);$("ppeople").value=cur.join(", ");$("ppick").value=""};
async function saveP(){
  if(busy)return;const v={date:$("pdate").value,type:$("ptype").value,wo:$("pwo").value.trim(),desc:$("pdesc").value.trim(),people:$("ppeople").value.trim(),remark:$("prem").value.trim(),photos:pph.keep.join(",")};
  if(!v.date){psay("กรุณาเลือกวันที่");return}if(!v.wo&&!v.desc){psay("กรุณากรอก Work Order หรือ Description work");return}
  const was=!!pEdit;setBusy(true);psay("กำลังบันทึก...");
  try{
    const out=await doSave("plan",{...v,id:pEdit||""},was?pVer:null,pph.add,psay);if(!out)return;
    if(out.reload){editP(out.reload.id);psay("โหลดข้อมูลล่าสุดแล้ว");return}
    const r=out.rec;upsert("plan",r);PM=r.date.slice(0,7);
    const note=out.noChange?"ไม่มีการเปลี่ยนแปลง":was?`แก้ไขแล้ว (เก็บประวัติ ${out.changes} รายการ)`:"บันทึกแผนงานแล้ว";
    resetP();psay(note);if(was)go("pdata");else $("pwo").focus();
  }catch(e){psay("บันทึกไม่สำเร็จ: "+(e.message||e))}finally{setBusy(false)}
}
function editP(id){
  const r=P.find(d=>d.id===id);if(!r)return;pEdit=id;pVer=r.version;
  $("pdate").value=r.date;$("ptype").value=r.type||"";$("pwo").value=r.wo;$("pdesc").value=r.desc;$("ppeople").value=r.people;$("prem").value=r.remark;pph.keep=String(r.photos||"").split(",").filter(Boolean);pph.add=[];pph.render();
  $("pfTitle").textContent="แก้ไขแผนงาน";$("pcancel").style.display="inline-block";$("pfBox").classList.add("editing");psay("");go("pform");
}
$("psave").onclick=saveP;$("pclear").onclick=()=>{resetP();psay("")};$("pcancel").onclick=()=>{resetP();psay("");go("pdata")};
const byDate=(a,b)=>a.date.localeCompare(b.date)||a.createdAt-b.createdAt;
function renderPlans(){
  const q=$("pq").value.trim().toLowerCase(),t=today(),[y,m]=PM.split("-").map(Number);
  const row=r=>`<tr class="${r.date===t?"td":""}"><td class="dt" data-l="วันที่">${dayLbl(r.date)}</td><td data-l="ประเภทงาน">${r.type?`<span class="ptag ${esc(r.type)}">${esc(r.type)}</span>`:"-"}</td><td data-l="Work Order"><b>${esc(r.wo)}</b></td><td class="rm" data-l="Description work">${esc(r.desc)}</td><td class="rm" data-l="ผู้ปฏิบัติงาน">${esc(r.people)}</td><td class="rm" data-l="Remark">${esc(r.remark)}</td><td data-l="User">${esc(r.user)}</td><td class="act"><button class="btn gh sm" data-e="${r.id}">แก้ไข</button>${npc(r)?` <button class="btn gh sm" data-i="${r.id}">รูป (${npc(r)})</button>`:""} <button class="btn gh sm" data-h="${r.id}">ประวัติ</button> <button class="btn dg sm" data-d="${r.id}">ลบ</button></td></tr>`;
  let html="",n=0;
  if(q){const l=P.filter(r=>[r.date,r.type,r.wo,r.desc,r.people,r.remark,r.user].join(" ").toLowerCase().includes(q)).sort(byDate);n=l.length;html=l.map(row).join("")||'<tr><td colspan="8" class="empty">ไม่พบรายการ</td></tr>';$("pmL").textContent="ผลการค้นหา"}
  else{
    $("pmL").textContent=`${MN[m-1]} ${y}`;
    for(let d=1;d<=new Date(y,m,0).getDate();d++){
      const ds=`${PM}-${pad(d)}`,l=P.filter(r=>r.date===ds).sort(byDate),wd=new Date(y,m-1,d).getDay();n+=l.length;
      html+=l.length?l.map(row).join(""):`<tr class="nd ${ds===t?"td":""} ${wd===0||wd===6?"we":""}"><td class="dt" data-l="วันที่">${dayLbl(ds)}</td><td colspan="7">ไม่มีแผนงาน</td></tr>`;
    }}
  $("prows").innerHTML=html;$("pcount").textContent=`รวม ${n} งาน`;
}
$("prows").onclick=e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;if(d.e)editP(d.e);else if(d.i)showPhotos("plan",d.i);else if(d.h)showHist("plan",d.h);else if(d.d)delRec("plan",d.d)};
$("pPrev").onclick=()=>{$("pq").value="";PM=addM(PM,-1);renderPlans()};$("pNext").onclick=()=>{$("pq").value="";PM=addM(PM,1);renderPlans()};
$("pToday").onclick=()=>{$("pq").value="";PM=today().slice(0,7);renderPlans()};$("pq").oninput=renderPlans;
$("pCsv").onclick=()=>{const q=$("pq").value.trim()?null:PM;csv(["วันที่","ประเภทงาน","Work Order","Description work","ผู้ปฏิบัติงาน","Remark","User"],P.filter(r=>!q||r.date.slice(0,7)===q).sort(byDate).map(r=>[fmtDate(r.date),r.type||"",r.wo,r.desc,r.people,r.remark,r.user]),`plan_${q||"search"}.csv`)};

/* ---- Inspection Carbon Brush ---- */
function fillCb(){
  const zo=f=>`<option value="">${f}</option>`+CB_ZONES.map(z=>`<optgroup label="Zone ${z.n}">`+z.motors.map(m=>`<option>${esc(m)}</option>`).join("")+"</optgroup>").join("");
  const km=$("cmotor").value;$("cmotor").innerHTML=zo("-- เลือก DC Motor --");$("cmotor").value=km;
  const k=$("cfm").value;$("cfm").innerHTML=zo("ทุก DC Motor");$("cfm").value=k;
}
function fillInsp(keep){
  const el=$("cinsp");if(!el)return;const cur=keep!==undefined?keep:el.value,names=PEOPLE.map(p=>p.name);
  let h='<option value="">-- เลือกผู้ตรวจเช็ค --</option>'+PEOPLE.map(p=>`<option value="${esc(p.name)}">${esc(p.name)} (${esc(p.id)})</option>`).join("");
  if(cur&&!names.includes(cur))h+=`<option value="${esc(cur)}">${esc(cur)}</option>`;
  el.innerHTML=h;el.value=cur||(!cEdit&&ME&&names.includes(ME.name)?ME.name:"");
}
function resetC(keepDate){
  cEdit=null;cVer=null;cph.reset();$("cpct").value="";$("crem").value="";if(!keepDate)$("cdate").value=today();$("cmotor").value="";fillInsp(keepDate?$("cinsp").value:"");
  $("cfTitle").textContent="บันทึก Inspection Carbon Brush";$("ccancel").style.display="none";$("cfBox").classList.remove("editing");cqUi();
}
/* คิวรายการที่รอบันทึก (กรอกหลายตัวในครั้งเดียว) */
let CQ=[];
const cbVals=()=>({date:$("cdate").value,motor:$("cmotor").value,pct:$("cpct").value.trim(),inspector:$("cinsp").value,remark:$("crem").value.trim()});
function cbErr(v){
  if(!v.date)return"กรุณาเลือกวันที่";if(!v.motor)return"กรุณาเลือก DC Motor";if(!v.inspector)return"กรุณาเลือกผู้ตรวจเช็ค";
  const n=Number(v.pct);if(v.pct===""||!isFinite(n)||n<0||n>100)return"ความยาวที่เหลือต้องเป็นตัวเลข 0-100 %";return"";
}
const cbFormUsed=()=>!!($("cpct").value.trim()||$("crem").value.trim()||cph.add.length||($("cmotor").value&&!CQ.length));
function cqUi(){
  const ed=!!cEdit,n=CQ.length;
  $("cadd").style.display=ed?"none":"inline-block";$("cqBox").style.display=!ed&&n?"block":"none";
  $("csave").textContent=ed?"บันทึกการแก้ไข":n?`บันทึกทั้งหมด (${n+(cbFormUsed()?1:0)} รายการ)`:"บันทึก";
  $("cqN").textContent=n;
  $("cqRows").innerHTML=CQ.map((q,i)=>`<tr><td data-l="วันที่">${fmtDate(q.date)}</td><td class="keep" data-l="DC Motor"><b>${esc(q.motor)}</b></td><td class="n" data-l="ความยาวที่เหลือ">${esc(q.pct)} %</td><td data-l="ผู้ตรวจเช็ค">${esc(q.inspector)}</td><td data-l="Remark">${esc(q.remark)||"-"}</td><td data-l="รูป">${q.add.length?q.add.length+" รูป":"-"}</td><td class="act"><button class="btn gh sm" type="button" data-qe="${i}">แก้ไข</button> <button class="btn gh sm" type="button" data-qd="${i}">ลบ</button></td></tr>`).join("");
}
function addC(){
  if(busy||cEdit)return;const v=cbVals(),e=cbErr(v);if(e){csay(e);return}
  if(CQ.some(q=>q.date===v.date&&q.motor===v.motor)){csay(`มี ${v.motor} วันที่ ${fmtDate(v.date)} อยู่ในรายการรอบันทึกแล้ว`);return}
  CQ.push({...v,add:cph.add.slice()});
  const i=CB_MOTORS.indexOf(v.motor),used=m=>CQ.some(q=>q.date===v.date&&q.motor===m);
  let nx="";for(let k=1;k<=CB_MOTORS.length;k++){const m=CB_MOTORS[(i+k)%CB_MOTORS.length];if(!used(m)){nx=m;break}}
  cph.reset();$("cpct").value="";$("crem").value="";$("cmotor").value=nx;cqUi();
  csay(`เพิ่ม ${v.motor} แล้ว (รอบันทึก ${CQ.length} รายการ)`);$("cpct").focus();
}
async function saveC(){
  if(busy)return;
  if(cEdit){return saveEditC()}
  const items=CQ.map(q=>({rec:{date:q.date,motor:q.motor,pct:q.pct,inspector:q.inspector,remark:q.remark},photos:q.add}));
  if(cbFormUsed()){const v=cbVals(),e=cbErr(v);if(e){csay(e);return}
    if(CQ.some(q=>q.date===v.date&&q.motor===v.motor)){csay(`มี ${v.motor} วันที่ ${fmtDate(v.date)} อยู่ในรายการรอบันทึกแล้ว`);return}
    items.push({rec:v,photos:cph.add.slice()})}
  if(!items.length){csay("กรุณากรอกข้อมูลก่อนบันทึก");return}
  const dup=items.filter(it=>CB.some(r=>r.date===it.rec.date&&r.motor===it.rec.motor));
  if(dup.length&&!confirm(`มีข้อมูลที่เคยบันทึกไว้แล้ว ${dup.length} รายการ (มอเตอร์และวันที่เดียวกัน) เช่น ${dup[0].rec.motor} วันที่ ${fmtDate(dup[0].rec.date)}\n\nต้องการบันทึกเพิ่มซ้ำหรือไม่?`)){csay("ยังไม่ได้บันทึก");return}
  setBusy(true);csay(`กำลังบันทึก ${items.length} รายการ...`);
  try{
    const out=await call("api_save_many","cb",items);
    out.recs.forEach(r=>upsert("cb",r));CQ=[];
    resetC(true);csay(items.length>1?`บันทึกแล้ว ${items.length} รายการ`:`บันทึกแล้ว: ${out.recs[0].motor} เหลือ ${out.recs[0].pct}%`);$("cmotor").focus();
  }catch(e){csay("บันทึกไม่สำเร็จ: "+(e.message||e)+(items.length>1?" (รายการยังอยู่ กดบันทึกใหม่ได้)":""))}finally{setBusy(false)}
}
async function saveEditC(){
  const v={...cbVals(),photos:cph.keep.join(",")},e=cbErr(v);if(e){csay(e);return}
  setBusy(true);csay("กำลังบันทึก...");
  try{
    const out=await doSave("cb",{...v,id:cEdit},cVer,cph.add,csay);if(!out)return;
    if(out.reload){editC(out.reload.id);csay("โหลดข้อมูลล่าสุดแล้ว");return}
    const r=out.rec;upsert("cb",r);
    const note=out.noChange?"ไม่มีการเปลี่ยนแปลง":`แก้ไขแล้ว (เก็บประวัติ ${out.changes} รายการ)`;
    resetC();csay(note);go("cdata");
  }catch(e){csay("บันทึกไม่สำเร็จ: "+(e.message||e))}finally{setBusy(false)}
}
function editC(id){
  const r=CB.find(d=>d.id===id);if(!r)return;cEdit=id;cVer=r.version;
  $("cdate").value=r.date;$("cmotor").value=r.motor;$("cpct").value=r.pct;fillInsp(r.inspector||"");$("crem").value=r.remark||"";
  cph.keep=String(r.photos||"").split(",").filter(Boolean);cph.add=[];cph.render();
  $("cfTitle").textContent="แก้ไขข้อมูล Inspection";$("ccancel").style.display="inline-block";$("cfBox").classList.add("editing");cqUi();csay("");go("cform");
}
$("csave").onclick=saveC;$("cadd").onclick=addC;
$("cclear").onclick=()=>{if(!cEdit&&CQ.length&&!confirm("ล้างฟอร์มและรายการที่รอบันทึกทั้งหมดหรือไม่?"))return;CQ=[];resetC();csay("")};
$("ccancel").onclick=()=>{resetC();csay("");go("cdata")};
$("cpct").onkeydown=e=>{if(e.key==="Enter"&&!cEdit){e.preventDefault();addC()}};
["cmotor","cpct","crem"].forEach(k=>{$(k).addEventListener("input",()=>{if(!cEdit)cqUi()})});
$("cqRows").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.qd!=null){CQ.splice(+b.dataset.qd,1);cqUi();return}
  if(b.dataset.qe!=null){if(cbFormUsed()&&!confirm("ข้อมูลที่กรอกค้างอยู่ในฟอร์มจะถูกแทนที่ ต้องการแก้ไขรายการนี้หรือไม่?"))return;
    const q=CQ.splice(+b.dataset.qe,1)[0];$("cdate").value=q.date;$("cmotor").value=q.motor;$("cpct").value=q.pct;fillInsp(q.inspector);$("crem").value=q.remark;cph.keep=[];cph.add=q.add.slice();cph.render();cqUi();csay("")}};
$("cqClear").onclick=()=>{if(CQ.length&&confirm("ลบรายการที่รอบันทึกทั้งหมดหรือไม่?")){CQ=[];cqUi();csay("")}};
window.addEventListener("beforeunload",e=>{if(CQ.length){e.preventDefault();e.returnValue=""}});
const cbCol=m=>{const i=CB_MOTORS.indexOf(m);return `hsl(${Math.round((i<0?0:i)*360/CB_MOTORS.length)} 70% 55%)`};
const cbSort=(a,b)=>a.date.localeCompare(b.date)||a.createdAt-b.createdAt;
const shortD=ds=>{const[y,m,d]=ds.split("-");return `${d}/${m}/${y.slice(2)}`};
function cbChart(f,w){
  const ms=f?[f]:[...new Set(CB.map(r=>r.motor))].sort((a,b)=>CB_MOTORS.indexOf(a)-CB_MOTORS.indexOf(b));
  const sets=ms.map(m=>({m,pts:CB.filter(r=>r.motor===m).sort(cbSort).map(r=>({t:Date.parse(r.date+"T00:00:00"),d:r.date,v:Number(r.pct),i:r.inspector||""}))})).filter(s=>s.pts.length);
  if(!sets.length)return '<div class="empty">ยังไม่มีข้อมูล Inspection'+(f?" ของ "+esc(f):"")+'</div>';
  const all=sets.flatMap(s=>s.pts);let t0=Math.min(...all.map(p=>p.t)),t1=Math.max(...all.map(p=>p.t));if(t0===t1){t0-=864e5;t1+=864e5}
  const W=Math.max(300,Math.round(w||$("cchart").clientWidth||760)),H=W<500?250:300,L=46,R=18,T=18,B=36,X=t=>L+(W-L-R)*(t-t0)/(t1-t0),Y=v=>T+(H-T-B)*(1-v/100);
  let g="";for(let v=0;v<=100;v+=25)g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--ln)"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end" style="fill:var(--mu);font-size:12px">${v}%</text>`;
  const nt=Math.min(W<500?4:6,Math.max(2,Math.round((t1-t0)/864e5)+1));
  for(let i=0;i<nt;i++){const t=t0+(t1-t0)*i/(nt-1),d=new Date(t),ds=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    g+=`<text x="${X(t)}" y="${H-12}" text-anchor="${i===0?"start":i===nt-1?"end":"middle"}" style="fill:var(--mu);font-size:12px">${shortD(ds)}</text>`}
  sets.forEach(s=>{const c=f?"var(--acc)":cbCol(s.m);
    g+=`<polyline fill="none" stroke-width="2" stroke-linejoin="round" style="stroke:${c}" points="${s.pts.map(p=>X(p.t)+","+Y(p.v)).join(" ")}"/>`;
    s.pts.forEach(p=>{g+=`<circle cx="${X(p.t)}" cy="${Y(p.v)}" r="4" style="fill:${c}"><title>${esc(s.m)} · ${fmtDate(p.d)} · ${p.v}%${p.i?" · "+esc(p.i):""}</title></circle>`;
      if(f&&s.pts.length<=20)g+=`<text x="${X(p.t)}" y="${Y(p.v)-9}" text-anchor="middle" style="fill:var(--ink);font-size:12px">${p.v}</text>`})});
  const leg=f?"":`<div class="leg">${sets.map(s=>`<span><i style="background:${cbCol(s.m)}"></i>${esc(s.m)}</span>`).join("")}</div>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="ความยาว Carbon brush ที่เหลือ (%) ตามวันที่บันทึก">${g}</svg>${leg}`;
}
function renderCB(){
  const f=$("cfm").value,list=CB.filter(r=>!f||r.motor===f).sort((a,b)=>cbSort(b,a));
  const all=!f;
  if(all){cbBars($("cchart"),"");$("cchSum").innerHTML=""}
  else{$("cchart").onclick=null;$("cchart").onkeydown=null;$("cchart").innerHTML=cbChart(f);
    const pts=CB.filter(r=>r.motor===f).sort(cbSort),l=pts[pts.length-1],v=pts.map(r=>+r.pct).filter(isFinite);
    $("cchSum").innerHTML=l?`<span>ล่าสุด <b>${esc(l.pct)}%</b> (${fmtDate(l.date)}${l.inspector?" · "+esc(l.inspector):""})</span><span>ตรวจแล้ว <b>${pts.length}</b> ครั้ง</span><span>ต่ำสุด <b>${Math.min(...v)}%</b></span><span>สูงสุด <b>${Math.max(...v)}%</b></span>`:"ยังไม่มีข้อมูลของตัวนี้"}
  $("cchTitle").textContent=all?"ความยาว Carbon brush ที่เหลือ · สถานะล่าสุดของทุก DC Motor":`แนวโน้มความยาว Carbon brush · ${f}`;
  $("crows").innerHTML=list.length?list.map(r=>`<tr><td data-l="วันที่">${fmtDate(r.date)}</td><td class="keep" data-l="DC Motor"><b>${esc(r.motor)}</b></td><td class="n" data-l="ความยาวที่เหลือ"><b>${esc(r.pct)}%</b></td><td data-l="ผู้ตรวจเช็ค">${esc(r.inspector||"-")}</td><td class="rm" data-l="Remark">${esc(r.remark)}</td><td data-l="User">${esc(r.user)}</td>
    <td class="act"><button class="btn gh sm" data-e="${r.id}">แก้ไข</button>${npc(r)?` <button class="btn gh sm" data-i="${r.id}">รูป (${npc(r)})</button>`:""} <button class="btn gh sm" data-h="${r.id}">ประวัติ</button> <button class="btn dg sm" data-d="${r.id}">ลบ</button></td></tr>`).join("")
    :`<tr><td colspan="7" class="empty">${CB.length?"ไม่พบรายการ":"ยังไม่มีข้อมูล ไปที่เมนู กรอกข้อมูล เพื่อเพิ่มรายการ"}</td></tr>`;
  $("ccount").textContent=`แสดง ${list.length} จาก ${CB.length} รายการ`;
}
$("cfm").onchange=renderCB;
let rzT=null;window.addEventListener("resize",()=>{if(PAGE==="cdata"||PAGE==="home"){clearTimeout(rzT);rzT=setTimeout(render,150)}});
$("crows").onclick=e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
  if(d.e)editC(d.e);else if(d.i)showPhotos("cb",d.i);else if(d.h)showHist("cb",d.h);else if(d.d)delRec("cb",d.d)};
$("cCsv").onclick=()=>csv(["วันที่","DC Motor","ความยาวที่เหลือ (%)","ผู้ตรวจเช็ค","Remark","จำนวนรูป","User"],CB.filter(r=>!$("cfm").value||r.motor===$("cfm").value).sort(cbSort).map(r=>[fmtDate(r.date),r.motor,r.pct,r.inspector||"",r.remark,npc(r),r.user]),`carbon_brush_${today()}.csv`);


/* ================= DCU (24 ตัว) ================= */
let dEdit=null,dVer=null,DCM=null;
const dsay=t=>putMsg("dmsg",t);
const dph=Picker("dphBox","dphIn",t=>dsay(t));
const dcuSort=(a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.createdAt||0)-(b.createdAt||0);
const dcuRecs=n=>DCU.filter(r=>+r.no===n).sort(dcuSort);
const dcTag=st=>DCU_ST[st]?`<span class="dcs s-${st}">${DCU_ST[st]}</span>`:"";
function durDays(a,b){if(!a||!b)return null;const x=Date.parse(a+"T00:00:00"),y=Date.parse(b+"T00:00:00");if(!isFinite(x)||!isFinite(y)||y<x)return null;return Math.round((y-x)/864e5)}
function durTxt(d){if(d==null)return"";const y=Math.floor(d/365),m=Math.floor(d%365/30),dd=d%365%30,p=[];if(y)p.push(y+" ปี");if(m)p.push(m+" เดือน");if(dd||!p.length)p.push(dd+" วัน");return p.join(" ")+(d>=30?` (${d} วัน)`:"")}
/* ระยะเวลาใช้งานของรายการหนึ่ง: ติดตั้ง → ถอด (ถ้ายังไม่ถอดและสถานะกำลังใช้งาน นับถึงวันนี้) */
const recDays=r=>r.instDate?durDays(r.instDate,r.faultDate||(r.status==="using"?today():"")):null;
function dcuInfo(n){
  const rs=dcuRecs(n),last=rs[rs.length-1];if(!last)return{n,rs,last:null};
  const rev=rs.slice().reverse(),locR=rev.find(r=>r.loc),base=rev.find(r=>r.instDate);
  let days=null,live=false;
  if(base){days=recDays(base);live=!base.faultDate&&base.status==="using"&&last.status==="using"}
  if(last.status==="using"&&base&&!base.faultDate&&base.status!=="using"){days=durDays(base.instDate,today());live=true}
  return{n,rs,last,loc:locR?locR.loc:"",inst:base?base.instDate:"",days,live};
}
function fillDcu(){
  const el=$("dcOp");if(!el)return;const cur=el.value,names=PEOPLE.map(p=>p.name);
  let h='<option value="">-- เลือกผู้ดำเนินการ --</option>'+PEOPLE.map(p=>`<option value="${esc(p.name)}">${esc(p.name)} (${esc(p.id)})</option>`).join("");
  if(cur&&!names.includes(cur))h+=`<option value="${esc(cur)}">${esc(cur)}</option>`;
  el.innerHTML=h;el.value=cur||(!dEdit&&ME&&names.includes(ME.name)?ME.name:"");
  $("dcLocs").innerHTML=[...new Set(DCU.map(r=>r.loc).filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">`).join("");
  const kn=$("dfNo").value,ks=$("dfSt").value;
  $("dfNo").innerHTML='<option value="">ทุก DCU</option>'+Array.from({length:DCU_N},(_,i)=>`<option value="${i+1}">DCU No.${i+1}</option>`).join("");$("dfNo").value=kn;
  $("dfSt").innerHTML='<option value="">ทุกสถานะ</option>'+Object.entries(DCU_ST).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");$("dfSt").value=ks;
}
$("dcSt").innerHTML='<option value="">-- เลือกสถานะ --</option>'+Object.entries(DCU_ST).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
const DCF=[["date","dcDate"],["no","dcNo"],["status","dcSt"],["loc","dcLoc"],["instDate","dcInst"],["faultDate","dcFault"],["fault","dcFaultTxt"],["repairDate","dcRepair"],["repairNote","dcRepNote"],["operator","dcOp"],["remark","dcRem"]];
const dcVals=()=>Object.fromEntries(DCF.map(([k,i])=>[k,$(i).value.trim()]));
function dcErr(v){
  if(!v.date)return"กรุณาเลือกวันที่";const n=Number(v.no);if(v.no===""||!Number.isInteger(n)||n<1||n>DCU_N)return"เลข DCU ต้องเป็นจำนวนเต็ม 1-"+DCU_N;
  if(!v.status)return"กรุณาเลือกสถานะ";if(!v.operator)return"กรุณาเลือกผู้ดำเนินการ";
  if(v.instDate&&v.faultDate&&v.faultDate<v.instDate)return"วันที่ถอดต้องไม่ก่อนวันที่ติดตั้ง";return"";
}
function dcDurUpd(){
  const v=dcVals(),d=recDays(v);
  $("dcDur").textContent=d!=null?durTxt(d)+(!v.faultDate&&v.status==="using"?" (ถึงวันนี้)":""):v.instDate?"ยังนับไม่ได้ (ใส่วันที่ถอด หรือเลือกสถานะ กำลังใช้งาน)":"- (ใส่วันที่ติดตั้ง)";
}
function dcHint(){
  const n=+$("dcNo").value,el=$("dcHint");if(!Number.isInteger(n)||n<1||n>DCU_N){el.textContent="";return}
  const i=dcuInfo(n);el.innerHTML=i.last?`DCU No.${n} ล่าสุด: ${dcTag(i.last.status)} ${i.loc?" · จุดที่ใช้งาน "+esc(i.loc):""} · บันทึกเมื่อ ${fmtDate(i.last.date)}`:`DCU No.${n} ยังไม่เคยมีการบันทึก`;
}
function resetD(keepDate){
  dEdit=null;dVer=null;dph.reset();const d=keepDate?$("dcDate").value:today();
  DCF.forEach(([k,i])=>{$(i).value=""});$("dcDate").value=d;fillDcu();
  $("dfTitle").textContent="บันทึกข้อมูล DCU";$("dcancel").style.display="none";dcDurUpd();dcHint();
}
function editD(id){
  const r=DCU.find(d=>d.id===id);if(!r)return;dEdit=id;dVer=r.version;
  DCF.forEach(([k,i])=>{if(i!=="dcOp")$(i).value=r[k]||""});fillDcu();$("dcOp").value=r.operator||"";
  dph.keep=String(r.photos||"").split(",").filter(Boolean);dph.add=[];dph.render();
  $("dfTitle").textContent="แก้ไขข้อมูล DCU";$("dcancel").style.display="inline-block";dcDurUpd();dcHint();dsay("");go("dform");
}
async function saveD(){
  if(busy)return;const v=dcVals(),e=dcErr(v);if(e){dsay(e);return}
  const was=!!dEdit;setBusy(true);dsay("กำลังบันทึก...");
  try{
    const out=await doSave("dcu",{...v,id:dEdit},dVer,dph.add,dsay);if(!out)return;
    if(out.reload){editD(out.reload.id);dsay("โหลดข้อมูลล่าสุดแล้ว");return}
    const r=out.rec;upsert("dcu",r);fillDcu();
    if(was){resetD();dsay(out.noChange?"ไม่มีการเปลี่ยนแปลง":`แก้ไขแล้ว (เก็บประวัติ ${out.changes} รายการ)`);go("ddata")}
    else{resetD(true);dsay(`บันทึกแล้ว: DCU No.${r.no} · ${DCU_ST[r.status]}`)}
  }catch(x){dsay("บันทึกไม่สำเร็จ: "+(x.message||x))}finally{setBusy(false)}
}
$("dsave").onclick=saveD;
$("dclear").onclick=()=>{resetD();dsay("")};
$("dcancel").onclick=()=>{resetD();dsay("");go("ddata")};
$("dcNo").addEventListener("input",()=>{
  dcHint();if(dEdit)return;const n=+$("dcNo").value;if(!Number.isInteger(n)||n<1||n>DCU_N)return;
  const i=dcuInfo(n);if(i.last&&i.last.status==="using"){if(!$("dcLoc").value&&i.loc)$("dcLoc").value=i.loc;if(!$("dcInst").value&&i.inst)$("dcInst").value=i.inst;dcDurUpd()}
});
$("dcBox").addEventListener("input",dcDurUpd);$("dcBox").addEventListener("change",dcDurUpd);

/* หน้าประวัติ DCU */
function renderDcu(){
  const fn=+$("dfNo").value||0,fs=$("dfSt").value;
  const list=DCU.filter(r=>(!fn||+r.no===fn)&&(!fs||r.status===fs)).sort((a,b)=>+a.no-+b.no||dcuSort(b,a));
  const sum=$("dSum");
  if(fn){const i=dcuInfo(fn);sum.innerHTML=i.last?`<div class="dsum"><div><small>DCU No.${fn} ตอนนี้</small>${dcTag(i.last.status)}</div><div><small>จุดที่ใช้งาน</small><b>${esc(i.loc)||"-"}</b></div><div><small>${i.live?"ใช้งานมาแล้ว":"ระยะเวลาใช้งานครั้งล่าสุด"}</small><b>${i.days!=null?durTxt(i.days):"-"}</b></div><div><small>จำนวนบันทึก</small><b>${i.rs.length} ครั้ง</b></div></div>`:`<p class="mu">DCU No.${fn} ยังไม่มีข้อมูล</p>`}else sum.innerHTML="";
  $("drows").innerHTML=list.length?list.map(r=>{const d=recDays(r);return `<tr class="mrow" data-id="${r.id}"><td data-l="วันที่">${fmtDate(r.date)}</td><td class="keep" data-l="DCU"><b>DCU No.${esc(r.no)}</b></td><td data-l="สถานะ">${dcTag(r.status)}</td><td data-l="จุดที่ใช้งาน">${esc(r.loc)}</td><td data-l="ระยะเวลาใช้งาน">${d!=null?durTxt(d):""}</td><td data-l="ผู้ดำเนินการ">${esc(r.operator)}</td><td class="act"><button class="btn sm" data-m="${r.id}">รายละเอียด</button></td></tr>`}).join("")
    :`<tr><td colspan="7" class="empty">${DCU.length?"ไม่พบรายการที่ตรงกับตัวกรอง":"ยังไม่มีข้อมูล ไปที่เมนู DCU › กรอกข้อมูล เพื่อเพิ่มรายการ"}</td></tr>`;
  $("dcount").textContent=`แสดง ${list.length} จาก ${DCU.length} รายการ`;
}
$("dfNo").onchange=$("dfSt").onchange=renderDcu;
$("dfClear").onclick=()=>{$("dfNo").value="";$("dfSt").value="";renderDcu()};
$("dCsv").onclick=()=>{const fn=+$("dfNo").value||0,fs=$("dfSt").value;
  csv(["วันที่","DCU No.","สถานะ","จุดที่ใช้งาน","วันที่ติดตั้ง","วันที่ถอด","อาการเสีย","วันที่ส่งซ่อม","รายละเอียดการส่งซ่อม","ระยะเวลาใช้งาน (วัน)","ผู้ดำเนินการ","Remark","จำนวนรูป","User"],
   DCU.filter(r=>(!fn||+r.no===fn)&&(!fs||r.status===fs)).sort((a,b)=>+a.no-+b.no||dcuSort(a,b)).map(r=>[fmtDate(r.date),r.no,DCU_ST[r.status]||r.status,r.loc,fmtDate(r.instDate),fmtDate(r.faultDate),r.fault,fmtDate(r.repairDate),r.repairNote,recDays(r)??"",r.operator,r.remark,npc(r),r.user]),`dcu_${today()}.csv`)};
$("drows").onclick=e=>{const t=e.target.closest("button"),tr=e.target.closest("tr[data-id]");const id=t&&t.dataset.m||(!t&&tr&&tr.dataset.id);if(id)dcRec(id)};

/* popup: รายละเอียดของรายการ (แท็บข้อมูล/ประวัติแก้ไข) และภาพรวมของ DCU แต่ละตัวจากหน้า Home */
const dkv=(k,v)=>`<div class="kv2"><span>${k}</span><b>${v||"-"}</b></div>`;
function dcShow(){if(!$("dcDlg").open)$("dcDlg").showModal()}
function dcRec(id,tab){
  const r=DCU.find(x=>x.id===id);if(!r)return;DCM={t:"rec",id};
  $("dcT").textContent="DCU No."+r.no;$("dcS").innerHTML=`${dcTag(r.status)}<span class="mu">บันทึกเมื่อ ${fmtDate(r.date)}</span>`;
  $("dcTabs").style.display="flex";
  $("dcFoot").innerHTML='<button class="btn" data-a="edit" type="button">แก้ไข</button><button class="btn dg" data-a="del" type="button">ลบ</button>';
  dcShow();dcTab(tab||"info");
}
async function dcTab(t){
  if(!DCM||DCM.t!=="rec")return;const r=DCU.find(x=>x.id===DCM.id);if(!r)return;
  $("dcTabInfo").classList.toggle("on",t==="info");$("dcTabHist").classList.toggle("on",t==="hist");const box=$("dcBody");
  if(t==="hist"){
    box.innerHTML='<p class="mu">กำลังโหลดประวัติ...</p>';
    try{const h=await call("api_history","dcu",r.id);if(!DCM||DCM.id!==r.id)return;
      box.innerHTML=h.map(x=>`<div class="hi"><b>${esc(x.act)}</b><small>${fmtTs(x.ts)}${x.u?" โดย "+esc(x.u):""}</small>${x.ch&&x.ch.length?"<ul>"+x.ch.map(c=>`<li>${esc(LBL[c.k]||c.k)}: ${esc(hv(c.k,c.a))} → ${esc(hv(c.k,c.b))}</li>`).join("")+"</ul>":""}</div>`).join("")||"ไม่มีประวัติ"}
    catch(e){box.textContent="โหลดประวัติไม่สำเร็จ: "+(e.message||e)}
    return;
  }
  const d=recDays(r);
  box.innerHTML=`<div class="kvg">${dkv("วันที่บันทึก",fmtDate(r.date))}${dkv("สถานะ",DCU_ST[r.status])}${dkv("จุดที่ใช้งาน",esc(r.loc))}${dkv("ระยะเวลาที่ใช้งาน",d!=null?durTxt(d)+(!r.faultDate&&r.status==="using"?" (ถึงวันนี้)":""):"")}${dkv("ผู้ดำเนินการ",esc(r.operator))}</div>
   <h4 class="mdh">การติดตั้ง</h4><div class="kvg">${dkv("วันที่ติดตั้ง",fmtDate(r.instDate))}</div>
   <h4 class="mdh">ตอนถอด</h4><div class="kvg">${dkv("วันที่ถอด",fmtDate(r.faultDate))}</div><p style="margin:10px 0 0;white-space:pre-wrap"><span class="mu" style="font-size:12.5px">อาการเสีย</span><br>${esc(r.fault)||"-"}</p>
   <h4 class="mdh">การส่งซ่อม</h4><div class="kvg">${dkv("วันที่ส่งซ่อม",fmtDate(r.repairDate))}${dkv("รายละเอียด",esc(r.repairNote))}</div>
   <h4 class="mdh">Remark</h4><p style="margin:0;white-space:pre-wrap">${esc(r.remark)||"-"}</p>
   <p class="mu" style="margin:14px 0 0;font-size:12.5px">บันทึกโดย ${esc(r.user)||"-"} · อัปเดตล่าสุด ${fmtTs(r.updatedAt||r.createdAt||Date.now())}</p><div class="gal" id="dcGal"></div>`;
  const ids=String(r.photos||"").split(",").filter(Boolean);
  if(ids.length){const g=$("dcGal");g.innerHTML='<div class="cnt">กำลังโหลดรูป...</div>';let h="";
    for(const p of ids){try{if(!PC[p]||PC[p]==="…")PC[p]=await call("api_photo",p);h+=`<img src="${PC[p]}" alt="รูป DCU No.${esc(r.no)}">`}catch(e){h+='<div class="cnt">โหลดรูปไม่สำเร็จ</div>'}}
    if(DCM&&DCM.id===r.id)g.innerHTML=h}
}
function dcUnit(n){
  const i=dcuInfo(n);DCM={t:"unit",n};
  $("dcT").textContent="DCU No."+n;$("dcS").innerHTML=i.last?`${dcTag(i.last.status)}<span class="mu">อัปเดตล่าสุด ${fmtDate(i.last.date)}</span>`:'<span class="mu">ยังไม่มีข้อมูล</span>';
  $("dcTabs").style.display="none";
  $("dcFoot").innerHTML='<button class="btn" data-a="new" type="button">✎ อัปเดทข้อมูลล่าสุด</button><button class="btn gh" data-a="all" type="button">ดูประวัติในหน้าประวัติ</button>';
  $("dcBody").innerHTML=i.last?`<div class="kvg">${dkv("จุดที่ใช้งาน",esc(i.loc))}${dkv("วันที่ติดตั้ง",fmtDate(i.inst))}${dkv(i.live?"ใช้งานมาแล้ว":"ระยะเวลาใช้งานครั้งล่าสุด",i.days!=null?durTxt(i.days):"")}${dkv("จำนวนบันทึก",i.rs.length+" ครั้ง")}</div>
   <h4 class="mdh">ไทม์ไลน์ (ล่าสุดอยู่บนสุด)</h4>`+i.rs.slice().reverse().map(r=>`<div class="tl" data-id="${r.id}" role="button" tabindex="0"><div class="tld">${fmtDate(r.date)}</div><div class="tlb">${dcTag(r.status)}<span class="mu">${[r.loc,r.fault&&"อาการ: "+r.fault,r.repairDate&&"ส่งซ่อม "+fmtDate(r.repairDate),r.operator].filter(Boolean).map(esc).join(" · ")}</span></div></div>`).join(""):'<p class="mu">ยังไม่มีบันทึกของ DCU ตัวนี้ กด "อัปเดทข้อมูลล่าสุด" เพื่อเริ่มเก็บข้อมูล</p>';
  dcShow();
}
/* กดที่การ์ด DCU บน Home แล้วอัปเดทข้อมูลล่าสุดได้ทันที */
function dcQuickUpdate(n){
  try{if($("dcDlg").open)$("dcDlg").close()}catch(e){}
  resetD();
  $("dcDate").value=today();
  $("dcNo").value=n;
  $("dcNo").dispatchEvent(new Event("input"));
  fillDcu();
  if(ME&&ME.name)$("dcOp").value=ME.name;
  const i=dcuInfo(n);
  if(i.last&&i.last.status==="using"){
    if(i.loc)$("dcLoc").value=i.loc;
    if(i.inst)$("dcInst").value=i.inst;
    $("dcSt").value="using";
  }
  dcDurUpd();dcHint();
  dsay(i.last?`อัปเดท DCU No.${n} · ล่าสุด ${DCU_ST[i.last.status]} เมื่อ ${fmtDate(i.last.date)}`:`บันทึก DCU No.${n} ครั้งแรก`);
  go("dform");
  setTimeout(()=>$("dcSt").focus(),60);
}
$("dcX").onclick=()=>$("dcDlg").close();
$("dcDlg").addEventListener("click",e=>{if(e.target===$("dcDlg"))$("dcDlg").close()});
$("dcDlg").addEventListener("close",()=>{DCM=null});
$("dcTabInfo").onclick=()=>dcTab("info");$("dcTabHist").onclick=()=>dcTab("hist");
$("dcBody").onclick=e=>{const t=e.target.closest(".tl");if(t&&DCM&&DCM.t==="unit")dcRec(t.dataset.id)};
$("dcBody").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){const t=e.target.closest(".tl");if(t&&DCM&&DCM.t==="unit"){e.preventDefault();dcRec(t.dataset.id)}}};
$("dcFoot").onclick=e=>{const b=e.target.closest("button");if(!b||!DCM)return;const a=b.dataset.a,m=DCM;
  if(a==="edit"){$("dcDlg").close();editD(m.id)}
  else if(a==="del"){$("dcDlg").close();delRec("dcu",m.id)}
  else if(a==="new"){dcQuickUpdate(m.n)}
  else if(a==="all"){$("dcDlg").close();$("dfNo").value=m.n;$("dfSt").value="";go("ddata")}};

/* แดชบอร์ด DCU บนหน้า Home: สถานะล่าสุดของแต่ละตัว เรียง 1-24 */
function renderDcuHome(){
  const infos=Array.from({length:DCU_N},(_,i)=>dcuInfo(i+1)),cnt={};let none=0;
  infos.forEach(i=>{if(i.last)cnt[i.last.status]=(cnt[i.last.status]||0)+1;else none++});
  const lg=`<div class="lg2">${Object.entries(DCU_ST).map(([k,v])=>`<span class="s-${k}"><i></i>${v} <b>${cnt[k]||0}</b></span>`).join("")}<span class="s-none"><i></i>ยังไม่มีข้อมูล <b>${none}</b></span></div>`;
  $("dcHome").innerHTML=lg+`<div class="dcg">${infos.map(i=>{
    const st=i.last?i.last.status:"none",dur=i.last&&i.days!=null?(i.live?"ใช้งานมา ":"ใช้งานครั้งล่าสุด ")+durTxt(i.days).replace(/ \(.*\)$/,""):"";
    return `<button type="button" class="dct s-${st}" data-n="${i.n}" aria-label="DCU No.${i.n} คลิกเพื่ออัปเดทข้อมูลล่าสุด" title="คลิกเพื่ออัปเดทข้อมูลล่าสุด"><b>DCU No.${i.n}</b>${i.last?`<span class="dcs s-${st}">${DCU_ST[st]}</span><small>${i.loc?esc(i.loc):"ไม่ระบุจุดที่ใช้งาน"}</small>${dur?`<small class="d">${esc(dur)}</small>`:""}<span class="upd-hint">✎ คลิกเพื่ออัปเดท</span>`:`<small>ยังไม่มีข้อมูล</small><span class="upd-hint">✎ คลิกเพื่อบันทึกครั้งแรก</span>`}</button>`}).join("")}</div>`;
  $("dcHome").onclick=e=>{const b=e.target.closest(".dct");if(b)dcUnit(+b.dataset.n)};
}
$("dcMore").onclick=()=>{$("dfNo").value="";$("dfSt").value="";go("ddata")};

/* ---- Size Carbon brush (แยก Zone, แก้ไขได้) ---- */
let szEdit=null,szVer=null,szSeed=null;
const szsay=t=>putMsg("szmsg",t);
function szRows(){
  const ov=new Map(CSZ.filter(r=>r.seed).map(r=>[r.seed,r]));
  const out=SZ_SEED.map(sd=>{const o=ov.get(sd.id);return o?{...o}:{...sd,_base:1}}).filter(r=>r.hide!=="1");
  CSZ.filter(r=>!r.seed&&r.hide!=="1").slice().sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)).forEach(r=>out.push(r));
  return out;
}
function renderSize(){
  const rows=szRows();
  $("csizeBox").innerHTML=CB_ZONES.map(z=>{const zr=rows.filter(r=>r.zone===z.k);
    return `<div class="card"><div class="ch"><h3>Zone ${z.n} <span class="mu" style="font-weight:400;font-size:13px">· ${zr.length} รายการ</span></h3></div><div class="wrap"><table class="tm"><thead><tr>${SZH.map(h=>`<th>${h}</th>`).join("")}<th></th></tr></thead><tbody>${zr.length?zr.map(r=>`<tr>${SZF.map((f,i)=>`<td data-l="${SZH[i]}"${i===3?' class="keep"':""}>${i===3?"<b>"+esc(r[f])+"</b>":esc(r[f])}</td>`).join("")}<td class="act"><button class="btn gh sm" type="button" data-z="${r._base?"s:"+r.id:r.id}">แก้ไข</button></td></tr>`).join(""):`<tr><td colspan="10" class="empty">ยังไม่มีรายการ</td></tr>`}</tbody></table></div></div>`}).join("");
}
$("csizeBox").onclick=e=>{const b=e.target.closest("button[data-z]");if(b)editZ(b.dataset.z)};
$("szAdd").onclick=()=>{resetZ();setCType("size");go("cform")};
const SZI=[["zone","szZone"],...SZF.map((f,i)=>[f,["szNo","szItem","szOld","szEquip","szSize","szGrade","szQty","szStore","szShelf"][i]])];
function resetZ(){szEdit=null;szVer=null;szSeed=null;SZI.forEach(([k,i])=>{$(i).value=""});$("szTitle").textContent="บันทึก Size Carbon brush";$("szcancel").style.display="none";$("szdel").style.display="none"}
function editZ(tok){
  let r;szEdit=null;szVer=null;szSeed=null;
  if(tok.startsWith("s:")){szSeed=tok.slice(2);r=SZ_SEED.find(x=>x.id===szSeed)}
  else{r=CSZ.find(x=>x.id===tok);if(!r)return;szEdit=r.id;szVer=r.version;szSeed=r.seed||null}
  if(!r)return;SZI.forEach(([k,i])=>{$(i).value=r[k]||""});
  setCType("size");$("szTitle").textContent="แก้ไข Size Carbon brush";$("szcancel").style.display="inline-block";$("szdel").style.display="inline-block";szsay("");go("cform");
}
function setCType(t){
  $("cType").value=t;const z=t==="size";
  $("cHist").style.display=z?"none":"";$("cSize").style.display=z?"":"none";$("cfTitle").style.display=z?"none":"";$("szTitle").style.display=z?"":"none";
}
$("cType").onchange=()=>setCType($("cType").value);
async function saveZ(hide){
  if(busy)return;const v=Object.fromEntries(SZI.map(([k,i])=>[k,$(i).value.trim()]));
  if(!v.zone){szsay("กรุณาเลือก Zone");return}if(!v.sEquip){szsay("กรุณากรอกชื่อ Equipment");return}
  v.seed=szSeed||"";v.hide=hide?"1":"";const was=!!(szEdit||szSeed);
  setBusy(true);szsay("กำลังบันทึก...");
  try{
    const out=await doSave("csz",{...v,id:szEdit},szVer,[],szsay);if(!out)return;
    if(out.reload){editZ(out.reload.id);szsay("โหลดข้อมูลล่าสุดแล้ว");return}
    upsert("csz",out.rec);
    if(was){resetZ();szsay("");go("csize")}else{const z=v.zone;resetZ();$("szZone").value=z;szsay(`บันทึกแล้ว: ${v.sEquip}`)}
  }catch(x){szsay("บันทึกไม่สำเร็จ: "+(x.message||x))}finally{setBusy(false)}
}
$("szsave").onclick=()=>saveZ(false);
$("szclear").onclick=()=>{const z=$("szZone").value;resetZ();$("szZone").value=szEdit?"":z;szsay("")};
$("szcancel").onclick=()=>{resetZ();szsay("");setCType("hist");go("csize")};
$("szdel").onclick=async()=>{
  if(szEdit&&!szSeed){await delRec("csz",szEdit);resetZ();go("csize");return}
  if(!confirm("ซ่อนรายการนี้ออกจากตาราง Size Carbon brush?"))return;await saveZ(true)};

/* ---- งาน PM ประจำเดือน: ตรวจจากแผนงานประจำวัน (Description / Work Order) ---- */
let PMY=+today().slice(0,4);
const pmNorm=t=>String(t||"").toLowerCase().replace(/\s+/g,"");
const pmKws=j=>String(j.kw||"").split(/[,\n]/).map(pmNorm).filter(Boolean);
function pmMatches(j,ym){const ks=pmKws(j);if(!ks.length)return[];
  return P.filter(r=>r.date&&r.date.slice(0,7)===ym).filter(r=>{const t=pmNorm((r.desc||"")+" "+(r.wo||""));return ks.some(k=>t.includes(k))}).sort((a,b)=>a.date<b.date?-1:1)}
const PM_MN=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
function renderPmHome(){
  const el=$("pmHome");if(!el)return;const jobs=PMJ.slice().sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)),t=today(),cy=+t.slice(0,4),cm=+t.slice(5,7);
  $("pmYear").textContent=PMY+543;
  if(!jobs.length){$("pmSub").textContent="";el.innerHTML='<p class="mu" style="margin:0">ยังไม่ได้ตั้งรายการงาน PM ประจำเดือน กดปุ่ม "จัดการงาน PM" เพื่อเพิ่มชื่องานและคำที่ใช้ค้นหาในแผนงานประจำวัน</p>';return}
  const st=(j,m)=>{const ym=PMY+"-"+String(m).padStart(2,"0"),mt=pmMatches(j,ym);
    const fut=PMY>cy||(PMY===cy&&m>cm),cur=PMY===cy&&m===cm;
    return{mt,k:mt.length?"ok":fut?"fu":cur?"cu":"no"}};
  let done=0;if(PMY===cy)jobs.forEach(j=>{if(st(j,cm).mt.length)done++});
  $("pmSub").innerHTML=PMY===cy?`เดือน${PM_MN[cm-1]} ทำแล้ว <b>${done}/${jobs.length}</b> งาน`:"";
  el.innerHTML=`<div class="pmw"><table class="pmt"><thead><tr><th>งาน</th>${PM_MN.map((n,i)=>`<th class="${PMY===cy&&i+1===cm?"cmn":""}">${n}</th>`).join("")}</tr></thead><tbody>${jobs.map(j=>`<tr><th class="pmn" title="${esc(j.name)}">${esc(j.name)}</th>${PM_MN.map((n,i)=>{const x=st(j,i+1);return `<td><button type="button" class="pmc ${x.k}" data-j="${j.id}" data-m="${i+1}" aria-label="${esc(j.name)} ${n}">${x.k==="ok"?"✓"+(x.mt.length>1?`<sup>${x.mt.length}</sup>`:""):x.k==="no"?"✗":x.k==="cu"?"…":""}</button></td>`}).join("")}</tr>`).join("")}</tbody></table></div>
  <div class="lg2 pml"><span class="s-using"><i></i>ทำแล้ว ✓</span><span class="s-wait"><i></i>เดือนที่ผ่านมาแล้วยังไม่พบงาน ✗</span><span class="s-repair"><i></i>เดือนนี้ยังไม่ทำ …</span></div>`;
}
$("pmHome").onclick=e=>{const b=e.target.closest(".pmc");if(!b)return;const j=PMJ.find(x=>x.id===b.dataset.j),m=+b.dataset.m;if(!j)return;
  const ym=PMY+"-"+String(m).padStart(2,"0"),mt=pmMatches(j,ym);
  $("dlgT").textContent=`${j.name} · ${PM_MN[m-1]} ${PMY+543}`;
  $("dlgB").innerHTML=mt.length?mt.map(r=>`<div class="hi"><b>${fmtDate(r.date)} · ${esc(r.wo||"-")}</b><small>${esc(r.desc||"")}</small><small>${esc(r.people||"")}</small></div>`).join(""):`<p class="mu">ไม่พบงานนี้ในแผนงานประจำวันของเดือนนี้<br>ค้นหาจากคำว่า: ${esc(j.kw)}</p>`;
  $("dlg").showModal()};
$("pmPrev").onclick=()=>{PMY--;renderPmHome()};$("pmNext").onclick=()=>{PMY++;renderPmHome()};
/* จัดการรายการงาน PM */
let pmEdit=null,pmVer=null;
const pmsay=t=>putMsg("pmmsg",t);
function pmList(){
  $("pmList").innerHTML=PMJ.length?PMJ.slice().sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)).map(j=>`<div class="pmr"><div><b>${esc(j.name)}</b><small>ค้นหา: ${esc(j.kw)}</small></div><div class="btns" style="margin:0"><button class="btn gh sm" data-e="${j.id}" type="button">แก้ไข</button><button class="btn dg sm" data-d="${j.id}" type="button">ลบ</button></div></div>`).join(""):'<p class="mu">ยังไม่มีรายการ</p>';
  $("pmSeed").style.display=PMJ.length?"none":"";
}
function pmReset(){pmEdit=null;pmVer=null;$("pmName").value="";$("pmKw").value="";$("pmSave").textContent="＋ เพิ่มงาน";$("pmCancel").style.display="none"}
$("pmManage").onclick=()=>{pmReset();pmsay("");pmList();$("pmDlg").showModal()};
$("pmX").onclick=()=>$("pmDlg").close();
$("pmCancel").onclick=()=>{pmReset();pmsay("")};
$("pmList").onclick=async e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.e){const j=PMJ.find(x=>x.id===b.dataset.e);if(!j)return;pmEdit=j.id;pmVer=j.version;$("pmName").value=j.name;$("pmKw").value=j.kw;$("pmSave").textContent="บันทึกการแก้ไข";$("pmCancel").style.display="inline-block";pmsay("")}
  else if(b.dataset.d){await delRec("pmj",b.dataset.d);pmList();renderPmHome()}};
$("pmSave").onclick=async()=>{
  if(busy)return;const name=$("pmName").value.trim(),kw=$("pmKw").value.trim();if(!name){pmsay("กรุณากรอกชื่องาน PM");return}if(!kw){pmsay("กรุณากรอกคำที่ใช้ค้นหา");return}
  setBusy(true);pmsay("กำลังบันทึก...");
  try{const out=await doSave("pmj",{id:pmEdit,name,kw},pmVer,[],pmsay);if(!out)return;
    if(out.reload){pmsay("มีผู้อื่นแก้ไขอยู่ โหลดข้อมูลล่าสุดแล้ว");upsert("pmj",out.reload);pmList();return}
    upsert("pmj",out.rec);pmReset();pmsay("บันทึกแล้ว");pmList();renderPmHome()}
  catch(x){pmsay("บันทึกไม่สำเร็จ: "+(x.message||x))}finally{setBusy(false)}};
$("pmSeed").onclick=async()=>{
  if(busy)return;setBusy(true);pmsay("กำลังเพิ่ม...");
  const seeds=[["Crane Sheeter Pasaban #1","sheeter pasaban #1"],["Crane Sheeter Pasaban #2","sheeter pasaban #2"],["Crane Chemical","crane chemical"],["Elevator 5 Ton","elevator 5ton"]];
  try{for(const [name,kw] of seeds){const out=await doSave("pmj",{id:null,name,kw},null,[],pmsay);if(out&&out.rec)upsert("pmj",out.rec)}pmsay("เพิ่มแล้ว แก้ไขหรือเพิ่มงานอื่นได้");pmList();renderPmHome()}
  catch(x){pmsay("บันทึกไม่สำเร็จ: "+(x.message||x))}finally{setBusy(false)}};

/* ---- เข้าสู่ระบบ / สมัครสมาชิก ---- */
function applyAuth(){document.body.classList.toggle("out",!TOKEN);if(TOKEN)route();else $("lid").focus()}
function logout(m){
  TOKEN="";ME=null;try{sessionStorage.removeItem("oh_t");sessionStorage.removeItem("oh_me")}catch(x){}
  clearInterval(poll);M=[];P=[];CB=[];DCU=[];CSZ=[];PMJ=[];resetForm();resetP();resetC();resetD();say("");$("lid").value="";$("lpw").value="";PAGE="home";applyAuth();$("lerr").textContent=m||"";
}
async function startSession(r){
  TOKEN=r.token;try{sessionStorage.setItem("oh_t",TOKEN)}catch(x){}setMe(r.me);
  ["lpw","rpw","rpw2"].forEach(i=>$(i).value="");$("lerr").textContent="";PAGE="home";resetForm();resetP();resetC();resetD();applyAuth();
  try{await refresh()}catch(e){say("โหลดข้อมูลไม่สำเร็จ: "+(e.message||e))}
  clearInterval(poll);poll=setInterval(checkRev,SYNC_MS);
}
function tab(reg){$("fSetup").style.display=$("fChange").style.display="none";$("fLogin").style.display=reg?"none":"block";$("fReg").style.display=reg?"block":"none";$("tLogin").classList.toggle("gh",reg);$("tReg").classList.toggle("gh",!reg);$("lerr").textContent=""}
$("tLogin").onclick=()=>tab(false);$("tReg").onclick=()=>tab(true);
async function doLogin(){
  const id=$("lid").value.trim(),pw=$("lpw").value;
  if(!id||!pw){$("lerr").textContent="กรุณากรอกรหัสพนักงานและรหัสผ่าน";return}
  $("lgo").disabled=true;$("lerr").textContent="กำลังตรวจสอบ...";
  try{const r=await api("api_login",id,pw);if(!r.ok){$("lerr").textContent=r.msg;return}startSession(r)}
  catch(e){$("lerr").textContent="เชื่อมต่อไม่ได้: "+(e.message||e)}finally{$("lgo").disabled=false}
}
async function doReg(){
  const n=$("rname").value.trim(),id=$("rid").value.trim(),p1=$("rpw").value,p2=$("rpw2").value;
  if(!n||!id){$("lerr").textContent="กรุณากรอกชื่อ-สกุลและรหัสพนักงาน";return}
  if(p1.length<6){$("lerr").textContent="รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร";return}
  if(p1!==p2){$("lerr").textContent="รหัสผ่านทั้งสองช่องไม่ตรงกัน";return}
  $("rgo").disabled=true;$("lerr").textContent="กำลังสมัครสมาชิก...";
  try{const r=await api("api_register",n,id,p1,$("rcode").value.trim());if(!r.ok){$("lerr").textContent=r.msg;return}startSession(r)}
  catch(e){$("lerr").textContent="เชื่อมต่อไม่ได้: "+(e.message||e)}finally{$("rgo").disabled=false}
}
function showChange(){
  $("fSetup").style.display=$("fLogin").style.display=$("fReg").style.display="none";$("fChange").style.display="block";
  $("tLogin").classList.add("gh");$("tReg").classList.add("gh");$("lerr").textContent="";
  $("cid").value=$("lid").value.trim();["cold","cnew","cnew2"].forEach(i=>$(i).value="");($("cid").value?$("cold"):$("cid")).focus();
}
async function doChange(){
  const id=$("cid").value.trim(),o=$("cold").value,n1=$("cnew").value,n2=$("cnew2").value;
  if(!id||!o){$("lerr").textContent="กรุณากรอกรหัสพนักงานและรหัสผ่านเดิม";return}
  if(n1.length<6){$("lerr").textContent="รหัสผ่านใหม่ต้องยาวอย่างน้อย 6 ตัวอักษร";return}
  if(n1!==n2){$("lerr").textContent="รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน";return}
  $("cgo").disabled=true;$("lerr").textContent="กำลังเปลี่ยนรหัสผ่าน...";
  try{
    const r=await api("api_change_password",id,o,n1);
    if(!r.ok){$("lerr").textContent=r.msg;return}
    ["cold","cnew","cnew2"].forEach(i=>$(i).value="");$("lid").value=id;$("lpw").value="";
    tab(false);$("lerr").textContent="เปลี่ยนรหัสผ่านสำเร็จแล้ว กรุณาเข้าสู่ระบบด้วยรหัสผ่านใหม่";$("lpw").focus();
  }catch(e){$("lerr").textContent="เชื่อมต่อไม่ได้: "+(e.message||e)}finally{$("cgo").disabled=false}
}
$("lgo").onclick=doLogin;$("rgo").onclick=doReg;$("cpBtn").onclick=showChange;$("cgo").onclick=doChange;$("cback").onclick=()=>tab(false);
[["lid","lpw"],["rname","rid","rpw","rpw2"],["cid","cold","cnew","cnew2"]].forEach(g=>g.forEach(i=>$(i).onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();(g[0]==="lid"?doLogin:g[0]==="cid"?doChange:doReg)()}}));
$("logout").onclick=()=>logout();

/* ---- ตั้งค่าการเชื่อมต่อ / ติดตั้งแอป (PWA) ---- */
const err=t=>{$("lerr").textContent=t};
function showSetup(){
  $("fLogin").style.display=$("fReg").style.display=$("fChange").style.display="none";$("fSetup").style.display="block";
  $("stGist").value=CFG?CFG.gist:"";$("stLink").style.display=CFG?"block":"none";
  err(CFG?"":"ยังไม่ได้เชื่อมต่อฐานข้อมูล: ขอลิงก์ติดตั้งจากผู้ดูแลระบบ หรือผู้ดูแลกรอกข้อมูลด้านล่าง");
}
$("setupBtn").onclick=showSetup;if(WM){$("setupBtn").style.display="none";$("rcodeW").style.display=""}
async function doSetup(){
  const t=$("stTok").value.trim()||(CFG&&CFG.token)||"",g=$("stGist").value.trim(),a=cleanId($("stAdmin").value),old=CFG;
  if(!t){err("กรุณากรอก GitHub Token");return}
  $("stGo").disabled=true;err("กำลังเชื่อมต่อ...");
  try{
    CFG={token:t,gist:g};let adminAdded=false;
    if(!g){
      if(!a){CFG=old;err("ถ้าสร้างฐานข้อมูลใหม่ กรุณากรอกรหัสพนักงานของผู้ดูแลระบบด้วย");return}
      CFG.gist=(await gh("/gists","POST",{description:"Elec Maintenance HTP database",public:false,files:initFiles(a)})).id;
    }else{
      const st=await readState();
      // เมื่อเชื่อม Gist เดิม ช่องรหัสผู้ดูแลจะใช้เพิ่มสิทธิ์ให้ allowed.txt ด้วย
      if(a&&!st.allowed.includes(a)){
        const cur=String(st.raw["allowed.txt"]||"").trimEnd();
        await gh(`/gists/${CFG.gist}`,"PATCH",{files:{"allowed.txt":{content:(cur?cur+"\n":"")+a+"\n"}}});
        adminAdded=true;
      }
    }
    localStorage.setItem("oh_cfg",JSON.stringify(CFG));$("stGist").value=CFG.gist;$("stLink").style.display="block";
    err(g?(adminAdded?"เชื่อมต่อสำเร็จ และเพิ่มรหัส "+a+" ในรายชื่อผู้มีสิทธิ์แล้ว":"เชื่อมต่อสำเร็จ"):"สร้างฐานข้อมูลใหม่สำเร็จ Gist ID: "+CFG.gist+" (ผู้ดูแลกด สมัครสมาชิก ด้วยรหัส "+a+" ได้เลย)");
  }catch(e){CFG=old;err("เชื่อมต่อไม่สำเร็จ: "+(e.message||e))}finally{$("stGo").disabled=false}
}
$("stGo").onclick=doSetup;
$("stLink").onclick=async()=>{
  const l=location.origin+location.pathname+"#setup="+encodeURIComponent(btoa(JSON.stringify({g:CFG.gist,t:CFG.token})));
  try{await navigator.clipboard.writeText(l);err("คัดลอกลิงก์ติดตั้งแล้ว (ลิงก์นี้มี Token ส่งให้เฉพาะพนักงานเท่านั้น)")}catch(e){prompt("คัดลอกลิงก์นี้ส่งให้พนักงาน:",l)}
};
let dip=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();dip=e});
$("inst").onclick=async()=>{
  if(dip){dip.prompt();try{await dip.userChoice}catch(e){}dip=null;return}
  alert("วิธีติดตั้งแอป\n• Android (Chrome): เมนู ⋮ > ติดตั้งแอป หรือ เพิ่มลงหน้าจอหลัก\n• iPhone/iPad (Safari): ปุ่มแชร์ > เพิ่มลงหน้าจอโฮม\n• คอมพิวเตอร์ (Chrome/Edge): ไอคอนติดตั้งที่ช่องที่อยู่เว็บ");
};
try{if(matchMedia("(display-mode: standalone)").matches)$("inst").style.display="none"}catch(e){}
try{if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})}catch(e){}

/* ช่องวันที่แบบ วัน/เดือน/ปี (ไม่ขึ้นกับภาษาของเบราว์เซอร์) — ค่าที่ใช้งานยังเป็น yyyy-mm-dd เหมือนเดิม */
function dateField(inp){
  const d0=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value"),id=inp.id;
  const iso2=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||"");return m?`${m[3]}/${m[2]}/${m[1]}`:""};
  const wrap=document.createElement("div"),txt=document.createElement("input"),btn=document.createElement("span");
  wrap.className="dtw";txt.type="text";txt.id=id+"T";txt.inputMode="numeric";txt.autocomplete="off";txt.maxLength=10;txt.placeholder="วว/ดด/ปปปป";
  btn.className="dtb";btn.title="เลือกจากปฏิทิน";btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
  inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(txt);wrap.appendChild(btn);btn.appendChild(inp);
  inp.className="dtn";inp.tabIndex=-1;inp.setAttribute("aria-label","เลือกวันที่จากปฏิทิน");
  const lab=document.querySelector(`label[for="${id}"]`);if(lab)lab.htmlFor=txt.id;
  Object.defineProperty(inp,"value",{get(){return d0.get.call(inp)},set(v){d0.set.call(inp,v);txt.value=iso2(d0.get.call(inp));txt.classList.remove("bad")}});
  inp.addEventListener("click",()=>{try{inp.showPicker&&inp.showPicker()}catch(e){}});
  inp.addEventListener("change",()=>{txt.value=iso2(d0.get.call(inp));txt.classList.remove("bad")});
  txt.addEventListener("input",()=>{
    const g=txt.value.replace(/\D/g,"").slice(0,8);
    txt.value=g.slice(0,2)+(g.length>2?"/"+g.slice(2,4):"")+(g.length>4?"/"+g.slice(4):"");
    let ok="";
    if(g.length===8){let dd=+g.slice(0,2),mm=+g.slice(2,4),yy=+g.slice(4);if(yy>2400)yy-=543;
      const t=new Date(yy,mm-1,dd);if(yy>=1900&&yy<=2200&&t.getFullYear()===yy&&t.getMonth()===mm-1&&t.getDate()===dd)ok=`${yy}-${pad(mm)}-${pad(dd)}`}
    d0.set.call(inp,ok);txt.classList.toggle("bad",g.length===8&&!ok);
  });
  txt.addEventListener("blur",()=>{if(txt.value&&!d0.get.call(inp)){txt.classList.add("bad")}else txt.classList.remove("bad")});
}
["date","pdate","cdate","dcDate","dcInst","dcFault","dcRepair"].forEach(k=>{const el=$(k);if(el)dateField(el)});
fillSelects();fillCb();fillLists();resetForm();resetP();resetC();resetD();setMe(ME);applyAuth();
if(!WM&&!CFG)showSetup();
if(TOKEN){refresh().then(()=>{poll=setInterval(checkRev,SYNC_MS)}).catch(()=>{})}
