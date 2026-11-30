/* ============ UTILITAS ============ */
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toast = t => { const e=$('#toast'); e.textContent=t; e.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove('show'),2400); };
const store = { get:k=>{try{return localStorage.getItem(k)}catch(e){return null}}, set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}} };
const D = DATA, K = D.kontak;

/* ============ RENDER KONTEN ============ */
document.title = D.nama + " — Portofolio & Biodata";
$('#name').textContent = D.nama; $('#fname').textContent = D.nama;
$('#avatar').textContent = D.nama.split(' ').map(w=>w[0]).slice(0,2).join('');
$('#logo').textContent = D.nama.split(' ').map(w=>w[0]).slice(0,2).join('') + '.';
$('#about').textContent = D.tentang;
$('#year').textContent = new Date().getFullYear();
function renderPersonal(open){ const d = open ? {...D.pribadiPrivat, ...D.pribadi} : D.pribadi;
  $('#personal').innerHTML = Object.entries(d).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); }
const tl = a => a.map(i=>`<article><time>${i.tahun}</time><h4>${i.judul}</h4><p>${i.tempat}</p></article>`).join('');
$('#edu').innerHTML = tl(D.pendidikan); $('#exp').innerHTML = tl(D.pengalaman);
$('#skills').innerHTML = D.keahlian.map(([n,v])=>`<div class="sk"><div class="top"><span>${n}</span><span>${v}%</span></div><div class="track" role="progressbar" aria-label="${n}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><div class="fill" data-v="${v}"></div></div></div>`).join('');
$('#badges').innerHTML = D.teknologi.map(t=>`<span class="badge">${t}</span>`).join('');
$('#ach').innerHTML = D.prestasi.map(p=>`<div class="card rv"><span class="em" aria-hidden="true">${p.ikon}</span><div><b>${p.judul}</b><small>${p.info}</small></div></div>`).join('');
$('#hobby').innerHTML = D.hobi.map(h=>`<span class="badge">${h}</span>`).join('');
$('#cv').href = K.cv;
$('#cv').addEventListener('click',e=>{ if(K.cv==='#'){e.preventDefault();toast('Tambahkan link CV di objek DATA');} });

