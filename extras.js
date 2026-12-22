/* The Great Atlas: country guide, live weather, what to eat.
   Needs window.__AX from index.html. Data: guide.json (facts, phrases, rates), food.json (dishes). */
(()=>{'use strict';
const A=window.__AX;if(!A)return;const{$,esc,ic,buzz,MON}=A;
/* ---------- icons and styles ---------- */
const sy=(n,p)=>`<symbol id="i-${n}" viewBox="0 0 24 24">${p}</symbol>`;
const CL='<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/>';
document.querySelector('body>svg').insertAdjacentHTML('beforeend',
 sy('w-sun','<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>')+
 sy('w-moon','<path d="M20.99 12.49a9 9 0 1 1-9.48-9.48 7 7 0 0 0 9.48 9.48z"/>')+
 sy('w-part','<path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.95 12.65a4 4 0 0 0-5.93-4.13"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6z"/>')+
 sy('w-cloud','<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>')+
 sy('w-rain',CL+'<path d="M16 14v6M8 14v6M12 16v6"/>')+sy('w-snow',CL+'<path d="M8 15h.01M8 19h.01M12 17h.01M12 21h.01M16 15h.01M16 19h.01"/>')+
 sy('w-storm','<path d="M6 16.33A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.97"/><path d="m13 12-3 5h4l-3 5"/>')+sy('w-fog',CL+'<path d="M16 17H7M17 21H9"/>')+
 sy('wind','<path d="M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2"/>')+
 sy('sunrise','<path d="M12 2v8M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0"/>')+
 sy('sunset','<path d="M12 10V2M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M16 6l-4 4-4-4M16 18a4 4 0 0 0-8 0"/>')+
 sy('phone','<path d="M13.83 16.57a1 1 0 0 0 1.21-.3l.36-.47A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.47.35a1 1 0 0 0-.29 1.23 14 14 0 0 0 6.39 6.39"/>')+
 sy('plug','<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>')+
 sy('money','<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>')+
 sy('speech','<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>')+
 sy('volume','<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5zM16 9a5 5 0 0 1 0 6M19.36 18.36a9 9 0 0 0 0-12.72"/>')+
 sy('clock','<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>')+sy('car','<path d="M19 17h2a1 1 0 0 0 1-1v-3c0-.9-.7-1.7-1.5-1.9L16 10l-2.7-3.4a2 2 0 0 0-1.6-.6H5a2 2 0 0 0-1.8 1.1l-.9 1.8A4 4 0 0 0 2 11v5a1 1 0 0 0 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>')+
 sy('hand','<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>')+
 sy('swap','<path d="m3 16 4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16"/>')+sy('guide','<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'));
document.head.insertAdjacentHTML('beforeend',`<style id="axcss">
.ax-h{display:flex;align-items:center;gap:14px;margin:2px 0 14px}.ax-h .fl{font-size:46px;line-height:1}
.ax-h b{font:400 36px/1 "Instrument Serif",serif;display:block;letter-spacing:-.01em}.ax-h small{color:var(--mute);font-size:13.5px;line-height:1.4;display:block;margin-top:5px}
.ax-nav{position:sticky;top:var(--shh,70px);z-index:3;display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;margin:0 -18px 4px;padding:8px 18px;background:var(--s1)}.ax-nav::-webkit-scrollbar{display:none}
.ax-nav button{flex:none;min-height:38px;border:1px solid var(--line);background:var(--s2);border-radius:12px;padding:0 13px;font-size:13px;cursor:pointer}
.ax-c{background:var(--s2);border:1px solid var(--line);border-radius:22px;padding:16px;margin:0 0 12px;scroll-margin-top:calc(var(--shh,70px) + 58px)}
.ax-c h4{font:400 23px/1 "Instrument Serif",serif;margin:0 0 12px;display:flex;align-items:center;gap:9px}.ax-c h4 svg.i{color:var(--acc)}
.ax-c p{margin:10px 0 0;font-size:14px;line-height:1.55;color:var(--mute)}.ax-c p b,.ax-c li b{color:var(--ink);font-weight:600}
.ax-c .fine,.ax-fine{font-size:12px;color:var(--dim);line-height:1.5;margin:10px 0 0}
.ax-cv{display:grid;grid-template-columns:1fr 44px 1fr;gap:8px;align-items:end}
.ax-cv label{font-size:12px;color:var(--dim);display:block}.ax-cv input{width:100%;margin-top:5px;min-height:54px;border-radius:14px;border:1px solid var(--line);background:var(--s1);color:var(--ink);padding:0 12px;font:400 24px/1 "Instrument Serif",serif!important;font-variant-numeric:tabular-nums;outline:none}.ax-cv input:focus{border-color:var(--acc)}
.ax-cv i{height:54px;display:grid;place-items:center;color:var(--dim)}
.ax-qk{display:grid;grid-template-columns:1fr 1fr;gap:0 18px;margin-top:12px;font-size:13.5px;font-variant-numeric:tabular-nums}.ax-qk span{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid var(--line);color:var(--mute)}.ax-qk b{color:var(--ink);font-weight:600}
.ax-em{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ax-em a,.ax-em div{display:flex;flex-direction:column;gap:3px;background:#ff5d4d1c;border:1px solid #ff5d4d55;border-radius:16px;padding:12px;text-decoration:none;color:var(--ink);min-height:74px;justify-content:center}
.ax-em span{font-size:12px;color:#ffb3a6}.ax-em b{font:400 27px/1 "Instrument Serif",serif;overflow-wrap:anywhere}.ax-em .lg b{font-size:19px}.ax-em div{background:var(--s1);border-color:var(--line)}.ax-em div span{color:var(--dim)}.ax-em div b{font:500 14px/1.3 Inter,sans-serif}
.ax-pl{display:flex;gap:10px;flex-wrap:wrap}.ax-pl figure{margin:0;text-align:center;font-size:12px;color:var(--mute)}.ax-pl svg{width:62px;height:62px;display:block;margin-bottom:5px}.ax-pl .fit svg .f{stroke:var(--been)}.ax-pl .fit{color:var(--been)}
.ax-ph{list-style:none;margin:0;padding:0}.ax-ph li{display:flex;align-items:center;gap:10px;border-top:1px solid var(--line)}
.ax-ph .t{all:unset;box-sizing:border-box;flex:1;min-width:0;padding:11px 0;cursor:pointer}.ax-ph .t:focus-visible{outline:2px solid var(--acc);border-radius:8px}
.ax-ph small{display:block;color:var(--dim);font-size:12px}.ax-ph .s{display:block;font-size:18px;line-height:1.4;overflow-wrap:anywhere}.ax-ph .r{display:block;color:var(--gold);font-size:14px}
.ax-ph .v{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--s1);display:grid;place-items:center;cursor:pointer;color:var(--mute)}.ax-ph .v.on{color:var(--acc);border-color:var(--acc)}
.ax-big{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;border:0;margin:0;padding:calc(24px + env(safe-area-inset-top)) 24px calc(24px + env(safe-area-inset-bottom));background:#fbf0d7;color:#1c1512;overflow:auto}
.ax-big[open]{display:flex;flex-direction:column;justify-content:center;text-align:center;gap:18px}.ax-big b{font-size:clamp(38px,12vw,84px);line-height:1.25;font-weight:600;overflow-wrap:anywhere}.ax-big span{font-size:22px;color:#8a4a1c}.ax-big small{font-size:16px;color:#6b5a4d}
.ax-big button{align-self:center;min-height:50px;padding:0 26px;border-radius:999px;border:1px solid #1c151255;background:none;color:inherit;font-weight:600;cursor:pointer}
.ax-li{margin:0;padding:0;list-style:none;font-size:14.5px;line-height:1.5}.ax-li li{padding:9px 0 9px 26px;border-top:1px solid var(--line);position:relative}.ax-li li:first-child{border-top:0}.ax-li li::before{content:"";position:absolute;left:4px;top:17px;width:8px;height:8px;border-radius:50%;background:var(--acc);opacity:.75}
.ax-f2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ax-f2 div{background:var(--s1);border-radius:14px;padding:10px 12px}.ax-f2 span{display:block;font-size:11.5px;color:var(--dim)}.ax-f2 b{font-size:14.5px;font-weight:600;display:block;overflow-wrap:anywhere}
.ax-ch{display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 10px;padding:0 16px}.ax-ch::-webkit-scrollbar{display:none}.ax-ch .chip{flex:none;font-size:13px;min-height:38px}.chip[aria-pressed=true]{border-color:var(--acc)}
.ax-ds{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--line)}.ax-ds:first-child{border-top:0}
.ax-ds .ck{flex:none;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--s1);display:grid;place-items:center;cursor:pointer;color:#ffffff30;transition:background .15s,transform .15s}.ax-ds .ck:active{transform:scale(.9)}.ax-ds .ck[aria-pressed=true]{background:var(--been);border-color:var(--been);color:#0d261b}
.ax-ds>div{flex:1}.ax-ds b{font-size:16px;font-weight:600;display:flex;align-items:center;gap:7px;line-height:1.3}.ax-ds p{margin:3px 0 0;font-size:13.5px;color:var(--mute);line-height:1.45}.ax-ds a{flex:none;align-self:center;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:var(--mute);background:var(--s1)}
.vg{flex:none;width:14px;height:14px;border:1.6px solid #49b675;border-radius:3px;display:inline-grid;place-items:center}.vg::after{content:"";width:6px;height:6px;border-radius:50%;background:#49b675}.vg.e{border-color:var(--gold)}.vg.e::after{background:var(--gold)}.vg.n{border-color:#d9705a}.vg.n::after{background:none;width:0;height:0;border-radius:0;border:3.6px solid transparent;border-top:0;border-bottom:6px solid #d9705a}
.wx{margin:0 0 16px;background:linear-gradient(170deg,#24405f,#1b2736 62%);border:1px solid #3a5675;border-radius:22px;padding:16px;overflow:hidden}.wx.hot{background:linear-gradient(170deg,#6b3d24,#2a211d 65%);border-color:#7d5237}.wx.wet{background:linear-gradient(170deg,#2b3e52,#1a2028 65%);border-color:#42566b}.wx.ngt{background:linear-gradient(170deg,#262a55,#171925 65%);border-color:#3b3f70}
.wx .now{display:flex;align-items:center;gap:14px}.wx .now svg.i{width:46px;height:46px;stroke-width:1.3;color:#ffd98f}.wx .now b{font:400 54px/.9 "Instrument Serif",serif}.wx .now div{flex:1;font-size:15px;line-height:1.35}.wx .now small{color:#c3cbd6;font-size:13px;display:block}
.wx .dy{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:14px -6px 0}.wx .dy button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:9px 0;border-radius:14px;font-size:12px;color:#c3cbd6;display:flex;flex-direction:column;align-items:center;gap:4px;-webkit-tap-highlight-color:transparent}.wx .dy button[aria-pressed=true]{background:#ffffff1f;color:#fff}.wx .dy button:focus-visible{outline:2px solid #fff}
.wx .dy svg.i{width:22px;height:22px;color:#ffd98f}.wx .dy b{font-size:15px;color:#fff;font-weight:600}.wx .dy em{font-style:normal;font-size:12px;color:#b4bdc9}.wx .dy i{font-style:normal;font-size:11.5px;color:#9cd0ff;min-height:15px}
.wx .hr{width:100%;height:auto;display:block;margin-top:12px}.wx .fx{display:grid;grid-template-columns:repeat(2,1fr);gap:8px 14px;margin-top:10px;font-size:13px;color:#c3cbd6}.wx .fx span{display:flex;gap:7px;align-items:center}.wx .fx b{color:#fff;font-weight:600}.wx .fx svg.i{width:16px;height:16px}
.wx .fine{font-size:12px;color:#aab4c1;margin:12px 0 0}.wx .fine a{color:inherit}
.twx{display:flex;flex-wrap:wrap;align-items:center;gap:5px 10px;font-size:12.5px;color:var(--mute);margin:-2px 0 8px}.twx svg.i{width:16px;height:16px;color:var(--gold)}.twx b{color:var(--ink);font-weight:600}.twx span{display:inline-flex;gap:5px;align-items:center}
@media(max-width:360px){.ax-em{grid-template-columns:1fr 1fr}.ax-qk{grid-template-columns:1fr}}
</style>`);
/* ---------- data ---------- */
let GD=null,FD=null,gdP=null;
const getJ=async u=>{const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);return r.json()};
const load=()=>gdP||(gdP=Promise.all([getJ('guide.json'),getJ('food.json')]).then(([g,f])=>{GD=g;FD=f;return true}).catch(e=>{gdP=null;throw e}));
const name=iso=>A.countryName(iso)||(GD&&GD.C[iso]&&GD.C[iso].n)||iso;
const dlgClose=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
const seg=(id,L,cur)=>`<div class="ax-ch" id="${id}">${L.map(([k,l])=>`<button class="chip" type="button" data-v="${esc(k)}" aria-pressed="${k===cur}">${l}</button>`).join('')}</div>`;

/* ================= money ================= */
let FX=null;try{FX=JSON.parse(localStorage.getItem('atlas-fx')||'null')}catch(e){}
const rates=()=>FX&&FX.d>=GD.fx.d?FX:GD.fx;
async function freshRates(){if(FX&&Date.now()-(FX.t||0)<432e5)return false;
 for(const u of['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.min.json','https://latest.currency-api.pages.dev/v1/currencies/inr.min.json'])try{const j=await getJ(u);if(!j||!j.inr||!(j.inr.usd>0))continue;const r={};for(const k in GD.fx.r)r[k]=j.inr[k.toLowerCase()]||GD.fx.r[k];FX={d:j.date,r,t:Date.now()};try{localStorage.setItem('atlas-fx',JSON.stringify(FX))}catch(e){}return true}catch(e){}
 return false}
const num=(v,cur)=>{if(!isFinite(v))return'';const d=v>=100?0:v>=1?2:v>=.01?3:5;return v.toLocaleString(cur==='INR'?'en-IN':'en-US',{maximumFractionDigits:d})};
const parseN=s=>{const v=parseFloat(String(s).replace(/[^\d.]/g,''));return isFinite(v)?v:0};
function moneyUI(el,iso){const c=GD.C[iso],cs=(c.$||[]).filter(x=>x!=='INR');if(!cs.length){el.innerHTML='';return}
 let cu=cs[0];const draw=()=>{const R=rates(),r=R.r[cu],[nm,s]=GD.M[cu];const one=1/r;   // rupees for one unit
  const steps=one<.05?[1000,10000,50000,100000]:one<2?[100,500,1000,5000]:one<30?[10,50,100,500]:[1,5,20,100];
  const old=Math.floor((Date.now()-new Date(R.d+'T00:00').getTime())/864e5);
  el.innerHTML=`${cs.length>1?seg('axcu',cs.map(x=>[x,esc(GD.M[x][0])]),cu):''}<div class="ax-cv"><label>Indian rupees<input id="axa" inputmode="decimal" value="1,000" autocomplete="off"></label><i>${ic('swap')}</i><label>${esc(nm)} (${esc(cu)})<input id="axb" inputmode="decimal" value="${num(1000*r,cu)}" autocomplete="off"></label></div>
  <div class="ax-qk">${steps.map(v=>`<span>${esc(s)}${s.length>1?' ':''}${num(v,cu)}<b>₹${num(v*one,'INR')}</b></span>`).join('')}</div>
  <p class="fine">Mid-market rate of ${A.safeDate(R.d)}${old>2?`, ${old} days old. It updates when you are online`:''}. Cards and exchange counters give you a few percent less.</p>`;
  const a=$('axa'),b=$('axb');a.oninput=()=>{b.value=num(parseN(a.value)*r,cu)};b.oninput=()=>{a.value=num(parseN(b.value)/r,'INR')};[a,b].forEach(x=>x.onfocus=()=>x.select());
  const k=$('axcu');if(k)k.onclick=e=>{const t=e.target.closest('[data-v]');if(t){cu=t.dataset.v;draw()}}};
 draw();freshRates().then(ok=>{if(ok&&el.isConnected&&document.activeElement!==$('axa')&&document.activeElement!==$('axb'))draw()})}

/* ================= plugs ================= */
const PIN={A:'<path d="M24 23v14M40 23v14"/>',B:'<path d="M23 20v13M41 20v13"/><circle cx="32" cy="43" r="4"/>',C:'<circle cx="23" cy="32" r="3"/><circle cx="41" cy="32" r="3"/>',D:'<circle cx="32" cy="21" r="5"/><circle cx="22" cy="40" r="3.6"/><circle cx="42" cy="40" r="3.6"/>',
 E:'<circle cx="23" cy="35" r="3.4"/><circle cx="41" cy="35" r="3.4"/><circle cx="32" cy="22" r="2.6" fill="currentColor"/>',F:'<circle cx="23" cy="32" r="3.4"/><circle cx="41" cy="32" r="3.4"/><path d="M28 13v5h8v-5M28 51v-5h8v5"/>',G:'<path d="M32 17v11" stroke-width="6"/><path d="M18 41h9M37 41h9" stroke-width="6"/>',H:'<circle cx="22" cy="25" r="3.4"/><circle cx="42" cy="25" r="3.4"/><circle cx="32" cy="42" r="3.4"/>',
 I:'<path d="m21 22-5 9M43 22l5 9M32 37v10"/>',J:'<circle cx="22" cy="30" r="3.2"/><circle cx="42" cy="30" r="3.2"/><circle cx="32" cy="38" r="3.2"/>',K:'<circle cx="23" cy="27" r="3.4"/><circle cx="41" cy="27" r="3.4"/><path d="M26 39h12a6 6 0 0 1-12 0z"/>',L:'<circle cx="18" cy="32" r="3.2"/><circle cx="32" cy="32" r="3.2"/><circle cx="46" cy="32" r="3.2"/>',M:'<circle cx="32" cy="20" r="6.4"/><circle cx="21" cy="41" r="4.8"/><circle cx="43" cy="41" r="4.8"/>',N:'<circle cx="21" cy="29" r="3.2"/><circle cx="43" cy="29" r="3.2"/><circle cx="32" cy="36" r="3.2"/>',O:'<circle cx="23" cy="26" r="3.4"/><circle cx="41" cy="26" r="3.4"/><circle cx="32" cy="42" r="4"/>'};
const plug=(t,fit)=>`<figure class="${fit?'fit':''}"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect class="f" x="4" y="4" width="56" height="56" rx="${'CEFK'.includes(t)?28:14}" stroke-width="2" opacity=".55"/>${PIN[t]}</svg>Type ${t}</figure>`;
function plugWord(c){const p=c.p,own=/D/.test(p),two=/[CEFJKLNO]/.test(p);
 if(own&&!p.includes('G'))return['Your Indian plugs fit.','Both two-pin and three-pin plugs work in most sockets.'];
 if(own)return['Carry an adapter to be safe.','Older sockets take Indian plugs, newer ones are type G.'];
 if(two)return['Two-pin chargers usually fit.',`For a three-pin Indian plug you need an adapter for type ${[...p].filter(x=>x!=='C').join(' or ')||'C'}.`];
 if(p.includes('M')&&!p.includes('G'))return['Carry an adapter.','Only the large 16-amp Indian plug fits these sockets, so phone chargers need an adapter for type M.'];
 return['You need an adapter.',`Indian plugs do not fit. Pick one for type ${[...p].join(' or ')}.`]}
const voltWord=v=>/^1/.test(v)?`Mains is ${v} volts, against 230 in India. Phone and laptop chargers marked 100–240V are fine. Hair dryers, irons and kettles from home are not.`:`Mains is ${v} volts, close enough to India's 230 for your devices.`;

/* ================= time ================= */
const tzOff=(z,d=new Date())=>{try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(d).map(x=>[x.type,+x.value]));return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(d/6e4)*6e4)/6e4)}catch(e){return null}};
const clock=z=>{try{return new Date().toLocaleString('en-GB',{timeZone:z,weekday:'short',hour:'numeric',minute:'2-digit',hour12:true})}catch(e){return''}};
const gap=z=>{const a=tzOff(z);if(a===null)return'';const d=a-330;if(!d)return'same time as India';const m=Math.abs(d),h=Math.floor(m/60),r=m%60;return`${h?h+' h ':''}${r?r+' min ':''}${d>0?'ahead of':'behind'} India`};

