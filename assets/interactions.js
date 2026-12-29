// Keep all text in the status row. The temporary overlay contains only strokes.
let endTrace
function showComparison(result,a,b){
 endTrace?.()
 $('hint').dataset.result=result
 const layer=document.createElementNS('http://www.w3.org/2000/svg','svg')
 layer.setAttribute('class','record-link '+result)
 layer.setAttribute('aria-hidden','true')
 document.body.append(layer)
 const events=new AbortController()
 let frame=0
 function redraw(){
  frame=0
  if(!$('desk')||$('hint').dataset.result!==result)return clear()
  const bounds={
   left:12,right:document.documentElement.clientWidth-12,
   top:document.querySelector('header').getBoundingClientRect().bottom+12,
   bottom:document.querySelector('footer').getBoundingClientRect().top-12
  }
  const start=recordAnchor(a,bounds),end=recordAnchor(b,bounds)
  const path=linkPath(start,end,result,bounds)
  const shape={
   match:'<circle r="8"/><circle r="12"/>',
   doubt:'<path d="M0 -11 L11 0 0 11 -11 0 Z"/>',
   none:'<rect x="-8" y="-8" width="16" height="16" rx="2"/>'
  }[result]
  const mark=({x,y,hidden})=>`<g transform="translate(${x} ${y})">${shape}${hidden?'<circle r="15" stroke-dasharray="3 4"/>':''}</g>`
  layer.innerHTML=`<path class="wire" d="${path}"/><path class="pulse" pathLength="100" d="${path}"/>${mark(start)}${mark(end)}`
 }
 function refresh(){if(!frame)frame=requestAnimationFrame(redraw)}
 function clear(){
  events.abort();cancelAnimationFrame(frame);clearTimeout(timer);layer.remove()
  endTrace=null
 }
 endTrace=clear
 const timer=setTimeout(clear,1900)
 for(const type of ['pointerdown','keydown','scroll','resize']){
  window.addEventListener(type,type==='scroll'||type==='resize'?refresh:clear,{capture:true,signal:events.signal})
 }
 // Wait for the action bar to settle after the interrogation button appears.
 refresh()
}

function recordAnchor(field,bounds){
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
 const box=field?.getBoundingClientRect()
 if(!box?.width||!box.height){
  // A closed manual or a different tab no longer has a measurable row.
  const button=$('tools').firstElementChild.getBoundingClientRect()
  return {x:button.left+button.width/2,y:button.top,hidden:true}
 }
 let {left,right,top,bottom}=bounds
 for(let p=field.parentElement;p;p=p.parentElement){
  if(!p.matches('.entries,.doc,#talk,.work-area'))continue
  const rect=p.getBoundingClientRect()
  if(!rect.width||!rect.height)continue // display: contents
  left=Math.max(left,rect.left);right=Math.min(right,rect.right)
  top=Math.max(top,rect.top);bottom=Math.min(bottom,rect.bottom)
 }
 // Prefer the border of the visible part. Sample both ends and the middle
 // because a raised document may cover just one side of the selected row.
 const x1=Math.max(left,box.left),x2=Math.min(right,box.right)
 const y1=Math.max(top,box.top),y2=Math.min(bottom,box.bottom)
 if(x2-x1>6&&y2-y1>6){
  for(const x of [x2-3,x1+3,(x1+x2)/2]){
   for(const y of [(y1+y2)/2,y1+3,y2-3]){
    if(field.contains(document.elementFromPoint(x,y)))return {x,y}
   }
  }
 }
 // Project off-screen rows onto their scroll boundary. For a fully covered
 // row use the nearest edge of the covering sheet instead of its text.
 let x=clamp((box.left+box.right)/2,left,right)
 let y=clamp((box.top+box.bottom)/2,top,bottom)
 x=clamp(x,bounds.left,bounds.right);y=clamp(y,bounds.top,bounds.bottom)
 const cover=document.elementFromPoint(x,y)?.closest('.doc')
 if(cover&&!cover.contains(field)){
  const r=cover.getBoundingClientRect()
  const choices=[[r.left,y],[r.right,y],[x,r.top],[x,r.bottom]]
   .filter(([u,v])=>u>=bounds.left&&u<=bounds.right&&v>=bounds.top&&v<=bounds.bottom)
  const dist=([u,v])=>Math.hypot(u-x,v-y)
  if(choices.length)[x,y]=choices.sort((p,q)=>dist(p)-dist(q))[0]
 }
 return {x,y,hidden:true}
}

function linkPath(a,b,result,bounds){
 const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy)
 let path=`M${a.x} ${a.y}`
 // Nearby or coincident endpoints need a visible detour.
 if(length<85){
  const bend=a.x<(bounds.left+bounds.right)/2?80:-80
  const rise=a.y<(bounds.top+bounds.bottom)/2?65:-65
  return path+` C${a.x+bend} ${a.y+rise} ${b.x+bend} ${b.y} ${b.x} ${b.y}`
 }
 if(result==='doubt'){
  const steps=Math.ceil(length/16)
  for(let j=1;j<steps;j++){
   const k=(j%2?5:-5)/length
   path+=' L'+(a.x+dx*j/steps-dy*k)+' '+(a.y+dy*j/steps+dx*k)
  }
 }
 return path+` L${b.x} ${b.y}`
}