/* Navbar */
/* elemen ketiga (1) = menu privat, tampil setelah akses dibuka */
const menu = [["beranda","Beranda"],["tentang","Tentang"],["perjalanan","Perjalanan",1],["keahlian","Keahlian",1],["proyek","Proyek",1],["prestasi","Prestasi",1],["akses","Akses"],["kontak","Kontak",1]];
$('#links').innerHTML = menu.map(([id,t,p])=>`<a class="${p?'priv':''}" href="#${id}">${t}</a>`).join('');
$('#menuBtn').onclick = e => { const o=$('#links').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded',o); };
$('#links').onclick = () => { $('#links').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded',false); };

/* Proyek + filter */
const cats = ["Semua", ...new Set(D.proyek.map(p=>p.kategori))];
$('#filters').innerHTML = cats.map((c,i)=>`<button class="chip" aria-pressed="${i==0}" data-c="${c}">${c}</button>`).join('');
$('#projects').innerHTML = D.proyek.map(p=>`<article class="card proj" data-c="${p.kategori}"><div class="thumb" aria-hidden="true">${p.ikon}</div><h3>${p.judul}</h3><p>${p.desk}</p><a href="${p.link}" target="_blank" rel="noopener">Lihat proyek →</a></article>`).join('');
$('#filters').onclick = e => { const b=e.target.closest('.chip'); if(!b) return;
  document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('.proj').forEach(p=>p.hidden = b.dataset.c!=='Semua' && p.dataset.c!==b.dataset.c); };

/* Kontak */
const soc = [["📧","Email",`mailto:${K.email}`],["💬","WhatsApp",`https://wa.me/${K.wa}`],["📸","Instagram",`https://instagram.com/${K.instagram}`],["💼","LinkedIn",`https://linkedin.com/in/${K.linkedin}`],["🐙","GitHub",`https://github.com/${K.github}`]];
$('#soc').innerHTML = soc.map(([i,n,u])=>`<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${i} ${n}</a>`).join('');
$('#copyMail').onclick = async () => { try{ await navigator.clipboard.writeText(K.email); toast('Email berhasil disalin ✓'); }catch(e){ toast(K.email); } };
$('#form').onsubmit = e => { e.preventDefault(); const f=new FormData(e.target);
  open(`https://wa.me/${K.wa}?text=${encodeURIComponent('Halo, saya '+f.get('n')+'. '+f.get('m'))}`,'_blank'); toast('Membuka WhatsApp…'); };

/* Bagikan */
$('#share').onclick = async () => { const d={title:document.title,url:location.href};
  try{ if(navigator.share) await navigator.share(d); else throw 0; }
  catch(e){ try{ await navigator.clipboard.writeText(d.url); toast('Link disalin ✓'); }catch(_){ toast('Salin link dari address bar'); } } };

/* QR code (opsional, butuh pustaka qrcodejs) */
try{ new QRCode($('#qr'),{text:location.href,width:112,height:112}); }catch(e){ $('#qr').closest('div').querySelector('.eyebrow').remove(); $('#qr').remove(); }

/* ============ KUNCI AKSES ============ */
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function setLock(l){ document.body.classList.toggle('locked',l); renderPersonal(!l); }
$('#hint').textContent = D.akses.petunjuk || '';
$('#reqForm').onsubmit = e => { e.preventDefault(); const f=new FormData(e.target);
  open(`https://wa.me/${K.wa}?text=${encodeURIComponent('Halo, saya '+f.get('n')+'. Saya ingin meminta izin melihat data lengkap Anda. Keperluan: '+f.get('k'))}`,'_blank'); toast('Membuka WhatsApp…'); };
$('#codeForm').onsubmit = async e => { e.preventDefault();
  if(!window.crypto||!crypto.subtle) return toast('Buka lewat HTTPS agar kode bisa diperiksa');
  if(await sha(e.target.kode.value.trim())===D.akses.hash){ try{sessionStorage.setItem('akses','1')}catch(_){} e.target.reset(); setLock(false); toast('Akses dibuka ✓'); location.hash='#perjalanan'; }
  else toast('Kode salah. Minta izin dulu ya.'); };
$('#relock').onclick = () => { try{sessionStorage.removeItem('akses')}catch(_){} setLock(true); scrollTo({top:0}); };
let ok=false; try{ ok = sessionStorage.getItem('akses')==='1'; }catch(_){} setLock(!ok);

/* ============ TEMA ============ */
const root = document.documentElement;
const saved = store.get('tema'); if(saved) root.dataset.theme = saved;
$('#theme').onclick = () => { const dark = (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';
  root.dataset.theme = dark?'light':'dark'; store.set('tema',root.dataset.theme); };

/* ============ EFEK MENGETIK ============ */
(function(){ const el=$('#typed'), w=D.headline; if(reduce){el.textContent=w[0];return;}
  let i=0,j=0,del=false;
  (function tick(){ const s=w[i]; el.textContent=s.slice(0,j);
    if(!del&&j===s.length){del=true;return setTimeout(tick,1400);}
    if(del&&j===0){del=false;i=(i+1)%w.length;}
    j+=del?-1:1; setTimeout(tick,del?35:70); })(); })();

/* ============ ANIMASI SCROLL, PROGRESS, SCROLLSPY ============ */
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in');
  e.target.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.v+'%'); io.unobserve(e.target);} }),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const spy = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) document.querySelectorAll('.links a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+e.target.id)); }),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section').forEach(s=>spy.observe(s));
addEventListener('scroll',()=>{ const h=document.documentElement; $('#bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'; $('#top').classList.toggle('show',scrollY>600); },{passive:true});
$('#top').onclick = () => scrollTo({top:0});

/* ============ PENGHITUNG PENGUNJUNG UNIK ============ */
function animateCount(n){ const io2=new IntersectionObserver((es,o)=>{ if(es[0].isIntersecting){ o.disconnect(); runCount(n); } }); io2.observe($('#count')); } /* animasi mulai saat footer terlihat */
function runCount(n){ const el=$('#count'); if(reduce){el.textContent=n.toLocaleString('id-ID');return;}
  const t0=performance.now(); (function f(t){ const p=Math.min((t-t0)/1400,1); el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('id-ID'); if(p<1) requestAnimationFrame(f); })(t0); }
(async function(){
  const c=D.counter, isNew=!store.get('sudah_berkunjung');
  if(c.mode==='remote' && c.getUrl){
    try{ const r=await fetch(isNew && c.hitUrl ? c.hitUrl : c.getUrl); const j=await r.json(); store.set('sudah_berkunjung','1'); animateCount(+j.count||0); return; }catch(e){}
  }
  /* mode lokal: hanya naik 1x per browser */
  let n = parseInt(store.get('jumlah_dilihat')||c.mulai,10)||0;
  if(isNew){ n++; store.set('jumlah_dilihat',n); store.set('sudah_berkunjung','1'); }
  animateCount(Math.max(n,1));
  $('#countNote').textContent = 'Catatan: angka ini disimpan di browser dan hanya terlihat di perangkat Anda. Aktifkan mode "remote" untuk penghitung bersama.';
})();