/* ================= phrases ================= */
const EN=['Hello','Thank you','Please','Yes','No','Sorry, excuse me','How much is it?','Where is the toilet?','The bill, please','Water','Help!','Do you speak English?'];
const word=x=>x&&typeof x==='object'?x:{s:x,r:''};
let voices=[];const loadV=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};if('speechSynthesis'in window){loadV();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',loadV)}
const voiceFor=t=>{if(!t)return null;const n=x=>x.replace('_','-').toLowerCase(),b=t.toLowerCase(),l=b.split('-')[0];return voices.find(v=>n(v.lang)===b)||voices.find(v=>n(v.lang).split('-')[0]===l||(l==='nb'&&n(v.lang).startsWith('no')))||null};
function say(text,t,btn){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/\s*\([^)]*\)/g,'').split(' / ')[0]);const v=voiceFor(t);u.lang=t;if(v)u.voice=v;u.rate=.85;btn.classList.add('on');u.onend=u.onerror=()=>btn.classList.remove('on');speechSynthesis.speak(u)}catch(e){btn.classList.remove('on')}}
function showBig(en,w,rtl){let d=$('axbig');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog class="ax-big" id="axbig" aria-label="Phrase in large letters"></dialog>');d=$('axbig')}
 d.innerHTML=`<small>${esc(en)}</small><b${rtl?' dir="rtl"':''}>${esc(w.s)}</b>${w.r?`<span>${esc(w.r)}</span>`:''}<button type="button">Close</button>`;d.onclick=()=>d.close();d.showModal()}
