/* The Great Atlas search, off the page's own thread. It reads the list from this device, keeps the prepared words for next time, and answers searches. */
importScripts('check.js');
const A=self.AtlasCheck;let rows=[],go,ready=new Promise(r=>go=r);
const db=()=>new Promise((r,j)=>{const q=indexedDB.open('atlas-local',1);q.onupgradeneeded=()=>q.transaction.abort();q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
const ask=(d,m,f)=>new Promise((r,j)=>{const t=d.transaction('kv',m),q=f(t.objectStore('kv'));t.oncomplete=()=>r(q.result);t.onerror=t.onabort=()=>j(t.error)});
async function fromCopy(id){const d=await db(),s=await ask(d,'readonly',o=>o.get('boot'));if(!s||s.id!==id)throw new Error('changed');
 const N=s.N.split('\n'),C=String.fromCharCode,n=s.n,a=s.a;rows=new Array(n);const x=await ask(d,'readonly',o=>o.get('idx')).catch(()=>null);
 if(x&&x.id===id&&x.n===n){const K=x.nk.split('\n'),W=x.aw.split('\n');for(let i=0;i<n;i++)rows[i]={i,n:N[i],nk:K[i],aw:W[i],nl:x.nl[i],t:C(a.t[i]),c:C(a.c[i])};d.close();return}
 const H=s.H.split('\n'),nk=new Array(n),aw=new Array(n),nl=new Uint8Array(n);
 for(let i=0;i<n;i++){const p={i,n:N[i],h:H[i],co:s.st[a.st[i]]+' '+s.co[a.co[i]][5],t:C(a.t[i]),c:C(a.c[i])};A.index(p,'');p.h=p.co='';rows[i]=p;nk[i]=p.nk;aw[i]=p.aw;nl[i]=Math.min(255,p.nl)}
 await ask(d,'readwrite',o=>o.put({id,n,nk:nk.join('\n'),aw:aw.join('\n'),nl},'idx')).catch(()=>{});d.close()}
onmessage=async e=>{const m=e.data;
 if(m.copy){try{await fromCopy(m.copy);go()}catch(x){postMessage({need:1})}return}
 if(m.n){rows=m.n.map((n,i)=>{const p={i,n,h:m.h[i],co:m.x[i],t:m.t[i],c:m.c[i]};A.index(p,'');p.h=p.co='';return p});go();return}
 await ready;const r=A.search(rows,m.q),n=r.map.size,ix=new Uint32Array(n),sc=new Float64Array(n);let k=0;for(const[p,s]of r.map){ix[k]=p.i;sc[k++]=s}postMessage({id:m.id,i:ix,s:sc,note:r.note},[ix.buffer,sc.buffer])};