// CSS handles turn timing. Both lines are already present for instant reveal.
function speakReply(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 modal(`<section class="interview${reduced?' instant':''}">
  <small>제7검문소　/　추궁</small>
  <div class="question"><b>심사관</b><p></p></div>
  <div class="answer"><canvas width="200" height="100" aria-hidden="true"></canvas>
   <div><b></b><p></p></div>
  </div>
  <div class="interview-actions"><button class="skip" ${reduced?'hidden':''}>바로 보기</button>
  ${btn('심사로 돌아가기','pop.close()','gold')}</div>
 </section>`)
 const panel=pop.querySelector('.interview'),skip=panel.querySelector('.skip')
 panel.querySelector('.question p').textContent=d.ask
 panel.querySelector('.answer b').textContent=d.id
 panel.querySelector('.answer p').textContent=d.reply
 paintPortrait(panel.querySelector('canvas'),d.id)
 function reveal(){
  panel.classList.add('instant')
  if(document.activeElement===skip)panel.querySelector('.gold').focus({preventScroll:true})
  skip.hidden=true
 }
 skip.onclick=reveal
 panel.querySelector('.answer').onanimationend=reveal
}

// Moving within the line uses the insertion slots of the original, unmodified row.
function moveEvent(pile,index,slot){
 if(pile==='hand'){
  if(slot<0||!hand[index])return
  pick=index
  return place(slot)
 }
 if(!tl[index]?.fresh)return
 if(slot===-1)return back(index)
 if(slot===index||slot===index+1)return
 const [card]=tl.splice(index,1)
 tl.splice(slot>index?slot-1:slot,0,card)
 pick=null
 chron()
}

function bindTimeline(panel){
 const row=panel.querySelector('.tline'),tray=panel.querySelector('.hand')
 const inside=(box,x,y)=>x>=box.left&&x<=box.right&&y>=box.top&&y<=box.bottom
 // Snap either half of a card to its adjacent slot, even across a line wrap.
 function target(x,y){
  if(inside(tray.getBoundingClientRect(),x,y))return tray
  if(!inside(row.getBoundingClientRect(),x,y))return null
  let nearest=null,best=Infinity
  for(const item of row.children){
   const box=item.getBoundingClientRect()
   if(inside(box,x,y)){
    if(item.hasAttribute('data-slot'))return item
    return x<box.left+box.width/2?item.previousElementSibling:item.nextElementSibling
   }
   if(item.hasAttribute('data-slot')){
    const distance=Math.hypot(x-box.left-box.width/2,y-box.top-box.height/2)
    if(distance<best){best=distance;nearest=item}
   }
  }
  return nearest
 }
 let busy=false
 panel.onpointerdown=e=>{
  const source=e.target.closest('[data-pile]')
  if(!source||busy||!e.isPrimary||e.button!==0)return
  const {pile,index}=source.dataset,id=e.pointerId
  let x=e.clientX,y=e.clientY,ghost,over,frame
  const events=new AbortController(),opts={signal:events.signal}
  busy=true
  source.setPointerCapture(id)
  function update(){
   ghost.style.left=x+'px';ghost.style.top=y+'px'
   let next=target(x,y)
   if(next===tray&&pile==='hand')next=null
   if(next!==over){
    over?.classList.remove('drop-here')
    over=next
    over?.classList.add('drop-here')
   }
  }
  function edgeScroll(){
   const dy=y<48?-10:y>window.innerHeight-48?10:0
   if(dy){window.scrollBy(0,dy);update()}
   frame=requestAnimationFrame(edgeScroll)
  }
  function move(p){
   if(p.pointerId!==id)return
   x=p.clientX;y=p.clientY
   if(!ghost){
    if(Math.hypot(x-e.clientX,y-e.clientY)<7)return
    ghost=document.createElement('div')
    ghost.className='tcard floating-card'
    ghost.setAttribute('aria-hidden','true')
    ghost.textContent=source.textContent
    document.body.append(ghost)
    panel.classList.add('dragging')
    source.classList.add('lifted')
    frame=requestAnimationFrame(edgeScroll)
   }
   update()
  }
  function finish(p){
   if(p.pointerId!=null&&p.pointerId!==id)return
   events.abort();busy=false
   if(!ghost)return
   cancelAnimationFrame(frame)
   const drop=p.type==='pointerup'?target(p.clientX,p.clientY):null
   ghost.remove()
   source.classList.remove('lifted')
   panel.classList.remove('dragging')
   over?.classList.remove('drop-here')
   // A release outside a slot must not also activate the card's tap action.
   const guard=new AbortController()
   const suppress=click=>{if(click.detail!==0){click.preventDefault();click.stopImmediatePropagation()}}
   source.addEventListener('click',suppress,{capture:true,signal:guard.signal})
   source.addEventListener('pointerdown',()=>guard.abort(),{signal:guard.signal})
   setTimeout(()=>guard.abort(),400)
   if(drop)moveEvent(pile,Number(index),drop===tray?-1:Number(drop.dataset.slot))
  }
  source.addEventListener('pointermove',move,opts)
  for(const type of ['pointerup','pointercancel','lostpointercapture'])source.addEventListener(type,finish,opts)
  window.addEventListener('blur',finish,opts)
  window.addEventListener('keydown',key=>{if(key.key==='Escape')finish(key)},opts)
 }
}