function phraseUI(el,langs){let cur=langs[0];const draw=()=>{const L=GD.L[cur],v=voiceFor(L.t),rtl=/^(ar|ary|arz|he|fa|ur|dv)$/.test(cur);
  el.innerHTML=`${langs.length>1?seg('axlg',langs.map(k=>[k,esc(GD.L[k].n)]),cur):`<p style="margin:-4px 0 6px"><b>${esc(L.n)}</b></p>`}
  <ul class="ax-ph">${L.w.map((x,i)=>{x=word(x);return x.s?`<li><button class="t" type="button" data-i="${i}" aria-label="Show ${esc(EN[i])} in large letters"><small>${EN[i]}</small><span class="s"${rtl?' dir="rtl" style="text-align:left"':''}>${esc(x.s)}</span>${x.r?`<span class="r">${esc(x.r)}</span>`:''}</button>${v?`<button class="v" type="button" data-s="${i}" aria-label="Say ${esc(EN[i])}">${ic('volume')}</button>`:''}</li>`:''}).join('')}</ul>
  <p class="fine">Tap a phrase to show it large.${v?'':' This phone has no voice for this language.'} Not checked by a native speaker, so expect small slips.</p>`;
  const k=$('axlg');if(k)k.onclick=e=>{const t=e.target.closest('[data-v]');if(t){cur=t.dataset.v;draw()}};
  el.querySelector('.ax-ph').onclick=e=>{const s=e.target.closest('[data-s]');if(s){say(word(L.w[+s.dataset.s]).s,L.t,s);return}const t=e.target.closest('[data-i]');if(t)showBig(EN[+t.dataset.i],word(L.w[+t.dataset.i]),rtl)}};draw()}

