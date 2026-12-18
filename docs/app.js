const range = document.querySelector('.scene input')
range.oninput = () => {
  range.parentElement.style.setProperty('--cut', range.value + '%')
  range.setAttribute('aria-valuetext', range.value + '% wireframe')
}
range.oninput()

const form = document.querySelector('#signup')
const button = form.querySelector('button')
const statusLine = document.querySelector('#status')
const email = document.querySelector('#email')

form.onsubmit = async event => {
  event.preventDefault()
  if (button.disabled || form.elements.website.value) return
  button.disabled = true
  email.readOnly = true
  statusLine.className = ''
  statusLine.textContent = 'Sending…'
  try {
    // Google Forms accepts a standard form post but keeps its response private.
    await fetch(form.action, {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      body: new URLSearchParams({ [email.name]: email.value.trim() }),
      signal: AbortSignal.timeout(15000)
    })
    form.reset()
    form.querySelector('.fields').hidden = true
    statusLine.className = 'success'
    statusLine.textContent = 'Signup sent. I’ll email you with details on how to join.'
    document.querySelector('footer .jump').hidden = true
  } catch {
    statusLine.className = 'error'
    statusLine.textContent = 'Couldn’t confirm your signup. Check your connection and try again.'
    email.readOnly = false
    button.disabled = false
  }
}

function mountProviders(){
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
 const frame=document.querySelector('.providers'),track=frame.firstElementChild,list=track.firstElementChild
 const copy=list.cloneNode(true)
 copy.setAttribute('aria-hidden','true')
 copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1)
 track.append(copy)
 let width=0,x=0,speed=0,pointer=null,lastX,lastMove,paused=false,visible=false,job=0,previous
 let origin=0,dragged=false
 let hovering=false,keyboardFocus=false
 const drift=()=>hovering||keyboardFocus||paused||reducedMotion.matches?0:32
 function paint(){
  if(!width)return
  x=((x%width)+width)%width
  track.style.transform='translate3d('+(-x)+'px,0,0)'
 }
 function updateSize(){
  const next=list.getBoundingClientRect().width
  if(width)x*=next/width
  width=next
  paint()
 }
 const resize=new ResizeObserver(updateSize)
 resize.observe(list)
 updateSize()
 function tick(now){
  job=0
  if(paused||keyboardFocus||reducedMotion.matches||pointer!==null||!visible){speed=0;return}
  const dt=Math.min(.05,Math.max(0,(now-previous)/1000))
  previous=now
  // Exponential drag keeps the same coasting distance at different refresh rates.
  const cruise=drift(),decay=Math.exp(-3.7*dt)
  x+=cruise*dt+(speed-cruise)*(1-decay)/3.7
  speed=cruise+(speed-cruise)*decay
  paint()
  if(Math.abs(speed)>.1||cruise)job=requestAnimationFrame(tick)
 }
 function run(){
  cancelAnimationFrame(job)
  if(!visible||pointer!==null)return
  previous=performance.now()
  job=requestAnimationFrame(tick)
 }
 const view=new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting
  run()
 })
 view.observe(frame)
 function syncMotion(){
  speed=drift()
  run()
 }
 syncMotion()
 reducedMotion.addEventListener('change',syncMotion)
 function hoverLink(e){
  if(e.pointerType!=='mouse'||pointer!==null)return
  const over=e.type!=='pointerleave'&&!!e.target.closest('a')
  if(over===hovering&&(!over||speed===0))return
  hovering=over
  syncMotion()
 }
 frame.onpointerover=e=>{
  if(!hovering&&!dragged)hoverLink(e)
 }
 frame.onpointerleave=e=>{
  hoverLink(e)
 }
 frame.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||pointer!==null)return
  pointer=e.pointerId
  origin=e.clientX
  dragged=false
  const handle=e.target.closest('a')||frame
  handle.setPointerCapture(pointer)
  cancelAnimationFrame(job)
  lastX=e.clientX
  lastMove=e.timeStamp
  speed=0
 }
 frame.onpointermove=e=>{
  if(pointer===null){hoverLink(e);return}
  if(e.pointerId!==pointer)return
  if(Math.abs(e.clientX-origin)>5)dragged=true
  if(!dragged)return
  frame.classList.add('dragging')
  const dx=lastX-e.clientX,dt=Math.max(1,e.timeStamp-lastMove)
  x+=dx
  paint()
  const instant=Math.max(-2200,Math.min(2200,dx*1000/dt))
  speed+=(instant-speed)*(1-Math.exp(-dt/36))
  lastX=e.clientX
  lastMove=e.timeStamp
 }
 frame.onpointerup=frame.onpointercancel=frame.onlostpointercapture=e=>{
  if(e.pointerId!==pointer)return
  pointer=null
  frame.classList.remove('dragging')
  hovering=e.pointerType==='mouse'&&!!document.elementFromPoint(e.clientX,e.clientY)?.closest('.providers a')
  if(e.type!=='pointerup'||reducedMotion.matches||paused)speed=drift()
  else speed*=Math.exp(-Math.max(0,e.timeStamp-lastMove-24)/45)
  run()
 }
 frame.addEventListener('click',e=>{
  if(dragged&&e.detail!==0){e.preventDefault();e.stopPropagation()}
 },true)
 frame.onfocusin=e=>{
  if(e.target===frame||!e.target.matches(':focus-visible'))return
  keyboardFocus=true
  const entry=e.target.closest('li')
  const left=entry.getBoundingClientRect().left-frame.getBoundingClientRect().left
  if(left<0||left+entry.offsetWidth>frame.clientWidth)x+=left-(frame.clientWidth-entry.offsetWidth)/2
  paint()
  syncMotion()
 }
 frame.onfocusout=e=>{
  if(keyboardFocus&&!frame.contains(e.relatedTarget)){
   keyboardFocus=false
   syncMotion()
  }
 }
 frame.onkeydown=e=>{
  if(e.key===' '){paused=keyboardFocus?false:!paused;keyboardFocus=false}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   paused=true
   x+=(e.key==='ArrowRight'?1:-1)*Math.min(240,frame.clientWidth*.7)
   paint()
  }else return
  e.preventDefault()
  syncMotion()
 }
}
mountProviders()
