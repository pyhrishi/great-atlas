/* The Great Atlas: uniqueness, authenticity and search rules.
   Pure functions only (no page, no network), so the same code runs in the app and in tests. */
(function(root){
'use strict';
const strip=s=>/^[\x00-\x7f]*$/.test(s=String(s))?s.toLowerCase().replace(/['`]/g,''):s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[øØ]/g,'o').replace(/[łŁ]/g,'l').replace(/[đĐð]/g,'d').replace(/[ıİ]/g,'i').replace(/ß/g,'ss').replace(/[æÆ]/g,'ae').replace(/[œŒ]/g,'oe').replace(/[þÞ]/g,'th').toLowerCase().replace(/[’'`ʻʼ]/g,'');
const norm=s=>strip(s).replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();

/* Old and new names, short forms and spellings that mean the same word */
const SAME={mt:'mount',mtn:'mountain',st:'saint',ste:'saint',sta:'santa',ft:'fort',natl:'national',nat:'national',np:'national park',intl:'international',
 centre:'center',harbour:'harbor',grey:'gray',theatre:'theater',colour:'color',jewellery:'jewelry',
 bangalore:'bengaluru',mysore:'mysuru',mangalore:'mangaluru',hubli:'hubballi',belgaum:'belagavi',shimoga:'shivamogga',gulbarga:'kalaburagi',bijapur:'vijayapura',bellary:'ballari',
 bombay:'mumbai',calcutta:'kolkata',madras:'chennai',poona:'pune',baroda:'vadodara',cochin:'kochi',trivandrum:'thiruvananthapuram',calicut:'kozhikode',alleppey:'alappuzha',cannanore:'kannur',quilon:'kollam',trichur:'thrissur',palghat:'palakkad',
 pondicherry:'puducherry',pondy:'puducherry',ooty:'udhagamandalam',ootacamund:'udhagamandalam',tanjore:'thanjavur',trichy:'tiruchirappalli',tuticorin:'thoothukudi',mahabalipuram:'mamallapuram',
 benares:'varanasi',banaras:'varanasi',kashi:'varanasi',allahabad:'prayagraj',gurgaon:'gurugram',simla:'shimla',orissa:'odisha',vizag:'visakhapatnam',coorg:'kodagu',
 saigon:'ho chi minh city',rangoon:'yangon',peking:'beijing',canton:'guangzhou',kiev:'kyiv',kharkov:'kharkiv',lvov:'lviv',odessa:'odesa',bombaim:'mumbai',ceylon:'sri lanka',burma:'myanmar',
 ganges:'ganga',jiuzhai:'jiuzhaigou',machupicchu:'machu picchu'};
const words=s=>{const o=[];for(const w of norm(s).split(' ')){if(!w)continue;const x=Object.prototype.hasOwnProperty.call(SAME,w)?SAME[w]:w;if(x===w||x.indexOf(' ')<0)o.push(x);else o.push(...x.split(' '))}return o};
const ONE=new Map(),one=w=>{let v=ONE.get(w);if(v===undefined){if(ONE.size>250000)ONE.clear();ONE.set(w,v=one0(w))}return v};
const one0=w=>w.length>4&&/ies$/.test(w)?w.slice(0,-3)+'y':w.length>4&&/(ches|shes|sses|xes)$/.test(w)?w.slice(0,-2):w.length>3&&/[^su]s$/.test(w)?w.slice(0,-1):w;
const JOIN=new Set('the a an of and at in on by to de del della delle dei di da do dos das du des la le les el los las il lo al el e y et und van von der den'.split(' '));
/* Words that say what kind of place it is, not which one */
const KIND=new Set('national park lake lac lago fall waterfall cascade beach playa praia plage island isle isla ile isola ko koh pulau old town city village trek trail walk hike circuit route road drive temple wat mandir gompa monastery abbey fort fortress castle chateau castillo palace palacio valley val gorge canyon ruin archaeological site historic historical center mount mountain monte peak hill volcano reserve sanctuary wildlife tiger nature natural forest garden botanical museum cave cavern market bazaar square plaza piazza bridge church cathedral basilica mosque masjid shrine bay gulf river desert dune hot spring glacier pass viewpoint lookout tower gate district quarter area region festival tour experience cruise visit safari base camp great grand'.split(' '));

/* Same-name key: ignores case, accents, word order, joining words, plurals, old names and the country's own name */
const memoize=f=>{const m=new Map();return(a,b)=>{const k=a+'\u0001'+(b||'');let v=m.get(k);if(v===undefined){if(m.size>90000)m.clear();v=f(a,b);m.set(k,v)}return v}};
const coWords=memoize(c=>new Set(words(c||'').map(one)));
const canon=memoize((name,country)=>{const co=coWords(country||'');let w=words(String(name).replace(/\([^)]*\)/g,' ')).filter(x=>!JOIN.has(x)).map(one);
 const w2=w.filter(x=>!co.has(x));if(w2.some(x=>!KIND.has(x)&&x.length>1))w=w2;
 if(!w.length)w=words(name);return [...new Set(w)].sort().join(' ')});
const core=(name,country)=>canon(name,country).split(' ').filter(x=>!KIND.has(x));

/* Edit distance that counts a swapped pair as one slip; stops early past max */
function dist(a,b,max){if(a===b)return 0;if(Math.abs(a.length-b.length)>max)return max+1;let p2=null,p=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const c=[i];let lo=i;for(let j=1;j<=b.length;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));
   if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<lo)lo=v}
  if(lo>max)return max+1;p2=p;p=c}
 return p[b.length]}
const slack=n=>n<5?0:n<8?1:2;

function km(a,b){const r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.min(1,Math.sqrt(x)))}

/* ---------- uniqueness ----------
   rows: [{n,co,iso,t,h,c}], key(row), ver(row) -> {s,title,id,ll,how} or undefined, keep: Set of "loser key" the person chose to keep.
   Returns {merged:[{lose,win,why}], maybe:[{a,b,why}], shared:[{title,list}]}. Nothing is merged on a guess:
   a pair needs the same name, or the same source article plus matching names, or a one-letter spelling slip at the same spot. */
function dupes(rows,key,ver,keep){keep=keep||new Set();ver=ver||(()=>undefined);
 const rank={L:3,I:2,G:1},gone=new Map(),merged=[],maybe=[],seenMaybe=new Set();
 const better=(a,b)=>{const va=ver(a),vb=ver(b),ea=va&&va.how==='name'&&norm(va.title)===norm(a.n)?1:0,eb=vb&&vb.how==='name'&&norm(vb.title)===norm(b.n)?1:0;
  return(rank[b.t]||0)-(rank[a.t]||0)||eb-ea||(b.h||'').length-(a.h||'').length||0};
 const top=r=>{let k=0;while(gone.has(r)&&k++<20)r=gone.get(r);return r};
 const merge=(a,b,why)=>{a=top(a);b=top(b);if(a===b)return;if(keep.has(key(a))||keep.has(key(b)))return;
  const[win,lose]=better(a,b)<=0?[a,b]:[b,a];gone.set(lose,win);merged.push({lose,win,why})};
 const ask=(a,b,why)=>{const id=[key(a),key(b)].sort().join('~');if(seenMaybe.has(id)||top(a)===top(b)||gone.has(a)||gone.has(b))return;seenMaybe.add(id);maybe.push({a,b,why})};
 const by=(f,fn)=>{const m=new Map();for(const r of rows){const k=f(r);if(!k)continue;const g=m.get(k);if(g)g.push(r);else m.set(k,[r])}for(const g of m.values())if(g.length>1)fn(g)};
 // 1. same name
 by(r=>r.iso+'|'+canon(r.n,r.co),g=>{for(let i=1;i<g.length;i++){const a=ver(g[0]),b=ver(g[i]);
   if(a&&b&&a.ll&&b.ll&&a.id!==b.id&&km(a.ll,b.ll)>60){ask(g[0],g[i],'Same name, two different spots');continue}merge(g[0],g[i],'Same name')}});
 // 2. same source article
 by(r=>{const v=ver(r);return v&&v.id&&v.s!=='N'?r.iso+'|'+v.id:''},g=>{for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const a=g[i],b=g[j],va=ver(a),vb=ver(b);if(top(a)===top(b))continue;
   const ca=core(a.n,a.co),cb=core(b.n,b.co),sub=(x,y)=>x.length&&x.every(w=>y.some(z=>dist(w,z,slack(Math.min(w.length,z.length)))<=slack(Math.min(w.length,z.length))));
   if(va.how==='name'&&vb.how==='name')merge(a,b,'Two names for one place ('+va.title+')');
   else if(sub(ca,cb)&&sub(cb,ca))merge(a,b,'Same place in the source ('+va.title+')');
   else ask(a,b,'Both match one article ('+va.title+')')}});
 // 3. spelling slips: only places whose checked locations are within 3 km of each other are compared
 {const m=new Map(),S=.05;for(const r of rows){const v=ver(r);if(!v||!v.ll||v.s==='N')continue;const y=Math.floor(v.ll[0]/S),x=Math.floor(v.ll[1]/S);
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)for(const o of m.get(r.iso+(y+dy)+','+(x+dx))||[]){const w=ver(o);if(km(v.ll,w.ll)>3)continue;
    // two articles of their own mean two places, however close the names (Tikal Temple I and II, Venice and La Fenice)
    if(v.id&&w.id&&v.id!==w.id&&v.how==='name'&&w.how==='name')continue;
    const a=core(o.n,o.co).join(''),b=core(r.n,r.co).join('');if(a===b||Math.min(a.length,b.length)<6)continue;
    const s=Math.min(a.length,b.length)<9?1:2;if(dist(a,b,s)>s)continue;if(canonKind(o)===canonKind(r))merge(o,r,'Spelling of one name, same spot');else ask(o,r,'Almost the same name, same spot')}
   const k=r.iso+y+','+x,g=m.get(k);if(g)g.push(r);else m.set(k,[r])}}
 // 4. one place listed under two countries: reported, both kept, because each country's list needs it
 const shared=[];by(r=>{const v=ver(r);return v&&v.id&&v.s!=='N'&&!gone.has(r)?'x'+v.id:''},g=>{if(new Set(g.map(r=>r.iso)).size>1)shared.push({title:ver(g[0]).title,list:g})});
 return{merged,maybe:maybe.filter(x=>!gone.has(x.a)&&!gone.has(x.b)),shared}}
/* ---------- which rows of a new batch are already in the atlas ----------
   base: places of one country already listed; add: [{n,co,iso,c,ll,title}]; ver(row) -> {s,title,ll}.
   A new row is skipped when it has the same article, the same name at the same spot, or the same distinguishing words within 3 km. */
const GRP={N:'n',W:'n',M:'n',B:'n',H:'h',L:'h',S:'h',C:'c',X:'x'};
function overlap(base,key,ver,add){const keys=new Set(),art=new Set(),bare=new Set(),can=new Map(),grid=new Map(),S=.05,cell=(y,x)=>Math.floor(y/S)+','+Math.floor(x/S);
 const head=n=>String(n).split(',')[0];
 for(const b of base){keys.add(b.n.toLowerCase());const v=ver(b)||{};if((v.s==='V'||v.s==='P')&&v.title)art.add(norm(v.title));
  if(!v.ll){const k=core(head(b.n),b.co).join(' ');if(k)bare.add(GRP[b.c]+k)}   // no checked spot to compare, so the distinguishing words alone decideconst c=canon(b.n,b.co),g=can.get(c);if(g)g.push(v.ll||null);else can.set(c,[v.ll||null]);
  if(v.ll&&v.s!=='N'){const k=cell(v.ll[0],v.ll[1]),r={c:b.c,ll:v.ll,k:core(head(b.n),b.co),d:canonKind({n:head(b.n),co:b.co})},q=grid.get(k);if(q)q.push(r);else grid.set(k,[r])}}
 const out=new Uint8Array(add.length),seen=new Set();
 add.forEach((a,i)=>{const lk=a.n.toLowerCase();if(keys.has(lk)||seen.has(lk)||(a.title&&art.has(norm(a.title)))){out[i]=1;return}
  const same=l=>l&&l.some(x=>!x||km(x,a.ll)<=60);
  if(same(can.get(canon(a.n,a.co)))||(a.title&&same(can.get(canon(a.title,a.co))))){out[i]=1;return}
  const k=core(head(a.n),a.co),d=canonKind({n:head(a.n),co:a.co}),ks=k.join(' '),y=Math.floor(a.ll[0]/S),x=Math.floor(a.ll[1]/S);
  if(ks&&bare.has(GRP[a.c]+ks)){out[i]=1;return}
  if(k.length)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)for(const r of grid.get((y+dy)+','+(x+dx))||[]){if(r.c!==a.c||!r.k.length)continue;const w=km(r.ll,a.ll);if(w>3)continue;
   if(r.k.join(' ')===ks){out[i]=1;return}
   if(w<=1.2&&d&&d===r.d){const[s,l]=k.length<r.k.length?[k,r.k]:[r.k,k];if(s.length<l.length&&s.every(z=>l.includes(z))){out[i]=1;return}}}
  seen.add(lk)});
 return out}
const canonKind=r=>canon(r.n,r.co).split(' ').filter(x=>KIND.has(x)).join(' ');

/* ---------- authenticity ----------
   s: 'V' = a source article with this name, and its location (or description) is in the right country
      'P' = a source article matches, but only in part, or its location could not be confirmed
      'N' = nothing found yet */
/* page: {title,id,ll,desc,dis}; where(ll) -> true (in country) | false (elsewhere) | null (cannot tell); how: 'name' or 'search' */
const tight=s=>words(String(s).replace(/\([^)]*\)/g,' ').split(',')[0]).filter(w=>!JOIN.has(w)).map(one);
/* "Red Fort Delhi" names the article "Red Fort": the whole title, two words or more, sits inside our name */
const inside=(title,name)=>{const t=tight(title);return t.length>1&&t.some(w=>!KIND.has(w))&&(' '+words(name).filter(w=>!JOIN.has(w)).map(one).join(' ')+' ').includes(' '+t.join(' ')+' ')};
const NOADJ=new Set(['niger','guinea','dominica','oman','jersey','georgia']);
const mentions=(d,x)=>{const c=norm(x);if((' '+d+' ').includes(' '+c+' '))return true;return !c.includes(' ')&&c.length>4&&!NOADJ.has(c)&&d.split(' ').some(w=>w.startsWith(c.slice(0,-1)))};
function judge(p,page,how,where,region){if(!page||!page.id||page.dis||/^(list|index|outline|timeline) of /i.test(page.title))return null;
 const a=core(p.n,p.co),t=core(page.title,p.co),na=canon(p.n,p.co),nt=canon(page.title,p.co);
 const near=(x,y)=>dist(x,y,slack(Math.min(x.length,y.length)))<=slack(Math.min(x.length,y.length));
 const hit=a.filter(w=>t.some(z=>near(w,z))).length,back=t.filter(w=>a.some(z=>near(w,z))).length;
 const full=how==='name'||na===nt||(a.length>0&&hit===a.length&&back===t.length)||inside(page.title,p.n),most=a.length>0&&(hit===a.length||(t.length>0&&back===t.length&&back>0));
 const loc=page.ll?where(page.ll):null;if(page.ll&&loc===false)return null;
 const d=norm(page.desc||''),said=!!d&&[p.co,...(region||[])].some(x=>x&&mentions(d,x));
 const base={title:page.title,id:page.id,ll:loc?page.ll:null,how};
 if(full&&(loc||said))return Object.assign(base,{s:'V'});
 if(full||(most&&(loc||said)))return Object.assign(base,{s:'P'});
 return null}
const SCORE={V:2,P:1};
function best(list){let b=null;for(const x of list)if(x&&(!b||SCORE[x.s]>SCORE[b.s]))b=x;return b}

/* ---------- search ---------- */
const NOISE=new Set('the a an of and at in on to near from best top famous place places visit'.split(' '));
const CATW={beach:'B',island:'B',coast:'B',mountain:'M',trek:'M',peak:'M',hike:'M',wildlife:'W',safari:'W',animal:'W',heritage:'H',ruin:'H',fort:'H',palace:'H',temple:'S',church:'S',monastery:'S',shrine:'S',city:'C',town:'C',nature:'N',waterfall:'N',lake:'N',forest:'N',food:'X',festival:'X',museum:'L',landmark:'L'};
const terms=q=>{const w=words(q).map(one),k=w.filter(x=>!NOISE.has(x));return k.length?k:w};
/* index one place: name words and every word, normalised the same way as the query */
const ctxWords=memoize(t=>[...words(t).map(one),...norm(t).split(' ').map(one)]);
function index(p,extra){const raw=norm(p.n).split(' '),nw=words(p.n).map(one),aw=new Set(nw);for(const w of raw)aw.add(one(w));if(raw.length>1&&raw.length<4)aw.add(raw.join(''));for(const w of words(p.h))aw.add(one(w));for(const w of ctxWords(p.co+' '+(extra||'')))aw.add(w);
 /* kept as two plain strings with a space around every word: a tenth of the memory of a Set per place, and quicker to scan */
 p.nl=nw.length;p.nk=' '+nw.join(' ')+' ';p.aw=' '+[...aw].join(' ')+' ';return p}
const nameWords=p=>p.nk.trim().split(' ');
function hit(p,w){const at=p.aw.indexOf(' '+w);if(at>=0){const W=' '+w+' ';if(p.aw.includes(W,at))return p.nk.includes(W)?3:1;if(w.length>=2&&p.nk.includes(' '+w))return 2;if(w.length>=3)return .6}
 if(w.length>=4&&p.nk.includes(w))return .8;
 return CATW[w]&&p.c===CATW[w]?.7:0}
const TB={L:.9,I:.5,G:0};
function scoreAll(rows,T){const out=[];for(const p of rows){let s=0,ok=true,nh=0;for(const w of T){const h=hit(p,w);if(!h){ok=false;break}s+=h;if(h>=2)nh++}if(!ok)continue;
  const k=' '+T.join(' ');if(p.nk===k+' ')s+=12;else if(p.nk.startsWith(k))s+=6;else if(nh===T.length)s+=4;s+=TB[p.t]||0;s-=Math.min(1.5,p.nl*.12);out.push([p,s])}return out}
/* returns {map: Map(place -> score), note} ; note says what was matched instead when nothing fitted exactly */
let mRows=null;const mem=new Map();
const recall=(rows,q)=>mRows===rows?mem.get(q):undefined;
function remember(rows,q,r){if(mRows!==rows){mem.clear();mRows=rows}mem.set(q,r);if(mem.size>8)mem.delete(mem.keys().next().value)}
function search(rows,q){let r=recall(rows,q);if(!r){r=find(rows,q);remember(rows,q,r)}return r}
/* words are prepared the first time they are needed, so opening the app stays quick */
function ready(rows){for(const p of rows)if(!p.aw)index(p,p.ex)}
/* the same, a few milliseconds at a time, so scrolling stays smooth while a long list is prepared */
function warm(rows,live,done){let i=0;const go=()=>{if(!live())return;const t=Date.now();while(i<rows.length&&Date.now()-t<9){for(let e=Math.min(rows.length,i+60);i<e;i++)if(!rows[i].aw)index(rows[i],rows[i].ex)}if(i<rows.length)setTimeout(go,12);else if(done)done()};go()}
/* every word in the list, with how many names carry it: used to guess what a typo meant */
function vocab(rows,tier){const v=new Map();rows.forEach((p,i)=>{const t=tier?tier[i]:p.t;for(const w of p.aw.trim().split(' '))if(!v.has(w))v.set(w,0);for(const w of nameWords(p))v.set(w,v.get(w)+1+(t==='L'?20:t==='I'?5:0))});return v}
function setVocab(rows,v){const by=[];for(const[w,f]of v){if(w.length<3)continue;(by[w.length]=by[w.length]||[]).push([w,f])}search.voc=by;search.rows=rows;search.n=rows.length}
function find(rows,q){ready(rows);const T=terms(q);if(!T.length)return{map:new Map(rows.map(p=>[p,0])),note:''};
 let r=scoreAll(rows,T);if(r.length)return{map:new Map(r),note:''};
 if(!search.voc||search.rows!==rows||search.n!==rows.length)setVocab(rows,vocab(rows));
 const guess=(w,not)=>{const m=slack(w.length)||(w.length===4?1:0);if(!m)return w;let b=w,bd=m+1,bf=-1;for(let L=Math.max(3,w.length-m);L<=w.length+m;L++)for(const[x,f]of search.voc[L]||[]){if(x===not)continue;const d=dist(w,x,m);if(d<bd||(d===bd&&d<=m&&f>bf)){b=x;bd=d;bf=f}}return b};
 const fix=T.map(w=>rows.some(p=>hit(p,w))?w:guess(w));
 if(fix.join()!==T.join()){r=scoreAll(rows,fix);if(r.length)return{map:new Map(r),note:fix.join(' ')}}
 for(let i=0;i<fix.length;i++){const g=guess(fix[i],fix[i]);if(g===fix[i])continue;const t=fix.slice();t[i]=g;r=scoreAll(rows,t);if(r.length)return{map:new Map(r),note:t.join(' ')}}
 // two words typed as one, or one as two
 const glue=T.join('');if(glue.length>5){r=rows.filter(p=>p.nk.replace(/ /g,'')===glue).map(p=>[p,9]);if(r.length)return{map:new Map(r),note:r[0][0].n}}
 // drop what does not fit, but only when the name itself still matches
 let bestN=0,part=[];for(const p of rows){let n=0,s=0;for(const w of fix){const h=hit(p,w);if(h){n++;s+=h}}if(!n||!nameWords(p).some(w=>fix.includes(w)&&!KIND.has(w)))continue;if(n>bestN){bestN=n;part=[]}if(n===bestN&&n)part.push([p,s+(nameWords(p).every(w=>fix.includes(w)||JOIN.has(w))?5:0)+(TB[p.t]||0)])}
 return{map:new Map(part),note:part.length?'closest matches':''}}

/* ---------- which state or region a point falls in ---------- */
function inRing(r,x,y){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function polyHas(g,x,y){const P=g.type==='Polygon'?[g.coordinates]:g.coordinates;return P.some(r=>inRing(r[0],x,y)&&!r.slice(1).some(h=>inRing(h,x,y)))}
/* rough km from a point to a border, good enough for "just off the coast" */
function edgeKm(g,x,y){const P=g.type==='Polygon'?[g.coordinates]:g.coordinates,k=Math.cos(y*Math.PI/180);let b=1e9;for(const r of P)for(const ring of r)for(let i=1;i<ring.length;i++){const ax=(ring[i-1][0]-x)*k,ay=ring[i-1][1]-y,bx=(ring[i][0]-x)*k,by=ring[i][1]-y,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/L)):0,px=ax+t*dx,py=ay+t*dy,d=px*px+py*py;if(d<b)b=d}return Math.sqrt(b)*111.2}

const api={norm,words,one,canon,core,dist,km,dupes,overlap,judge,best,index,ready,warm,vocab,setVocab,recall,remember,terms,search,polyHas,edgeKm};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AtlasCheck=api;
})(typeof self!=='undefined'?self:this);