/* ================= country guide ================= */
let gTick=0,gIso='',gSt='';
function openGuide(iso,state){const d=A.pxDlg('axg','Country guide');gIso=iso||'';gSt=state||'';$('axgb').innerHTML='<div class="px-load"><i></i>Opening the guide…</div>';A.pxOpen(d);
 load().then(()=>gIso?guideUI():guideList('')).catch(()=>{$('axgb').innerHTML='<div class="px-empty">The guide could not load. Connect once and it stays on this device.</div>'});
 d.onclose=()=>{clearInterval(gTick);try{speechSynthesis.cancel()}catch(e){}}}
function guideList(q){const b=$('axgb');clearInterval(gTick);$('axgh').textContent='Country guide';const T=new Set(A.trips().flatMap(t=>(t.p||[]).map(k=>A.PK.get(k)).filter(Boolean).map(p=>p.iso)));const W=new Set(),n=new Map();
 A.P.forEach(p=>{n.set(p.iso,(n.get(p.iso)||0)+1);if(A.marks[A.K(p)]==='w')W.add(p.iso)});
 const all=[...n.keys()].filter(i=>GD.C[i]).map(i=>[i,name(i)]).sort((a,b)=>a[1].localeCompare(b[1]));
 b.innerHTML=`<p class="px-lede">Money, emergency numbers, phrases, plugs, customs and food for ${all.length} countries. Works offline.</p><div class="px-pick"><input id="axgq" type="search" placeholder="Search a country" aria-label="Search a country" autocomplete="off" value="${esc(q)}"></div><div id="axgl"></div>`;
 const row=([i,nm])=>`<button class="px-row" type="button" data-iso="${i}"><span style="font-size:26px">${A.flagFor(i)}</span><span><b>${esc(nm)}</b><small>${esc([GD.C[i].k,(GD.C[i].l||[]).slice(0,2).map(l=>GD.L[l].n).join(', ')||'English'].filter(Boolean).join(' · '))}</small></span>${ic('chevron-right')}</button>`;
 const fill=()=>{const s=$('axgq').value.trim().toLowerCase();const L=s?all.filter(x=>x[1].toLowerCase().includes(s)||x[0].toLowerCase()===s):all;const top=s?[]:all.filter(x=>T.has(x[0])),w=s?[]:all.filter(x=>W.has(x[0])&&!T.has(x[0]));
  $('axgl').innerHTML=(top.length?`<h3 class="px-h">On your trips</h3>${top.map(row).join('')}`:'')+(w.length?`<h3 class="px-h">You want to go</h3>${w.map(row).join('')}`:'')+(top.length||w.length?'<h3 class="px-h">All countries</h3>':'')+(L.map(row).join('')||'<div class="px-empty">No country by that name.</div>')};fill();
 $('axgq').oninput=fill;$('axgl').onclick=e=>{const r=e.target.closest('[data-iso]');if(r){gIso=r.dataset.iso;gSt='';guideUI();$('axg').scrollTop=0}}}
