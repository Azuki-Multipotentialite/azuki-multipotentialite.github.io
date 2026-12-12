// Iterative tree layout, spatially indexed viewport queries and zoomable virtual rendering.
function buildTreeLayout(nodes){
 const byId=new Map(), children=new Map(), rows=[], edgeRows=[], roots=[], W=116,H=46,DX=140,DY=86,PAD=24;
 for(const n of nodes){if(byId.has(n.id))throw Error("Duplicate language ID: "+n.id);byId.set(n.id,n);children.set(n.id,[]);n.w=W;n.h=H;n.sub=n.date||"Date TBD";}
 for(const n of nodes){if(n.parent==null)roots.push(n);else{if(!byId.has(n.parent))throw Error("Unknown parent: "+n.parent);children.get(n.parent).push(n);}}
 if(!roots.length)throw Error("No root language");
 const stack=roots.slice().reverse().map(n=>[n,0,false]), seen=new Set();let leaf=0,maxDepth=0;
 while(stack.length){const [n,d,done]=stack.pop(),kids=children.get(n.id);
  if(!done){if(seen.has(n.id))throw Error("Repeated language: "+n.id);seen.add(n.id);n.depth=d;n.y=PAD+H/2+d*DY;maxDepth=Math.max(maxDepth,d);(rows[d]??=[]).push(n);stack.push([n,d,true]);for(let i=kids.length-1;i>=0;i--)stack.push([kids[i],d+1,false]);}
  else{if(kids.length)n.x=(kids[0].x+kids[kids.length-1].x)/2;else n.x=PAD+W/2+leaf++*DX;if(kids.length)(edgeRows[d]??=[]).push({parent:n,kids,left:kids[0].x,right:kids[kids.length-1].x});}
 }
 if(seen.size!==nodes.length)throw Error("Unreachable language or parent cycle");
 for(const r of rows)r.sort((a,b)=>a.x-b.x);for(const r of edgeRows)if(r)r.sort((a,b)=>a.left-b.left);
 return {byId,children,rows,edgeRows,width:Math.max(720,2*PAD+W+Math.max(0,leaf-1)*DX),height:Math.max(430,2*PAD+H+maxDepth*DY),W,H,DX,DY,PAD};
}

function lowerBound(list,value,key){let lo=0,hi=list.length;while(lo<hi){const m=(lo+hi)>>>1;if(key(list[m])<value)lo=m+1;else hi=m;}return lo}

function queryTree(layout,box){
 const {rows,edgeRows,W,H,DY,PAD}=layout,{left,top,right,bottom}=box,visible=[],segments=[];
 const first=Math.max(0,Math.floor((top-PAD-H)/DY)),last=Math.min(rows.length-1,Math.ceil((bottom-PAD)/DY));
 for(let d=first;d<=last;d++){const row=rows[d];if(!row)continue;for(let i=lowerBound(row,left-W/2,n=>n.x);i<row.length&&row[i].x<=right+W/2;i++){const n=row[i];if(n.y+H/2>=top&&n.y-H/2<=bottom)visible.push(n);}}
 for(let d=Math.max(0,first-1);d<=last;d++){const groups=edgeRows[d];if(!groups)continue;
  const y1=PAD+H+d*DY,y2=PAD+(d+1)*DY,mid=(y1+y2)/2;if(y2<top||y1>bottom)continue;
  for(let i=lowerBound(groups,left,g=>g.right);i<groups.length&&groups[i].left<=right;i++){const g=groups[i];if(g.parent.x>=left&&g.parent.x<=right&&mid>=top&&y1<=bottom)segments.push([g.parent.x,y1,g.parent.x,mid]);if(mid>=top&&mid<=bottom)segments.push([Math.max(left,g.left),mid,Math.min(right,g.right),mid]);if(y2>=top&&mid<=bottom)for(let j=lowerBound(g.kids,left,n=>n.x);j<g.kids.length&&g.kids[j].x<=right;j++)segments.push([g.kids[j].x,mid,g.kids[j].x,y2]);}
 }
 return {visible,segments};
}

