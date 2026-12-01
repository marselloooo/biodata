const $=s=>document.querySelector(s);
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2600)}
$("#yr").textContent=new Date().getFullYear();
if(PHOTO){$("#ph").innerHTML='<img alt="Foto Raka Pradipta" src="'+PHOTO+'">'}
$("#th").onclick=()=>{const d=document.documentElement,dark=d.dataset.theme?d.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;d.dataset.theme=dark?"light":"dark"};
(function(){
 const C=COUNTER,ok=C.mode==="supabase"&&C.url&&C.key;
 const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 function up(n){const el=$("#cnt");if(matchMedia("(prefers-reduced-motion:reduce)").matches){el.textContent=n.toLocaleString("id-ID");return}
  const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString("id-ID");if(p<1)requestAnimationFrame(f)})(t0)}
 async function rpc(f){const r=await fetch(C.url.replace(/\/$/,"")+"/rest/v1/rpc/"+f,{method:"POST",headers:{apikey:C.key,"Content-Type":"application/json"},body:"{}"});if(!r.ok)throw new Error(r.status);return +(await r.json())}
 function local(){let n=+get("k")||0;try{if(!sessionStorage.getItem("s")){n++;put("k",n);sessionStorage.setItem("s",1)}}catch(e){n=Math.max(n,1)}up(n)}
 if(!ok)return local();
 /* Mode bersama: pengunjung baru menambah 1 (sekali per browser), pengunjung lama hanya membaca */
 rpc(get("sv")?"get_counter":"hit_counter").then(n=>{put("sv","1");$("#vw").innerHTML='<b id="cnt">0</b> orang telah berkunjung';up(n)}).catch(local);
})();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
$("#bReq").onclick=()=>$("#akses").scrollIntoView({behavior:"smooth"});
$("#reqForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 window.open(`https://wa.me/${CFG.wa}?text=${encodeURIComponent(`Halo, saya ${f.get("n")}. Saya ingin meminta izin melihat data lengkap Anda. Keperluan: ${f.get("k")}`)}`,"_blank","noopener");toast("Membuka WhatsApp…")};
$("#eye").onclick=()=>{const i=$("#cIn"),h=i.type==="password";i.type=h?"text":"password";$("#eye").textContent=h?"Sembunyi":"Lihat"};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function decrypt(code){const raw=b64(BLOB),salt=raw.slice(0,16),iv=raw.slice(16,28),ct=raw.slice(28);
 const km=await crypto.subtle.importKey("raw",new TextEncoder().encode(code),"PBKDF2",false,["deriveKey"]);
 const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:250000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"]);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv},key,ct)))}
const tl=a=>`<div class="tl">${a.map(i=>`<article><time>${esc(i.t)}</time><h4>${esc(i.j)}</h4><p>${esc(i.p)}</p></article>`).join("")}</div>`;
function panels(d){const k=d.kontak;return[
 ["Pribadi",`<dl>${d.pribadi.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`],
 ["Perjalanan",`<div class="cols"><div><h3>🎓 Pendidikan</h3>${tl(d.pendidikan)}</div><div><h3>💼 Pengalaman</h3>${tl(d.pengalaman)}</div></div>`],
 ["Keahlian",d.keahlian.map(([n,v])=>`<div class="sk"><div class="t"><span>${esc(n)}</span><span>${+v}%</span></div><div class="trk"><i data-v="${+v}"></i></div></div>`).join("")+`<div class="tg">${d.teknologi.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`],
 ["Kontak",`<div class="soc"><a class="btn o" href="mailto:${esc(k.email)}">Email</a><a class="btn o" target="_blank" rel="noopener" href="https://wa.me/${esc(k.wa)}">WhatsApp</a><a class="btn o" target="_blank" rel="noopener" href="https://instagram.com/${esc(k.ig)}">Instagram</a><a class="btn o" target="_blank" rel="noopener" href="https://linkedin.com/in/${esc(k.li)}">LinkedIn</a><a class="btn o" target="_blank" rel="noopener" href="https://github.com/${esc(k.gh)}">GitHub</a><button class="btn" id="cp" type="button">Salin email</button></div>`]]}
function show(i){document.querySelectorAll("#tabs button").forEach((b,j)=>b.setAttribute("aria-selected",i===j));
 document.querySelectorAll("#panels>div").forEach((p,j)=>p.hidden=i!==j);
 setTimeout(()=>document.querySelectorAll("#panels>div:not([hidden]) .trk i").forEach(x=>x.style.width=x.dataset.v+"%"),60)}
let timer;
function openVault(d){const ps=panels(d);
 $("#tabs").innerHTML=ps.map((p,i)=>`<button role="tab" aria-selected="false" data-i="${i}">${p[0]}</button>`).join("");
 $("#panels").innerHTML=ps.map(p=>`<div role="tabpanel" hidden>${p[1]}</div>`).join("");
 $("#tabs").onclick=e=>{const b=e.target.closest("button");if(b)show(+b.dataset.i)};
 $("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(d.kontak.email);toast("Email disalin")}catch(e){toast(d.kontak.email)}};
 $("#vault").classList.add("on");$("#st").textContent="🔓 Terbuka";show(0);
 let s=600;clearInterval(timer);timer=setInterval(()=>{s--;$("#tm").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;if(s<=0){lock();toast("Sesi berakhir, brankas dikunci")}},1000)}
function lock(){clearInterval(timer);try{sessionStorage.removeItem("kd")}catch(e){}
 $("#vault").classList.remove("on");$("#st").textContent="🔒 Terkunci";$("#tabs").innerHTML="";$("#panels").innerHTML="";$("#prog").style.display="none"}
$("#relock").onclick=()=>{lock();$("#akses").scrollIntoView({behavior:"smooth"})};
let fails=0,until=0,cd;
const dots=()=>document.querySelectorAll(".dots i").forEach((d,i)=>d.classList.toggle("x",i<fails));
$("#codeForm").onsubmit=async e=>{e.preventDefault();const m=$("#cMsg"),c=$("#cIn").value.trim();
 if(Date.now()<until)return;
 if(!(window.crypto&&crypto.subtle))return m.textContent="Buka lewat HTTPS agar kode bisa diperiksa.";
 m.textContent="";$("#cGo").disabled=true;
 try{const d=await decrypt(c);const p=$("#prog");p.style.display="block";m.textContent="Mendekripsi data…";
  requestAnimationFrame(()=>p.firstElementChild.style.width="100%");
  await new Promise(r=>setTimeout(r,750));
  try{sessionStorage.setItem("kd",c)}catch(_){}
  fails=0;dots();e.target.reset();m.textContent="";p.firstElementChild.style.width="0";p.style.display="none";openVault(d);toast("Akses dibuka");$("#akses").scrollIntoView({behavior:"smooth"})}
 catch(err){fails++;dots();
  if(fails>=5){fails=0;until=Date.now()+60000;clearInterval(cd);cd=setInterval(()=>{const r=Math.ceil((until-Date.now())/1000);if(r<=0){clearInterval(cd);m.textContent="";dots();$("#cGo").disabled=false}else{m.textContent=`Terlalu banyak percobaan. Coba lagi dalam ${r} detik.`}},500);return}
  m.textContent="Kode tidak valid. Minta izin dulu ya."}
 if(Date.now()>=until)$("#cGo").disabled=false};
(async()=>{let c=null;try{c=sessionStorage.getItem("kd")}catch(e){}if(!c)return;try{openVault(await decrypt(c))}catch(e){lock()}})();
