/* Prepares the search words for the whole list away from the page, so scrolling and typing never wait for it. */
importScripts('check.js');
onmessage=e=>{const{n,h,x}=e.data,A=self.AtlasCheck,nk=new Array(n.length),aw=new Array(n.length),nl=new Uint8Array(n.length),rows=new Array(n.length);
 for(let i=0;i<n.length;i++){const p={n:n[i],h:h[i],co:x[i],t:'G'};A.index(p,'');nk[i]=p.nk;aw[i]=p.aw;nl[i]=Math.min(255,p.nl);rows[i]=p}
 const v=A.vocab(rows,e.data.t),w=[...v.keys()];postMessage({nk,aw,nl,w,f:Float64Array.from(v.values())})};