function guideUI(){const iso=gIso,c=GD.C[iso],b=$('axgb');if(!c){guideList('');return}const inn=iso==='IN',T=c.t||GD.R[c.r],lg=inn?[...new Set([...(GD.S[gSt]||[]),...(gSt?[]:[]),'hi'])]:c.l||[];const r=A.risk(iso),vs=A.VISA[iso];
 $('axgh').textContent='Country guide';
 const secs=[inn?null:['mon','Money'],c.e||c.q?['eme','Emergency']:null,lg.length?['phr','Phrases']:null,T?['cus','Customs']:null,c.p?['plu','Plugs']:null,['eat','Food'],['fac','Facts']].filter(Boolean);
 b.innerHTML=`<button class="link tback" id="axgk" type="button">${ic('chevron-left')}All countries</button>
 <div class="ax-h"><span class="fl">${A.flagFor(iso)}</span><div><b>${esc(name(iso))}</b><small>${c.k?esc(c.k)+' · ':''}<span id="axgc"></span></small></div></div>
 ${r||vs?`<div class="px-tags">${A.riskTag(iso)}${vs?`<span class="px-tag ${vs==='f'?'g':'y'}">${ic('ticket')}${vs==='f'?'Visa-free for Indians':vs==='a'?'Visa on arrival for Indians':'Online pass for Indians'}</span>`:''}</div>`:''}
 <div class="ax-nav" id="axgn">${secs.map(s=>`<button type="button" data-s="${s[0]}">${s[1]}</button>`).join('')}</div>
 ${inn?`<div class="ax-c"><h4>${ic('map-pinned')}State or territory</h4><select class="hsel" id="axst" aria-label="State or territory" style="width:100%"><option value="">All of India</option>${Object.keys(FD.S).sort().map(s=>`<option${s===gSt?' selected':''}>${esc(s)}</option>`).join('')}</select><p>Pick one for its language and dishes.</p></div>`:`<div class="ax-c" id="ax-mon"><h4>${ic('money')}Money</h4><div id="axmon"></div>${T&&T.m?`<p>${esc(T.m)}</p>`:''}</div>`}
 ${c.e||c.q?`<div class="ax-c" id="ax-eme"><h4>${ic('phone')}In an emergency</h4>${c.e?`<div class="ax-em">${(c.e[0]&&c.e[0]===c.e[1]&&c.e[0]===c.e[2]?[['Police, ambulance, fire',c.e[0]]]:[['Police',c.e[0]],['Ambulance',c.e[1]],['Fire',c.e[2]]]).concat(c.tp?[['Tourist police',c.tp]]:[]).map(([l,n])=>{if(!n)return`<div><span>${l}</span><b>Ask locally</b></div>`;const f=(n.match(/\+?\(?\+?\d[\d\-) ]*\d/)||[''])[0].replace(/[^\d+]/g,'');return`<a href="tel:${f}" class="${n.length>7?'lg':''}"><span>${l}</span><b>${esc(n)}</b></a>`}).join('')}</div>`:''}
  ${c.q?`<p class="px-tag y" style="margin-top:12px;color:var(--gold)">${ic('alert')}Sources differ here, so check these on arrival</p>`:''}
  ${inn?'':`<p><a class="link" style="color:var(--ink)" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Embassy or High Commission of India, '+name(iso))}" target="_blank" rel="noopener">Find the Indian embassy on the map</a></p>`}<p class="fine">Tap to call. Numbers from Wikipedia, compared with two other lists on ${A.safeDate(GD.asof)}.</p></div>`:''}
 ${lg.length?`<div class="ax-c" id="ax-phr"><h4>${ic('speech')}Useful phrases</h4><div id="axphr"></div></div>`:''}
 ${T?`<div class="ax-c" id="ax-cus"><h4>${ic('hand')}Customs and tipping</h4><ul class="ax-li">${T.c.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p><b>Tipping.</b> ${esc(T.t)}</p>${c.t?'':'<p class="fine">Advice for the region, not this country alone.</p>'}</div>`:''}
 ${c.p?`<div class="ax-c" id="ax-plu"><h4>${ic('plug')}Plugs and power</h4><div class="ax-pl">${[...c.p].map(t=>plug(t,(inn?'CDM':'CD').includes(t))).join('')}</div>${inn?`<p>Mains is 230 volts, 50 Hz.</p>`:`<p><b>${plugWord(c)[0]}</b> ${esc(plugWord(c)[1])}</p><p>${esc(voltWord(c.v))}</p>`}</div>`:''}
 <div class="ax-c" id="ax-eat"><h4>${ic('utensils-crossed')}What to eat</h4><div id="axeat"></div></div>
 <div class="ax-c" id="ax-fac"><h4>${ic('guide')}Good to know</h4><div class="ax-f2"><div><span>Drives on the</span><b>${c.d==='L'?'Left'+(inn?'':', like India'):'Right'}</b></div>${c.cc?`<div><span>Calling code</span><b>${esc(c.cc)}</b></div>`:''}${c.ln?`<div><span>Official languages</span><b>${esc(c.ln.join(', '))}</b></div>`:''}<div><span>Water</span><b>${c.w?'Tap water is usually safe':'Drink sealed or filtered water'}</b></div></div>${c.zz?'<p>This country has more than one time zone. The time above is for the capital or largest city.</p>':''}
  <div class="px-acts" style="margin-top:14px"><button class="btn pri" id="axpl" type="button">${ic('arrow-down')}See its places</button></div></div>`;
 $('axg').style.setProperty('--shh',$('axg').querySelector('.sh').offsetHeight-1+'px');const tick=()=>{const e=$('axgc');if(e)e.textContent=c.z?`${clock(c.z)} there${inn?'':', '+gap(c.z)}`:''};tick();clearInterval(gTick);gTick=setInterval(tick,2e4);
 if(!inn)moneyUI($('axmon'),iso);if(lg.length)phraseUI($('axphr'),lg);dishBox($('axeat'),iso,gSt,6);
 $('axgk').onclick=()=>{gIso='';guideList('');$('axg').scrollTop=0};$('axgn').onclick=e=>{const s=e.target.closest('[data-s]');if(s)$('ax-'+s.dataset.s).scrollIntoView({behavior:A.reduceMotion()?'auto':'smooth',block:'start'})};
 if(inn)$('axst').onchange=e=>{const y=$('axg').scrollTop;gSt=e.target.value;guideUI();$('axg').scrollTop=y};
 $('axpl').onclick=()=>{dlgClose();A.showCountry(iso,gSt)}}

/* ================= food ================= */
const eKey=(iso,st,n)=>'e|'+(iso==='IN'&&st?'IN-'+st:iso)+'|'+n;
const dishes=(iso,st)=>iso==='IN'&&st?FD.S[st]||[]:FD.C[iso]||[];
const KW={v:'Vegetarian',e:'Has egg',n:'Meat or fish'};
const vg=k=>`<i class="vg ${k[0]==='v'?'':k[0]}" role="img" aria-label="${KW[k[0]]}" title="${KW[k[0]]}"></i>`;
const dishRow=(iso,st,d)=>{const k=eKey(iso,st,d[0]),on=!!A.xGet(k),q=d[0]+' '+(st||name(iso))+' food';return`<div class="ax-ds"><button class="ck" type="button" data-e="${esc(k)}" aria-pressed="${on}" aria-label="${esc(d[0])}: ${on?'tried':'mark as tried'}">${ic('check')}</button><div><b>${vg(d[1])}${esc(d[0])}</b><p>${esc(d[2])}</p></div><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}" target="_blank" rel="noopener" aria-label="Pictures of ${esc(d[0])}">${ic('camera')}</a></div>`};
const tick=(e,after)=>{const b=e.target.closest('[data-e]');if(!b)return false;const on=b.getAttribute('aria-pressed')!=='true';A.xSet(b.dataset.e,on?1:null);b.setAttribute('aria-pressed',on);buzz();if(after)after();return true};
function dishBox(el,iso,st,n){const L=dishes(iso,st);if(!L.length){el.innerHTML='<p>No dishes listed here yet.</p>';return}
 const head=()=>{const t=L.filter(d=>A.xGet(eKey(iso,st,d[0]))).length;const h=el.querySelector('.dn');if(h)h.textContent=t?`${t} of ${L.length} tried`:'Tick what you have tried'};
 el.innerHTML=`<p class="dn" style="margin:-4px 0 4px"></p>${L.slice(0,n).map(d=>dishRow(iso,st,d)).join('')}<div class="px-acts" style="margin-top:8px"><button class="btn" type="button" data-all>${L.length>n?`All ${L.length} dishes`:'More about this food'}</button></div>`;head();
 el.onclick=e=>{if(tick(e,head))return;if(e.target.closest('[data-all]'))openFood(iso,st)}}
let fIso='',fSt='',fK='all',fTab='c';
function openFood(iso,st){fIso=iso||'';fSt=st||'';fK='all';if(iso)fTab=iso==='IN'?'s':'c';const d=A.pxDlg('axf','What to eat');$('axfb').innerHTML='<div class="px-load"><i></i>Setting the table…</div>';A.pxOpen(d);
 load().then(()=>{fIso?foodOne():foodList();d.scrollTop=0}).catch(()=>{$('axfb').innerHTML='<div class="px-empty">The dishes could not load. Connect once and they stay on this device.</div>'})}
function foodStats(){const by=new Map();let n=0;for(const k of A.xKeys('e|')){const c=k.split('|')[1];by.set(c,(by.get(c)||0)+1);n++}return{by,n}}
function foodList(){const b=$('axfb'),S=foodStats(),tot=[...Object.values(FD.C),...Object.values(FD.S)].reduce((a,x)=>a+x.length,0);
 const have=new Set(A.P.map(p=>p.iso));const been=new Set(A.P.filter(p=>A.marks[A.K(p)]==='b').map(p=>p.iso));
 const rows=(fTab==='c'?Object.keys(FD.C).filter(i=>have.has(i)).map(i=>[i,'',name(i),A.flagFor(i),FD.C[i].length,S.by.get(i)||0,been.has(i)]):Object.keys(FD.S).map(s=>['IN',s,s,'',FD.S[s].length,S.by.get('IN-'+s)||0,0])).sort((a,x)=>x[5]-a[5]||x[6]-a[6]||a[2].localeCompare(x[2]));
 b.innerHTML=`<div class="px-big"><b>${S.n}</b><span>of ${tot.toLocaleString()} dishes tried</span></div><div class="px-bar"><i style="width:${Math.max(S.n?1.5:0,S.n/tot*100)}%"></i></div>
 <div style="height:8px"></div>${seg('axft',[['c','Countries'],['s','States of India']],fTab)}<div class="px-pick"><input id="axfq" type="search" placeholder="Search a dish or place" aria-label="Search a dish or place" autocomplete="off"></div><div id="axfl"></div><p class="ax-fine">Green is usually vegetarian, yellow has egg, and red has meat or fish. Stock, fish sauce and lard hide in many dishes, so always ask.</p>`;
 const row=r=>`<button class="px-row" type="button" data-iso="${r[0]}" data-st="${esc(r[1])}">${r[3]?`<span style="font-size:26px">${r[3]}</span>`:`<span class="cic" style="--tc:#e8b04a">${ic('utensils-crossed')}</span>`}<span><b>${esc(r[2])}</b><small>${r[5]?`${r[5]} of ${r[4]} tried`:`${r[4]} dishes`}</small></span>${ic('chevron-right')}</button>`;
 const fill=()=>{const q=$('axfq').value.trim().toLowerCase();if(q.length<2){$('axfl').innerHTML=rows.map(row).join('');return}
  const hit=[];for(const[i,L]of Object.entries(FD.C))if(have.has(i))L.forEach(d=>{if((d[0]+' '+d[2]).toLowerCase().includes(q))hit.push([i,'',d])});for(const[s,L]of Object.entries(FD.S))L.forEach(d=>{if((d[0]+' '+d[2]).toLowerCase().includes(q))hit.push(['IN',s,d])});
  const pl=[...Object.keys(FD.C).filter(i=>have.has(i)).map(i=>['c',i,'',name(i)]),...Object.keys(FD.S).map(s=>['s','IN',s,s])].filter(x=>x[3].toLowerCase().includes(q)).slice(0,6);
  hit.sort((a,x)=>x[2][0].toLowerCase().includes(q)-a[2][0].toLowerCase().includes(q));
  $('axfl').innerHTML=pl.map(x=>row([x[1],x[2],x[3],x[2]?'':A.flagFor(x[1]),dishes(x[1],x[2]).length,0])).join('')+hit.slice(0,40).map(([i,s,d])=>`<p class="ax-fine" style="margin:12px 0 4px">${esc(s||name(i))}</p>${dishRow(i,s,d)}`).join('')||'<div class="px-empty">Nothing by that name.</div>'};
 fill();$('axfq').oninput=fill;$('axft').onclick=e=>{const t=e.target.closest('[data-v]');if(t){fTab=t.dataset.v;foodList()}};
 $('axfl').onclick=e=>{if(tick(e))return;const r=e.target.closest('[data-iso]');if(r){fIso=r.dataset.iso;fSt=r.dataset.st;fK='all';foodOne();$('axf').scrollTop=0}}}
function foodOne(){const b=$('axfb'),L=dishes(fIso,fSt),nm=fSt||name(fIso);const F={all:()=>1,v:d=>d[1][0]==='v',m:d=>d[1][0]==='n',s:d=>/[sd]/.test(d[1][1]||''),u:d=>!A.xGet(eKey(fIso,fSt,d[0]))};
 const S=L.filter(F[fK]),t=L.filter(d=>A.xGet(eKey(fIso,fSt,d[0]))).length;
 b.innerHTML=`<button class="link tback" id="axfk" type="button">${ic('chevron-left')}All dishes</button><div class="ax-h"><span class="fl">${A.flagFor(fIso)}</span><div><b>${esc(nm)}</b><small id="axfn">${t} of ${L.length} tried</small></div></div>
 ${seg('axff',[['all','All'],['v','Vegetarian'],['m','Meat or fish'],['s','Sweets and drinks'],['u','Not tried yet']],fK)}<div class="ax-c" id="axfd" style="padding-block:6px">${S.map(d=>dishRow(fIso,fSt,d)).join('')||'<p style="padding:10px 0">Nothing here with that filter.</p>'}</div>
 ${fIso==='IN'&&!fSt?'<p class="px-sub">Each state has its own list, under “States of India”.</p>':''}<div class="px-acts"><a class="btn" style="text-decoration:none;color:inherit" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((fIso==='IN'?'local food ':'traditional '+nm+' food ')+'near me')}" target="_blank" rel="noopener">${ic('map-pinned')}Find it near me</a></div>
 <p class="ax-fine">Green is usually vegetarian, yellow has egg, and red has meat or fish. Stock, fish sauce and lard hide in many dishes, so always ask.</p>`;
 $('axfk').onclick=()=>{fIso='';foodList();$('axf').scrollTop=0};$('axff').onclick=e=>{const x=e.target.closest('[data-v]');if(x){fK=x.dataset.v;foodOne()}};
 $('axfd').onclick=e=>tick(e,()=>{$('axfn').textContent=`${L.filter(d=>A.xGet(eKey(fIso,fSt,d[0]))).length} of ${L.length} tried`})}

/* ================= weather (Open-Meteo, free, no key) ================= */
let WXC={};try{WXC=JSON.parse(localStorage.getItem('atlas-wx')||'{}')}catch(e){}
const wxSave=()=>{const k=Object.keys(WXC).sort((a,b)=>WXC[a].t-WXC[b].t);while(k.length>40)delete WXC[k.shift()];try{localStorage.setItem('atlas-wx',JSON.stringify(WXC))}catch(e){try{localStorage.removeItem('atlas-wx')}catch(_){}}};
const wIcon=(c,day=1)=>c<=1?(day?'w-sun':'w-moon'):c===2?'w-part':c===3?'w-cloud':c<=48?'w-fog':c<=67||(c>=80&&c<=82)?'w-rain':c<=77||c===85||c===86?'w-snow':'w-storm';
const wText=c=>c===0?'Clear sky':c===1?'Mostly clear':c===2?'Partly cloudy':c===3?'Overcast':c<=48?'Fog':c<=57?'Drizzle':c<=67?'Rain':c<=77?'Snow':c<=82?'Showers':c<=86?'Snow showers':'Thunderstorms';
const DAILY='weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,sunrise,sunset,uv_index_max,wind_speed_10m_max';
const inflight=new Map();
async function wx(ll,long){const k=ll[0].toFixed(2)+','+ll[1].toFixed(2)+(long?',16':''),c=WXC[k];if(c&&Date.now()-c.t<36e5)return c;if(inflight.has(k))return inflight.get(k);
 const go=(async()=>{const base=`latitude=${ll[0].toFixed(3)}&longitude=${ll[1].toFixed(3)}&timezone=auto`;
  const u=`https://api.open-meteo.com/v1/forecast?${base}&daily=${DAILY}&forecast_days=${long?16:7}`+(long?'':'&current=temperature_2m,apparent_temperature,weather_code,is_day,relative_humidity_2m&hourly=temperature_2m,precipitation_probability');
  try{const[r,q]=await Promise.all([getJ(u),long?null:getJ(`https://air-quality-api.open-meteo.com/v1/air-quality?${base}&current=us_aqi`).catch(()=>null)]);if(!r.daily||!r.daily.time)throw new Error('no forecast');
   const v={t:Date.now(),o:r.utc_offset_seconds||0,d:r.daily,n:r.current||null,h:r.hourly?{t:r.hourly.temperature_2m.map(x=>x==null?null:Math.round(x)),p:r.hourly.precipitation_probability}:null,a:q&&q.current?q.current.us_aqi:null};WXC[k]=v;wxSave();return v}
  catch(e){if(c&&Date.now()-c.t<2592e5)return Object.assign({},c,{old:true});throw e}finally{inflight.delete(k)}})();inflight.set(k,go);return go}
const hm=s=>{const[h,m]=s.slice(11,16).split(':').map(Number);return`${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'am':'pm'}`};
const shift=(s,min)=>{const d=new Date(s+':00Z');d.setUTCMinutes(d.getUTCMinutes()+min);return d.toISOString().slice(0,16)};
const aqiW=a=>a<=50?['Good air','#6fd3a6']:a<=100?['Moderate air','#e9c46a']:a<=150?['Poor for sensitive people','#f2a65e']:a<=200?['Unhealthy air','#ff7a5c']:a<=300?['Very unhealthy air','#d678c8']:['Hazardous air','#ff5d6e'];
const uvW=u=>u<3?'low':u<6?'moderate':u<8?'high':u<11?'very high':'extreme';
/* sunrise and sunset for any date, from the sun's position (for days beyond the forecast) */
function sun(ll,date,off){const r=Math.PI/180,N=Math.floor((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(date.getFullYear(),0,0))/864e5),B=2*Math.PI*(N-81)/364,eq=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=23.45*r*Math.sin(2*Math.PI*(284+N)/365);
 const x=(Math.sin(-.833*r)-Math.sin(ll[0]*r)*Math.sin(dec))/(Math.cos(ll[0]*r)*Math.cos(dec));if(x>1)return'dark';if(x<-1)return'light';const H=Math.acos(x)/r*4,noon=720-4*ll[1]-eq+off;const f=m=>{m=((Math.round(m)%1440)+1440)%1440;return`2000-01-01T${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`};return[f(noon-H),f(noon+H)]}
function hourSVG(v,i,isToday,nowH){const T=v.h.t.slice(i*24,i*24+24),Q=v.h.p.slice(i*24,i*24+24);if(T.length<24||T.some(x=>x==null))return'';const W=340,H=96,lo=Math.min(...T),hi=Math.max(...T),y=t=>26+(hi===lo?18:(hi-t)/(hi-lo)*36),x=h=>8+h*(W-16)/23;
 const pts=T.map((t,h)=>[x(h),y(t)]);let s=`<svg class="hr" viewBox="0 0 ${W} ${H}" role="img" aria-label="From ${lo} to ${hi} degrees through the day">`;
 Q.forEach((q,h)=>{if(q>=10)s+=`<rect x="${x(h)-5}" y="${80-q*.42}" width="10" height="${q*.42}" rx="2.5" fill="#7fbdf2" opacity="${.18+q/190}"/>`});
 s+=`<polyline points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#ffd98f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
 const mark=new Set([T.indexOf(hi),T.indexOf(lo)]);mark.forEach(h=>{s+=`<circle cx="${x(h)}" cy="${y(T[h])}" r="3.4" fill="#fff"/><text x="${Math.min(W-14,Math.max(14,x(h)))}" y="${y(T[h])-8}" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">${T[h]}°</text>`});
 if(isToday)s+=`<line x1="${x(nowH)}" x2="${x(nowH)}" y1="16" y2="80" stroke="#fff" stroke-dasharray="2 3" opacity=".6"/>`;
 [0,6,12,18].forEach(h=>{s+=`<text x="${x(h)}" y="93" text-anchor="${h?'middle':'start'}" font-size="11" fill="#aab4c1">${h%12||12} ${h<12?'am':'pm'}</text>`});return s+'</svg>'}
function wxCard(el,p){const[ll,ex]=A.llOf(p);if(!ll){el.innerHTML='';return}el.innerHTML='<div class="px-load"><i></i>Checking the sky…</div>';
 wx(ll).then(v=>{if(!el.isConnected||A.cur!==p)return;let pick=0;const d=v.d,n=v.n,local=new Date(Date.now()+v.o*1e3),today=local.toISOString().slice(0,10);const first=Math.max(0,d.time.indexOf(today));pick=first;
  const draw=()=>{const i=pick,isT=d.time[i]===today,wet=d.precipitation_probability_max[i]>=60,hot=n&&n.temperature_2m>=31;const cls=n&&!n.is_day?'ngt':wet?'wet':hot?'hot':'';
   el.innerHTML=`<div class="wx ${cls}">${n&&!v.old?`<div class="now">${ic(wIcon(n.weather_code,n.is_day))}<b>${Math.round(n.temperature_2m)}°</b><div>${wText(n.weather_code)}<small>Feels like ${Math.round(n.apparent_temperature)}°${ex?'':', at the centre of '+esc(p.co)}</small>${v.a!=null?`<small><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${aqiW(v.a)[1]};margin-right:6px"></i>${aqiW(v.a)[0]}, AQI ${Math.round(v.a)}</small>`:''}</div></div>`:`<div style="font:400 24px/1 'Instrument Serif',serif">Forecast${v.old?' from '+Math.max(1,Math.round((Date.now()-v.t)/36e5))+' h ago':''}</div>`}
   <div class="dy" role="group" aria-label="Seven day forecast">${d.time.map((t,j)=>{const D=new Date(t+'T12:00');return`<button type="button" data-d="${j}" aria-pressed="${j===i}" aria-label="${D.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}: ${wText(d.weather_code[j])}, ${Math.round(d.temperature_2m_max[j])} to ${Math.round(d.temperature_2m_min[j])} degrees">${t===today?'Today':D.toLocaleDateString('en-GB',{weekday:'short'})}${ic(wIcon(d.weather_code[j]))}<b>${Math.round(d.temperature_2m_max[j])}°</b><em>${Math.round(d.temperature_2m_min[j])}°</em><i>${d.precipitation_probability_max[j]>=10?d.precipitation_probability_max[j]+'%':''}</i></button>`}).join('')}</div>
   ${v.h?hourSVG(v,i,isT,local.getUTCHours()):''}
   <div class="fx"><span>${ic('sunrise')}Sunrise <b>${d.sunrise[i]?hm(d.sunrise[i]):'none'}</b></span><span>${ic('sunset')}Sunset <b>${d.sunset[i]?hm(d.sunset[i]):'none'}</b></span><span>${ic('sun')}UV <b>${d.uv_index_max[i]!=null?Math.round(d.uv_index_max[i])+', '+uvW(d.uv_index_max[i]):'–'}</b></span><span>${ic('wind')}Wind <b>${Math.round(d.wind_speed_10m_max[i])} km/h</b></span>${d.sunset[i]?`<span style="grid-column:1/-1">${ic('camera')}<span style="display:block">Golden light until <b>${hm(shift(d.sunrise[i],50))}</b>, then from <b>${hm(shift(d.sunset[i],-50))}</b></span></span>`:''}</div>
   <p class="fine">Local times. Blue bars show the chance of rain. <a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a></p></div>`;
   el.querySelector('.dy').onclick=e=>{const b=e.target.closest('[data-d]');if(b){pick=+b.dataset.d;buzz();draw();const f=el.querySelector(`[data-d="${pick}"]`);f&&f.focus({preventScroll:true})}}};draw()})
 .catch(()=>{if(!el.isConnected)return;el.innerHTML=`<button class="btn" type="button" style="width:100%;margin-bottom:16px">${ic('w-cloud')}${navigator.onLine?'Weather did not load. Try again':'You are offline. Try the weather again'}</button>`;el.firstChild.onclick=()=>wxCard(el,p)})}
/* one line of weather under each day of a trip */
async function tripWx(t,days){const box=document.querySelector('#tpb .tdays');if(!box)return;const kids=[...box.children],start=A.parseDay(t.d);if(!start&&!(t.m>=0))return;const today=new Date();today.setHours(0,0,0,0);let used='';
 const note=document.createElement('p');note.className='ax-fine';note.style.margin='0 0 12px';let nF=0,nC=0,fail=0;
 await Promise.all(days.map(async(d,i)=>{const x=d.find(y=>y.p),el=kids[i];if(!x||!el)return;const[ll]=A.llOf(x.p);if(!ll)return;const date=start?A.addDays(start,i):null,ahead=date?Math.round((date-today)/864e5):99;let h='';
  const ds=date?date.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):'';
  if(date&&ahead>=0&&ahead<16)try{const v=await wx(ll,true),iso=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`,j=v.d.time.indexOf(iso);if(j>=0&&v.d.temperature_2m_max[j]!=null){nF++;h=`<span><b>${ds}</b></span><span>${ic(wIcon(v.d.weather_code[j]))}${wText(v.d.weather_code[j])}, <b>${Math.round(v.d.temperature_2m_max[j])}°</b> / ${Math.round(v.d.temperature_2m_min[j])}°</span>${v.d.precipitation_probability_max[j]>=10?`<span>${ic('droplets')}${v.d.precipitation_probability_max[j]}%</span>`:''}${v.d.sunrise[j]?`<span>${ic('sunrise')}${hm(v.d.sunrise[j])}</span><span>${ic('sunset')}${hm(v.d.sunset[j])}</span>`:''}`}}catch(e){fail++}
  if(!h){const m=date?date.getMonth():t.m;try{const c=await A.getClim(x.p);nC++;const z=GD&&GD.C[x.p.iso]&&GD.C[x.p.iso].z,off=z&&!GD.C[x.p.iso].zz&&date?tzOff(z,date):null,s=off!=null?sun(ll,date,off):null;h=`${ds?`<span><b>${ds}</b></span>`:''}<span>${ic('thermo')}Usually <b>${Math.round(c.hi[m])}°</b> / ${Math.round(c.lo[m])}° in ${MON[m]}</span><span>${ic('droplets')}${c.rd[m]} rainy days a month</span>${Array.isArray(s)?`<span>${ic('sunrise')}${hm(s[0])}</span><span>${ic('sunset')}${hm(s[1])}</span>`:''}`}catch(e){fail++;if(ds)h=`<span><b>${ds}</b></span>`}}
  if(h&&el.isConnected&&!el.querySelector('.twx')){const w=document.createElement('div');w.className='twx';w.innerHTML=h;const q=el.querySelector('h4');q?q.after(w):el.prepend(w)}}));
 used=[nF?'Forecast for the next 16 days':'',nC?`${nF?'then ':''}averages of the last three years`:''].filter(Boolean).join(', ');
 if(box.isConnected&&!box.previousElementSibling?.classList.contains('ax-wn')&&(used||fail)){note.classList.add('ax-wn');note.innerHTML=used?`Weather: ${used.charAt(0).toLowerCase()+used.slice(1)}. <a style="color:inherit" href="https://open-meteo.com/" target="_blank" rel="noopener">Data by Open-Meteo.com</a>`:'Weather needs a connection.';box.before(note)}}

/* ================= on each place page ================= */
let deck=null;
function placeCards(p){let w=$('axwx');if(!w){const px=$('pxd');if(!px)return;px.insertAdjacentHTML('beforebegin','<div id="axwx"></div>');px.insertAdjacentHTML('afterend','<div id="axpg"></div>');w=$('axwx')}
 if(deck===p&&w.childElementCount)return;deck=p;w.innerHTML='';clearTimeout(placeCards.t);placeCards.t=setTimeout(()=>{if(A.cur===p&&$('dd').open)wxCard(w,p);else deck=null},450);
 const g=$('axpg');g.innerHTML='';load().then(()=>{if(A.cur!==p)return;const c=GD.C[p.iso],st=p.iso==='IN'?p.st||'':'';if(!c)return;const nm=st||name(p.iso);
  const bits=p.iso==='IN'?[['Emergency','112'],['Language',GD.L[(GD.S[st]||['hi'])[0]].n]]:[['Money',c.$?`${1/rates().r[c.$[0]]>=1?`${GD.M[c.$[0]][1]} 1 = ₹${num(1/rates().r[c.$[0]],'INR')}`:`₹1 = ${GD.M[c.$[0]][1]} ${num(rates().r[c.$[0]],c.$[0])}`}`:'Not needed'],['Time',c.z?clock(c.z):'–'],['Emergency',c.e&&c.e[0]?c.e[0]:'Ask locally'],['Plug',c.p?plugWord(c)[0].replace('.',''):'–']];
  g.innerHTML=`<div class="ax-c"><h4>${ic('guide')}${esc(p.iso==='IN'?nm+' guide':name(p.iso)+' guide')}</h4><div class="ax-f2">${bits.map(([l,v])=>`<div><span>${l}</span><b>${esc(v)}</b></div>`).join('')}</div><div class="px-acts" style="margin-top:12px"><button class="btn" type="button" data-g>${ic('speech')}Phrases, customs and more</button></div></div>
  <div class="ax-c"><h4>${ic('utensils-crossed')}What to eat in ${esc(nm)}</h4><div id="axpe"></div></div>`;
  g.querySelector('[data-g]').onclick=()=>openGuide(p.iso,st);dishBox($('axpe'),p.iso,st,3)}).catch(()=>{})}
/* guides for the countries of a trip */
function tripCards(t,ord,days){load().catch(()=>{}).then(()=>tripWx(t,days)).catch(A.reportErr);
 const iso=[...new Set(ord.map(p=>p.iso))],st=[...new Set(ord.filter(p=>p.iso==='IN'&&p.st).map(p=>p.st))];const cal=$('pxcal');if(!cal||$('axtg'))return;
 const L=iso.flatMap(i=>i==='IN'&&st.length?st.map(s=>[i,s]):[[i,'']]);
 cal.insertAdjacentHTML('beforebegin',`<div class="pxx" id="axtg"><h4>${ic('guide')}Guides for this trip</h4><p class="px-sub" style="margin-bottom:10px">Money, phrases, customs, plugs and food.</p>${L.map(([i,s])=>`<button class="px-row" type="button" data-iso="${i}" data-st="${esc(s)}" style="background:var(--s1)"><span style="font-size:24px">${A.flagFor(i)}</span><span><b>${esc(s||A.countryName(i)||i)}</b></span>${ic('chevron-right')}</button>`).join('')}</div>`);
 $('axtg').onclick=e=>{const r=e.target.closest('[data-iso]');if(r)openGuide(r.dataset.iso,r.dataset.st)}}
A.on('place',placeCards);A.on('trip',tripCards);
A.on('hub',()=>[['ax-guide','guide','#7cc4e8','Country guide','Money, phrases, customs, plugs, emergency numbers',()=>openGuide()],['ax-food','utensils-crossed','#f2a65e','What to eat','Dishes of every country and Indian state',()=>openFood()]]);
A.on('changed',()=>{if($('dd').open&&A.cur&&$('axpe')&&FD)dishBox($('axpe'),A.cur.iso,A.cur.iso==='IN'?A.cur.st||'':'',3)});
$('dd').addEventListener('close',()=>{deck=null});
A.ex={openGuide,openFood,load,wx,sun,tzOff,hm,wIcon,wText,moneyUI,plugWord,get GD(){return GD},get FD(){return FD},foodStats,name,eKey,gap};
setTimeout(()=>load().catch(()=>{}),6000);
})();