function createTreeView(layout,viewport,stage,svg,canvas,scaleLabel,onSelect,getSelected){
 const cap=4000000;let zoom=1,frame=0,overview=false,lastBox=null,lastVisible=[],lastW=0,lastH=0,drag=null,suppressClick=false;
 const ns="http://www.w3.org/2000/svg",make=(tag,attrs,text)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;return e;};
 const minZoom=()=>Math.min(.1,viewport.clientWidth/layout.width,viewport.clientHeight/layout.height);
 const maxScroll=(axis)=>Math.max(0,(axis==="x"?stage.offsetWidth-viewport.clientWidth:stage.offsetHeight-viewport.clientHeight));
 const maxWorld=(axis)=>Math.max(0,(axis==="x"?layout.width-viewport.clientWidth/zoom:layout.height-viewport.clientHeight/zoom));
 const worldAt=(axis)=>maxScroll(axis)?(axis==="x"?viewport.scrollLeft:viewport.scrollTop)/maxScroll(axis)*maxWorld(axis):0;
 const toScroll=(v,axis)=>maxWorld(axis)?Math.max(0,Math.min(1,v/maxWorld(axis)))*maxScroll(axis):0;
 function move(x,y){viewport.scrollTo(toScroll(x,"x"),toScroll(y,"y"));schedule();}
 function size(){stage.style.width=Math.max(viewport.clientWidth,Math.min(cap,Math.ceil(layout.width*zoom)))+"px";stage.style.height=Math.max(viewport.clientHeight,Math.min(cap,Math.ceil(layout.height*zoom)))+"px";scaleLabel.textContent=(zoom*100<1?(zoom*100).toPrecision(2):Math.round(zoom*100))+"%";schedule();}
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw();});}
 function draw(){
  const w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;const x=worldAt("x"),y=worldAt("y"),box={left:x,top:y,right:x+w/zoom,bottom:y+h/zoom};lastBox=box;
  const {visible,segments}=queryTree(layout,box);lastVisible=visible;overview=zoom<.28||visible.length>650;
  for(const e of [svg,canvas]){e.style.left=viewport.scrollLeft+"px";e.style.top=viewport.scrollTop+"px";e.style.width=w+"px";e.style.height=h+"px";}
  svg.style.display=overview?"none":"block";canvas.style.display=overview?"block":"none";
  if(overview){svg.replaceChildren();const dpr=Math.min(2,window.devicePixelRatio||1);if(lastW!==w*dpr||lastH!==h*dpr){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);lastW=w*dpr;lastH=h*dpr;}const ctx=canvas.getContext("2d"),style=getComputedStyle(viewport),col=k=>style.getPropertyValue(k).trim();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.strokeStyle=col("--muted");ctx.globalAlpha=.55;ctx.lineWidth=.7;ctx.beginPath();for(const [a,b,c,d] of segments){ctx.moveTo((a-x)*zoom,(b-y)*zoom);ctx.lineTo((c-x)*zoom,(d-y)*zoom);}ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle=col("--accent");const nw=Math.max(1,layout.W*zoom),nh=Math.max(1,layout.H*zoom);for(const n of visible){ctx.fillRect((n.x-x)*zoom-nw/2,(n.y-y)*zoom-nh/2,nw,nh);}const sel=layout.byId.get(getSelected());if(sel&&sel.x>=box.left&&sel.x<=box.right&&sel.y>=box.top&&sel.y<=box.bottom){ctx.strokeStyle=col("--text");ctx.lineWidth=1;ctx.strokeRect((sel.x-x)*zoom-nw/2-2,(sel.y-y)*zoom-nh/2-2,nw+4,nh+4);}return;}
  const focusId=document.activeElement?.getAttribute("data-node-id");svg.setAttribute("viewBox",`${x} ${y} ${w/zoom} ${h/zoom}`);const fragment=document.createDocumentFragment();if(segments.length)fragment.append(make("path",{d:segments.map(([a,b,c,d])=>`M${a} ${b}L${c} ${d}`).join(" "),class:"edge"}));const selected=getSelected();
  for(const n of visible){const g=make("g",{class:"node "+(n.id===selected?"selected ":"")+(!n.date&&n.id.startsWith("b")&&/^TBD/.test(n.name)?"placeholder":""),role:"button",tabindex:"0","data-node-id":n.id,"aria-label":n.name+", "+n.sub,"aria-pressed":n.id===selected});const nameAttrs={x:n.x,y:n.y-3,style:"font-size:12px"};if([...n.name].length>16){nameAttrs.textLength=104;nameAttrs.lengthAdjust="spacingAndGlyphs";}g.append(make("rect",{x:n.x-n.w/2,y:n.y-n.h/2,width:n.w,height:n.h,rx:9}),make("text",nameAttrs,n.name),make("text",{x:n.x,y:n.y+12,class:"sub"},n.sub));g.addEventListener("click",()=>{if(!suppressClick)onSelect(n.id);});g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onSelect(n.id);}});fragment.append(g);}
  svg.replaceChildren(fragment);if(focusId){const g=Array.from(svg.querySelectorAll("[data-node-id]")).find(e=>e.getAttribute("data-node-id")===focusId);g?.focus({preventScroll:true});}
 }
 function setZoom(v){const x=worldAt("x")+viewport.clientWidth/(2*zoom),y=worldAt("y")+viewport.clientHeight/(2*zoom);zoom=Math.max(minZoom(),Math.min(4,v));size();move(x-viewport.clientWidth/(2*zoom),y-viewport.clientHeight/(2*zoom));}
 function jump(id,readable=true){const n=layout.byId.get(id);if(!n)return;if(readable&&zoom<.75){zoom=.85;size();}move(n.x-viewport.clientWidth/(2*zoom),n.y-viewport.clientHeight/(2*zoom));}
 function reset(){zoom=Math.max(.6,Math.min(1,viewport.clientWidth/layout.width));size();const root=layout.rows[0][0];move(root.x-viewport.clientWidth/(2*zoom),0);}
 function all(){zoom=Math.min(1,viewport.clientWidth/layout.width,viewport.clientHeight/layout.height);size();move(0,0);}
 viewport.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",size);if(typeof ResizeObserver!=="undefined")new ResizeObserver(size).observe(viewport);
 canvas.addEventListener("click",e=>{if(suppressClick||!lastBox)return;const r=canvas.getBoundingClientRect(),x=lastBox.left+(e.clientX-r.left)/zoom,y=lastBox.top+(e.clientY-r.top)/zoom;let best=null,dist=Infinity;for(const n of lastVisible){const d=Math.hypot((n.x-x)*zoom,(n.y-y)*zoom);if(d<dist){best=n;dist=d;}}if(best&&dist<=Math.max(10,layout.W*zoom/2)){onSelect(best.id);jump(best.id);}});
 viewport.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0||e.target.closest?.(".node"))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:viewport.scrollLeft,sy:viewport.scrollTop};suppressClick=false;});
 viewport.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4&&!suppressClick){suppressClick=true;viewport.setPointerCapture(e.pointerId);}if(suppressClick)viewport.scrollTo(drag.sx-dx,drag.sy-dy);});
 function end(e){if(drag?.id===e.pointerId){drag=null;if(suppressClick)setTimeout(()=>{suppressClick=false;},0);}}
 viewport.addEventListener("pointerup",end);viewport.addEventListener("pointercancel",end);
 return {schedule,reset,all,jump,zoomIn:()=>setZoom(zoom*1.3),zoomOut:()=>setZoom(zoom/1.3),fitWidth:()=>{zoom=Math.min(1,viewport.clientWidth/layout.width);size();move(0,0);}};
}
