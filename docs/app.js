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
    statusLine.textContent = 'Signup sent. Watch your inbox for details on how to join.'
    document.querySelector('footer .jump').hidden = true
  } catch {
    statusLine.className = 'error'
    statusLine.textContent = 'Couldn’t confirm your signup. Check your connection and try again.'
    email.readOnly = false
    button.disabled = false
  }
}

const $=s=>document.querySelector(s)
const icons={
inspect:'M8 3H4a1 1 0 0 0-1 1v4m13-5h4a1 1 0 0 1 1 1v4M3 16v4a1 1 0 0 0 1 1h4m2-11 11 4-5 2-2 5Z',
award:'M16 14l2 8-6-3-6 3 2-8M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z',
folder:'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',external:'M6 18 18 6M7 6h11v11',
right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',down:'m5 9 7 7 7-7',go:'m9 5 7 7-7 7',
book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
code:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',pen:'m3 3 14 4 2 9-3 3-9-2L3 3Zm0 0 8 8m4 9 5-5 2 2-5 5zM13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
expand:'m6 8 6-6 6 6M6 16l6 6 6-6',collapse:'m6 3 6 6 6-6M6 21l6-6 6 6',check:'m4 12 5 5L20 6',
bookmark:'M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5z',slide:'m9 7-5 5 5 5m6-10 5 5-5 5',
copy:'M9 8h11v13H9zM5 16H4V3h11v1',download:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5'}
function icon(k,w=18){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
const ridges=[]
function landscape(canvas,wire=false,edges){
 const w=1500,h=810,c=canvas.getContext('2d')
 canvas.width=w;canvas.height=h
 let seed=622
 function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function line(points,color,size=3,fill=false){
  c.beginPath();for(let [x,y] of points)c.lineTo(x,y)
  if(fill){c.fillStyle=color;c.fill()}else{c.lineWidth=size;c.strokeStyle=color;c.stroke()}
 }
 const sky=c.createLinearGradient(0,0,0,575)
 sky.addColorStop(0,'#91bdf7');sky.addColorStop(.8,'#fff0d4');sky.addColorStop(1,'#fff3dc')
 c.fillStyle=wire?'#f5f7fb':sky;c.fillRect(0,0,w,h)
 if(wire){
  for(let i=0;i<w;i+=58)line([[i,0],[i,h]],'#d6dce7',1.6)
  for(let i=0;i<h;i+=58)line([[0,i],[w,i]],'#d6dce7',1.6)
  c.setLineDash([10,9]);line([[0,0],[w,h]],'#b6c0d0',2);line([[0,h],[w,0]],'#b6c0d0',2);c.setLineDash([])
 }
 c.beginPath();c.arc(1114,240,152,0,7);c.fillStyle=wire?'#f5f7fb':'#ff592d';c.fill()
 if(wire){c.strokeStyle='#a9b4c8';c.lineWidth=4;c.stroke()}
 for(let j=0;j<37;j++){
  const x=random()*w,y=120+random()*245,l=20+random()*260
  if(!wire)line([[x,y],[x+l,y-3],[x+l*.6,y+random()*12]],'#fff8e56b',0,true)
 }
 function rough(a,b,d,out){
  if(b[0]-a[0]<4){out.push(a);return}
  const p=[(a[0]+b[0])/2,(a[1]+b[1])/2+(random()-.5)*d]
  rough(a,p,d*.62,out);rough(p,b,d*.62,out)
 }
 function ridge(points,color,jag,shade,forest=0){
  let edge=[]
  for(let i=1;i<points.length;i++)rough(points[i-1],points[i],jag,edge)
  edge.push(points.at(-1))
  edges?.push(edge)
  line([...edge,[w,h],[0,h]],wire?'#f7f8fc':color,0,true)
  if(wire)line(edge,'#9ba9bf',4)
  if(shade){
   c.save();c.beginPath();edge.forEach(([x,y])=>c.lineTo(x,y));c.lineTo(w,h);c.lineTo(0,h);c.clip()
   for(let i=1;i<edge.length-5;i++){
    let [x,y]=edge[i], slope=edge[i+5][1]-y
    const len=(slope>0?32:125)*random()+(580-y)*.35,dx=len*(.5+random()*.9)
    const patch=[[x,y-3],[x-dx*.45,y+len*.35],[x-dx*.46,y+len*.42],[x-dx,y+len],[x-dx*.54+16,y+len*.53],[x-dx*.42+15,y+len*.43],[x+14,y-2]]
    if(!wire)line(patch,random()>.25?shade:'#b5d6ff',0,true)
   }
   c.restore()
  }
  if(forest)for(let i=0;i<edge.length;i++){
   let [x,y]=edge[i],high=forest*(.12+random()**3)*(.55+Math.abs(x-750)/870)
   if(wire)continue
   let tree=[[x,y-high]]
   for(let j=1;j<10;j++)tree.push([x-high*j*.02,y-high+j*high*.11],[x-high*j*.009,y-high+j*high*.102])
   tree.push([x,y+8])
   tree.push(...tree.slice().reverse().map(([a,b])=>[2*x-a,b]))
   line(tree,color,0,true)
  }
 }
 ridge([[0,315],[160,404],[335,292],[654,486],[1060,375],[1310,259],[1500,325]],'#829fec',49)
 ridge([[0,294],[220,420],[464,328],[565,416],[719,279],[818,323],[938,185],[1001,261],[1052,272],[1230,450],[1500,320]],'#244fc0',62,'#fff8e5')
 ridge([[0,275],[244,400],[445,432],[694,595],[905,517],[1142,437],[1250,446],[1500,326]],'#2e66de',32)
 ridge([[0,359],[282,467],[469,586],[625,644],[846,694],[1188,555],[1500,460]],'#1739a5',18,null,44)
 ridge([[0,465],[179,539],[340,626],[613,730],[855,675],[1128,650],[1500,530]],'#102880',25,null,78)
 ridge([[0,530],[206,638],[555,726],[857,807],[1135,735],[1500,635]],'#06194f',14,null,153)
 if(!wire){
  for(let [x,y,s] of [[624,148,1],[703,100,.7],[674,180,.55],[540,115,.5]]){
   c.beginPath();c.moveTo(x-25*s,y-9*s);c.quadraticCurveTo(x-6*s,y-7*s,x,y);c.quadraticCurveTo(x+5*s,y-14*s,x+27*s,y-17*s);c.quadraticCurveTo(x+8*s,y-10*s,x,y+6*s);c.fillStyle='#12234a';c.fill()
  }
  const im=c.getImageData(0,0,w,h),px=im.data
  let noise=seed|0
  for(let i=0;i<px.length;i+=4){
   const first=Math.imul(1664525,noise)+1013904223|0
   noise=Math.imul(1664525,first)+1013904223|0
   const grain=(((first>>>0)+(noise>>>0))/4294967296-1)*35
   px[i]+=grain;px[i+1]+=grain;px[i+2]+=grain
  }
  c.putImageData(im,0,0)
 }
}
function renderLandscape(wire){
 const source=document.createElement('canvas')
 landscape(source,wire,wire?ridges:null)
 return source
}
async function prepareMountain(){
 if(!window.Worker||!window.OffscreenCanvas)return renderLandscape(false)
 const code=landscape.toString()+'\n'+`
  const canvas=new OffscreenCanvas(1500,810)
  landscape(canvas)
  const image=canvas.transferToImageBitmap()
  postMessage(image,[image])`
 const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
 let worker
 try{
  worker=new Worker(url)
  return await new Promise((resolve,reject)=>{
   worker.onmessage=e=>resolve(e.data)
   worker.onerror=e=>{e.preventDefault();reject(e)}
  })
 }catch{
  return renderLandscape(false)
 }finally{
  worker?.terminate()
  URL.revokeObjectURL(url)
 }
}
let mountain,wireframe
if(['','#course','#outline'].includes(location.hash))mountain=prepareMountain()
async function drawLandscape(canvas,wire=false){
 canvas.width=1500;canvas.height=810
 const source=wire?(wireframe??=renderLandscape(true)):await (mountain??=prepareMountain())
 if(canvas.isConnected)canvas.getContext('2d').drawImage(source,0,0)
}

function stackPath(t,angle=0){
 const y=21.5+33*t,c=Math.cos(angle),s=Math.sin(angle)
 return `M${46+38*s} ${y-17*c}L${46+38*c} ${y+17*s}L${46-38*s} ${y+17*c}L${46-38*c} ${y-17*s}Z`
}
function ribbonPath(t,angle=0){
 let path=''
 // Twist each strand around the same curved spine, then project it in perspective.
 for(let i=0;i<=64;i++){
  const u=i*Math.PI/64
  const twist=2*u+angle+Math.PI/2
  const radius=(2*t-1)*26*Math.sin(u)
  const x=80*i/64-40
  const y=8*Math.sin(2*u)+radius*Math.cos(twist)
  const z=radius*Math.sin(twist)
  const scale=130/(130-z)
  const px=46+scale*(.97*x+.24*y+.27*z)
  const py=38+scale*(.97*y-.24*x)
  path+=(i?'L':'M')+px.toFixed(2)+' '+py.toFixed(2)
 }
 return path
}
function originalShape(i){
 const name=['stack','orbit','squares','petals','ribbon','deck','fold','rosette'][i]
 let svg=''
 for(let n=0;n<(i===6?8:16);n++){
  const t=n/15
  svg+='<g>'
  if(i===4)svg+='<path d="'+ribbonPath(t)+'" stroke-linecap="round"/>'
  if(i===5)svg+='<rect x="'+(7+30*t)+'" y="'+(20-14*t)+'" width="48" height="50" rx="12" fill="var(--paper)"/>'
  if(i===6)svg+='<path d="M46 4L'+(7+78*t)+' 55L46 72L'+(85-78*t)+' 55Z"/>'
  if(i===7)svg+='<ellipse cx="46" cy="38" rx="34" ry="14" transform="rotate('+(n*180/16)+' 46 38)"/>'
  if(i===0)svg+='<path d="'+stackPath(t)+'" fill="var(--paper)"/>'
  if(i===1)svg+='<ellipse rx="'+(6+t*27)+'" ry="33" transform="translate(46,38) rotate(32)"/>'
  if(i===2)svg+='<rect x="21" y="13" width="50" height="50" transform="rotate('+(n*90/16)+' 46 38)" />'
  if(i===3)svg+='<ellipse cx="45" cy="22" rx="24" ry="14" transform="rotate('+(n*360/16)+' 46 38)" />'
  svg+='</g>'
 }
 return '<svg class="shape shape-'+name+'" data-motion="'+name+'" aria-hidden="true" viewBox="0 0 92 76" fill="none" stroke="var(--blue)" stroke-width="1.4">'+svg+'</svg>'
}
const chapterArt=['terrain','shell','trefoil','waist','trinity','lattice','turbine','summit','infinity','tide','mobius','helix','cardioid','lens','loom','vortex']
function mathPaths(name,p){
 const {PI,cos,sin,exp}=Math,tau=2*PI,a=tau*p,paths=[]
 const point=(x,y)=>(46+x).toFixed(2)+' '+(38+y).toFixed(2)
 function line(count,fn,closed=false){
  let d=''
  for(let k=0;k<=count;k++)d+=(k?'L':'M')+point(...fn(k/count))
  paths.push(d+(closed?'Z':''))
 }
 const polar=(r,t)=>[r*cos(t),r*sin(t)]
 const circle=(fn,n=88)=>line(n,u=>fn(u*tau),true)
 const bloom=(1-cos(a))*.5
 const rotate=(x,y,b)=>[x*cos(b)-y*sin(b),y*cos(b)+x*sin(b)]
 switch(name){
  case 'terrain':
   for(let j=0;j<16;j++)line(56,u=>{
    const z=j/15-.5,x=2*u-1
    return [31*x-17*z,33*z+2-16*cos(4*x+a+z*3)*(1-x*x)+6*x]
   })
   break
  case 'shell':
   for(let j=0;j<9;j++)line(128,u=>{
    const f=j/8
    const t=3.5*PI*u+j*.14+.22*sin(a+u*4)-bloom*(1.8*u+f*(1.6+2*sin(PI*u)))
    return polar(3+32*u**(1.38-.7*bloom)+4*bloom*sin(PI*u)*sin(a+6*u),t+a)
   })
   break
  case 'trefoil':
   for(let j=0;j<9;j++)circle(t=>{
    const r=10+1.95*cos(j*PI/8),b=a
    const x=r*(sin(t)+2*sin(2*t)),y=r*(cos(t)-2*cos(2*t))
    const z=15*sin(3*t+a)+3*cos(6*t-a)
    const [xx,yy]=rotate(y,z,b)
    return rotate(x*(1+.004*yy*bloom),xx,.23*sin(a))
   },150)
   break
  case 'waist':
   for(let j=0;j<16;j++){
    const t=tau*j/16+a/2,twist=2.38-a
    const ends=[-1,1].map(s=>[30*cos(t+s*twist/2),24*s+9*sin(t+s*twist/2)])
    line(28,u=>[ends[0][0]*(1-u)+ends[1][0]*u+8*bloom*sin(2*PI*u)*sin(t+a),ends[0][1]*(1-u)+ends[1][1]*u])
   }
   for(let s of [-1,1])circle(t=>[30*cos(t),s*24+9*sin(t)])
   break
  case 'trinity':
   for(let j=0;j<14;j++)circle(t=>{
    const r=7+1.6*j,turn=.054*j+.42*sin(a-j*.33)*bloom
    const x=cos(t)+.26*(1-bloom)*cos(2*t)+.24*bloom*cos(4*t+a)
    const y=sin(t)-.26*(1-bloom)*sin(2*t)-.24*bloom*sin(4*t+a)
    return rotate(r*x,r*y,turn+a/3)
   },90)
   break
  case 'lattice':
   for(let j=0;j<12;j++){
    const z=j/11-.5,fold=1.94*bloom*z
    line(4,u=>{
     const t=tau*u+.29+fold+a/4
     return [30*cos(t)+9*sin(fold),z*(43-15*bloom)+12*sin(t)+bloom*11*cos(t)*sin(4*z-a)]
    },true)
   }
   break
  case 'turbine':
   for(let j=0;j<6;j++)for(let k=0;k<3;k++)line(48,u=>{
    const v=PI*j/3,bend=1.65-4.8*bloom+.8*bloom*sin(a-v)
    return polar(4+31*u+7*bloom*(1-u),v+k*(.16*u+.2*bloom*sin(PI*u))+bend*u*u+a/3)
   })
   break
  case 'summit':
   for(let j=0;j<15;j++)circle(t=>{
    const u=j/14,v=7*u-a,w=bloom*sin(v)
    const r=4+30*Math.sqrt(u)+w*9*sin(PI*u)
    return [r*cos(t)+7*sin(a+3*u)*(1-u),-30+49*u+.41*r*sin(t)+bloom*(11*(1-u)+5*sin(v)*sin(PI*u))]
   },60)
   break
  case 'infinity':
   for(let j=0;j<12;j++)circle(t=>{
    const b=j*tau/12+a+2*t,x=30*cos(t)+7*cos(b)
    const y=19*((1-bloom)*sin(2*t)+bloom*sin(t+.7*sin(a)))+7*sin(b)
    return rotate(.92*x,.92*y,-.31+a)
   },120)
   break
  case 'tide':
   for(let j=0;j<12;j++)circle(t=>{
    const u=j/11,w=7*t-2.8*u-a
    return polar(13+18*u+4.5*cos(w)*(1-bloom)+bloom*(4*cos(4*t+4*u-a)+3*sin(2*t-a)-2),t+.3*bloom*sin(3*t-a))
   },126)
   break
  case 'mobius':
   // A half turn swaps the edges. Each line continues on its partner across the seam.
   for(let j=0;j<13;j++)line(120,u=>{
    const t=tau*u,v=j/6-1,twist=1.5*t-a
    const r=24+12*v*cos(twist),z=14*v*sin(twist)+7*sin(3*t-a+.5)
    return rotate(r*cos(t),.8*r*sin(t)+.6*z,-.38)
   })
   break
  case 'helix':
   for(let j=0;j<7;j++)line(116,u=>{
    const t=5*PI*u+.2*j+a,coil=bloom*sin(2*PI*u-a)
    return [(26-10*bloom+8*coil)*cos(t)+(25-44*bloom)*(u-.5),57*(u-.5)+6*sin(t)+8*coil*sin(PI*u)]
   })
   break
  case 'cardioid':
   for(let j=0;j<13;j++)circle(t=>{
    const s=1-j/17,phase=a+.18*j*bloom
    const x=26*sin(t)-13*sin(2*t+phase)-8*sin(phase)
    const y=-26*cos(t)+13*cos(2*t+phase)-8*cos(phase)
    return [s*(x*(1-bloom)+30*bloom*sin(3*t+phase)),s*(y*(1-bloom)+24*bloom*sin(2*t))]
   },120)
   break
  case 'lens':
   for(let j=0;j<12;j++)circle(t=>{
    const h=j/11-.5,b=2*t-a+2*h
    const x=30*cos(t)+7*cos(b)+9*h*sin(a+2*t)
    const y=19*sin(2*t+1.7*h)+8*sin(t+a)+8*h
    return rotate(.96*x,y,-.18)
   },128)
   break
  case 'loom':
   for(let row=0;row<2;row++)for(let j=0;j<12;j++)line(44,u=>{
    const v=j/11*2-1,x=row?2*u-1:v,y=row?v:2*u-1
    const wave=sin(3*x-2*y-a)
    return [21*(x-y)+3*wave,11*(x+y)+10*x*y+5*wave]
   })
   break
  case 'vortex':
   for(let j=0;j<=10;j++){
    const q=j/10,r=5+30*q+.55*(sin(tau*q-a)+sin(a))
    // The center moves less than the change in radius, so every ring stays nested.
    const v=(35-r)/30,turn=1.08*(1-v)-a
    const x=9*v*cos(turn),y=8*v*sin(turn)
    circle(t=>[x+r*cos(t),y+r*sin(t)],96)
   }
   break
  default:{
   // New chapters get a stable contour from their permanent ID.
   let seed=0
   for(const c of name)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0
   const lobes=3+seed%7,offset=tau*(seed/4294967296)
   for(let j=0;j<12;j++)circle(t=>polar(8+1.65*j+4*sin(lobes*t+a+j*.2)+2*cos(3*t+offset+a),t+offset),108)
  }
 }
 return paths
}
function shape(id){
 const index=/^chapter-\d+$/.test(id)?Number(id.slice(8))-1:-1
 if(index>=0&&index<8)return originalShape(index)
 const name=chapterArt[index-8]||'contour-'+id.replace(/[^a-zA-Z0-9_-]/g,'')
 const paths=mathPaths(name,0).map(d=>'<g><path d="'+d+'"/></g>').join('')
 return '<svg class="shape shape-'+name+'" data-motion="'+name+'" aria-hidden="true" data-curve="" viewBox="0 0 92 76" fill="none" stroke="var(--blue)" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.35">'+paths+'</svg>'
}
function buttonLabel(state){return icon(state==='saved'?'check':'bookmark',18)+(state==='saved'?'Saved':state==='saving'?'Saving…':state==='error'?'Retry':'Save')}
function animateComparison(slider,move){
 const card=slider.closest('.compare'),stage=card.parentElement
 const wire=card.querySelector('.wire'),divider=card.querySelector('.divider'),knob=divider.firstElementChild
 const canvas=stage.querySelector('.effects'),ctx=canvas.getContext('2d')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
 const ink=getComputedStyle(card).getPropertyValue('--blue').trim()
 const pixels=[]
 let id=null,frame=0,last=0,offset=0,rect,w,h,x,y,rest,tail,v,speed,heat,angle,sw,sh,left,top
 function measure(){
  const bounds=canvas.getBoundingClientRect()
  rect=card.getBoundingClientRect()
  w=rect.width;h=rect.height;sw=bounds.width;sh=bounds.height
  left=rect.left-bounds.left;top=rect.top-bounds.top
  const scale=Math.min(devicePixelRatio,2)
  canvas.width=Math.ceil(sw*scale);canvas.height=Math.ceil(sh*scale)
  ctx.setTransform(scale,0,0,scale,left*scale,top*scale)
  rest=(h+24)*.48-12
 }
 function finish(){
  cancelAnimationFrame(frame);frame=0
  card.classList.remove('pulling','bending')
  stage.style.removeProperty('--well')
  wire.style.removeProperty('clip-path')
  divider.style.removeProperty('--lag')
  knob.style.removeProperty('top')
  pixels.length=0
  canvas.width=1;canvas.height=1
 }
 function spray(from,to,oldY){
  const dx=to-from,dy=y-oldY,dist=Math.hypot(dx,dy)
  if(!dist)return
  const force=Math.min(1,dist/24+Math.abs(to-tail)/150)
  const count=Math.min(28,Math.floor(dist*(.15+.42*force)+Math.random()))
  const sign=Math.sign(dx)||1
  for(let i=0;i<count;i++){
   const t=Math.random(),near=Math.random()<.68
   const py=near?oldY+dy*t+(Math.random()-.5)*80:Math.random()*h
   const px=tail+(from+dx*t-tail)*Math.exp(-(((py-y)/95)**2))
   const size=1.7+Math.random()*(2.2+force*3)
   const vx=(Math.random()-.62)*sign*(135+force*290)
   const vy=(Math.random()-.5)*(150+force*320)
   const life=.22+Math.random()*.38
   pixels.push({x:px,y:py,vx,vy,size,life,age:0,color:Math.random()<.65?ink:Math.random()<.55?'#84caff':'#fff'})
  }
  if(pixels.length>210)pixels.splice(0,pixels.length-210)
 }
 function draw(now){
  if(!card.isConnected||reduce.matches){finish();return}
  const dt=clamp((now-last)/1000,.001,.035)
  last=now
  if(id===null)y+=(rest-y)*(1-Math.exp(-18*dt))
  // A damped spring lets the ends of the cut catch up with the grip.
  const k=22
  const gap=tail-x,decay=Math.exp(-k*dt),step=(v+k*gap)*dt
  tail=clamp(x+(gap+step)*decay,0,w)
  v=(v-k*step)*decay
  const lag=clamp(tail-x,-w*.24,w*.24)
  const end=x+lag
  speed*=Math.exp(-7*dt)
  heat+=((id===null?0:.52+.48*speed)-heat)*(1-Math.exp(-10*dt))
  angle+=dt*(2.1+speed*4)
  const before=Math.min(y*.58,88),after=Math.min((h-y)*.58,88)
  const seam='M '+end+' 0 C '+end+' '+(y-before*.68)+' '+x+' '+(y-before)+' '+x+' '+y+
   ' C '+x+' '+(y+after)+' '+end+' '+(y+after*.68)+' '+end+' '+h
  wire.style.clipPath='path("'+seam+' L 0 '+h+' L 0 0 Z")'
  divider.style.setProperty('--lag',lag+'px')
  knob.style.top=(y+12)+'px'
  ctx.clearRect(-left,-top,sw,sh)
  // Pull the grid into an orbit, then let it settle around the grip.
  const radius=Math.min(176,w*.39)
  stage.style.setProperty('--well','radial-gradient(circle '+radius+'px at '+(x+left)+'px '+(y+top)+'px,rgba(0,0,0,'+(1-heat)+'),black)')
  const originX=sw/2-left,originY=sh/2-top
  const firstX=originX+18*Math.floor((x-radius-originX)/18)
  const firstY=originY+18*Math.floor((y-radius-originY)/18)
  ctx.fillStyle=ink
  for(let gx=firstX;gx<x+radius;gx+=18)for(let gy=firstY;gy<y+radius;gy+=18){
   const dx=gx-x,dy=gy-y,d=Math.hypot(dx,dy)
   if(d>=radius)continue
   const strength=(1-d/radius)**2*heat
   const a=Math.atan2(dy,dx)+strength*(4.6+Math.sin(angle)*2.3)
   const r=d*(1-.56*strength)
   const px=x+r*Math.cos(a),py=y+r*Math.sin(a)
   ctx.globalAlpha=Math.min(1,strength*2.2)
   ctx.beginPath();ctx.arc(px,py,1+strength*2.25,0,Math.PI*2);ctx.fill()
  }
  ctx.globalAlpha=1
  ctx.strokeStyle=ink;ctx.lineWidth=2
  ctx.stroke(new Path2D(seam+' l 0 12 M '+end+' 0 l 0 -12'))
  for(let i=pixels.length-1;i>=0;i--){
   const p=pixels[i]
   p.age+=dt
   if(p.age>=p.life){pixels.splice(i,1);continue}
   const t=p.age/p.life,size=p.size*(1-t*t)
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-3*dt);p.vy+=280*dt
   ctx.globalAlpha=1-t*t;ctx.fillStyle=p.color
   ctx.fillRect(p.x-size/2,p.y-size/2,size,size)
  }
  ctx.globalAlpha=1
  if(id===null&&heat<.01&&Math.abs(lag)<.15&&Math.abs(y-rest)<.15&&!pixels.length){finish();return}
  frame=requestAnimationFrame(draw)
 }
 function track(e){
  const prev=x,oldY=y
  x=clamp(e.clientX-rect.left-offset,0,w)
  y=clamp(e.clientY-rect.top,12,h-12)
  slider.value=(100*x/w).toFixed(2)
  move()
  if(!reduce.matches){
   speed=Math.max(speed,Math.min(1,Math.hypot(x-prev,y-oldY)/25))
   spray(prev,x,oldY)
  }
 }
 slider.onpointerdown=e=>{
  if(e.button!==0||id!==null)return
  e.preventDefault()
  slider.focus({preventScroll:true})
  slider.classList.add('pointer-focus')
  slider.setPointerCapture(e.pointerId);id=e.pointerId
  measure()
  x=w*Number(slider.value)/100;offset=e.clientX-rect.left-x
  y=clamp(e.clientY-rect.top,12,h-12)
  card.classList.add('pulling')
  if(!reduce.matches){
   card.classList.add('bending')
   if(!frame){
    tail=x;v=0;speed=0;angle=0;heat=0
    last=performance.now()
    frame=requestAnimationFrame(draw)
   }
  }
 }
 slider.onpointermove=e=>{if(e.pointerId===id)track(e)}
 slider.onpointerup=slider.onpointercancel=slider.onlostpointercapture=e=>{
  if(e.pointerId!==id)return
  if(e.type==='pointerup')track(e)
  id=null
  card.classList.remove('pulling')
  if(!frame)finish()
 }
 slider.onkeydown=()=>{slider.classList.remove('pointer-focus');if(id===null&&frame)finish()}
 slider.onblur=()=>slider.classList.remove('pointer-focus')
 return finish
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
function drawMark(){
 const brand=$('.brand'),trace=brand.querySelector('path'),tip=brand.querySelector('g')
 if(reducedMotion.matches||brand.classList.contains('drawing'))return
 const length=trace.getTotalLength(),start=performance.now()
 brand.classList.add('drawing')
 function frame(now){
  const p=Math.min(1,Math.max(0,(now-start)/1040))
  if(p===1||reducedMotion.matches){brand.classList.remove('drawing');return}
  const distance=length*(1-Math.cos(Math.PI*p))/2
  trace.style.strokeDasharray=distance+' '+length
  const point=trace.getPointAtLength(distance),prev=trace.getPointAtLength(Math.max(0,distance-1))
  const tilt=Math.atan2(point.y-prev.y,point.x-prev.x)*180/Math.PI+90
  tip.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${tilt}) scale(${Math.min(1,distance/40)})`)
  requestAnimationFrame(frame)
 }
 frame(start)
}
$('.brand').onpointerenter=drawMark
$('.brand').onfocus=drawMark
window.addEventListener('DOMContentLoaded',drawMark)

// Trace the same ridges the wireframe canvas uses.
function sketchBlueprint(card){
 const wire=card.querySelector('.wire'),art=wire.querySelector('canvas')
 const sheet=document.createElement('canvas')
 sheet.width=1500;sheet.height=810
 sheet.className='sketch art'
 wire.append(sheet)
 card.classList.add('drafting')
 const ctx=sheet.getContext('2d')
 const strokes=ridges.map(points=>{
  const path=new Path2D()
  points.forEach(([x,y])=>path.lineTo(x,y))
  return path
 })
 const dots=Array.from({length:76},(_,i)=>{
  const points=ridges[i%ridges.length]
  const [x,y]=points[Math.floor(Math.random()*points.length)]
  return {x,y,dx:Math.random()*240-120,dy:-80-Math.random()*330,delay:Math.random()*.24}
 })
 const start=performance.now()
 let frame,resolve
 const finished=new Promise(done=>resolve=done)
 function clear(){
  cancelAnimationFrame(frame)
  sheet.remove()
  card.classList.remove('drafting')
  resolve()
 }
 function draw(now){
  const p=Math.max(0,(now-start)/1060)
  if(p>=1||!card.isConnected||reducedMotion.matches){clear();return}
  const ease=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(t,1)))
  ctx.fillStyle='#f5f7fb';ctx.fillRect(0,0,1500,810)
  ctx.beginPath()
  for(let i=0;i<1500;i+=58){
   ctx.moveTo(i,0);ctx.lineTo(i,810*ease(p*3-i/3000))
   if(i<810){ctx.moveTo(0,i);ctx.lineTo(1500*ease(p*3-i/1800),i)}
  }
  ctx.strokeStyle='#d6dce7';ctx.lineWidth=1.6;ctx.stroke()
  ctx.beginPath();ctx.arc(1114,240,152,-Math.PI/2,Math.PI*(2*ease((p-.08)*1.75)-.5))
  ctx.strokeStyle='#8095da';ctx.lineWidth=4;ctx.stroke()
  strokes.forEach((path,i)=>{
   ctx.save()
   ctx.beginPath();ctx.rect(0,0,1500*ease((p-.045*i)*1.6),810);ctx.clip()
   ctx.strokeStyle='#7086c1';ctx.stroke(path)
   ctx.restore()
  })
  ctx.fillStyle='#192ff3'
  for(const {x,y,dx,dy,delay} of dots){
   const t=ease((p-delay)*1.55)
   ctx.globalAlpha=Math.sin(t*Math.PI)*.72
   ctx.beginPath();ctx.arc(x+dx*(1-t),y+dy*(1-t),4,0,Math.PI*2);ctx.fill()
  }
  ctx.globalAlpha=ease((p-.73)*3.8)
  ctx.drawImage(art,0,0)
  ctx.globalAlpha=1
  frame=requestAnimationFrame(draw)
 }
 draw(start)
 return {finished,clear}
}
function originalMotion(summary){
 const svg=summary.querySelector('.shape'),lines=[...svg.children]
 const name=svg.dataset.motion
 const duration={stack:1800,orbit:2400,squares:1900,petals:2100,ribbon:2200,deck:2000,fold:2600,rosette:2200}[name]
 let hovered=false,focused=false,frame=0,start
 function draw(p){
  const angle=2*Math.PI*p,wave=(1-Math.cos(angle))/2
  lines.forEach((line,n)=>{
   const t=n/15,layer=2*t-1
   let transform
   switch(name){
    case 'stack':
     line.firstChild.setAttribute('d',stackPath(t,(90*p+24*layer*wave)*Math.PI/180))
     return
    case 'orbit':
     transform=`rotate(${180*p+52*layer*wave} 46 38)`
     break
    case 'squares':
     transform=`translate(46 38) rotate(${90*p-26*layer*wave}) scale(${1-.68*t*wave}) translate(-46 -38)`
     break
    case 'petals':
     transform=`translate(46 38) rotate(${90*p+(n%2?1:-1)*10*wave}) scale(${1+(n%2?-.34:.08)*wave}) translate(-46 -38)`
     break
    case 'ribbon':
     line.firstChild.setAttribute('d',ribbonPath(t,angle))
     return
    case 'deck':{
     const offset=layer*1.6
     const x=5*(Math.cos(angle+offset)-Math.cos(offset))
     const y=4*(Math.sin(angle+offset)-Math.sin(offset))
     transform=`translate(${x} ${y}) rotate(${180*p-36*layer*wave} ${31+30*t} ${45-14*t})`
     break
    }
    case 'fold':
     transform=`rotate(${360*p-8*n*wave} 46 38)`
     break
    case 'rosette':
     transform=`translate(46 38) rotate(${(n%2?1:-1)*67.5*p}) scale(${1-(n%2?.32:0)*wave}) translate(-46 -38)`
     break
   }
   line.setAttribute('transform',transform)
  })
 }
 function tick(now){
  start??=now
  if(!svg.isConnected||reducedMotion.matches||(now-start>=duration&&!hovered&&!focused)){
   if(name==='ribbon'||name==='stack')draw(0)
   else lines.forEach(line=>line.removeAttribute('transform'))
   frame=0
   start=undefined
   return
  }
  start+=Math.floor((now-start)/duration)*duration
  const phase=(now-start)/duration
  draw((1-Math.cos(Math.PI*phase))/2)
  frame=requestAnimationFrame(tick)
 }
 function play(){
  if(!frame&&!reducedMotion.matches)frame=requestAnimationFrame(tick)
 }
 summary.onpointermove=e=>{if(e.pointerType==='mouse'&&!hovered){hovered=true;play()}}
 summary.onpointerleave=()=>{hovered=false}
 summary.onfocus=()=>{if(summary.matches(':focus-visible')){focused=true;play()}}
 summary.onblur=()=>{focused=false}
 return play
}
function shapeMotion(summary){
 if(!summary.querySelector('.shape').hasAttribute('data-curve'))return originalMotion(summary)
 const svg=summary.querySelector('.shape'),lines=[...svg.children]
 const name=svg.dataset.motion
 const duration={shell:3500,trefoil:3600,tide:3800}[name]||3050
 let hovered=false,focused=false,frame=0,start
 function draw(p){
  mathPaths(name,p).forEach((d,j)=>lines[j].firstChild.setAttribute('d',d))
 }
 function tick(now){
  start??=now
  if(!svg.isConnected||reducedMotion.matches||(now-start>=duration&&!hovered&&!focused)){
   draw(0)
   frame=0
   start=undefined
   return
  }
  start+=Math.floor((now-start)/duration)*duration
  const phase=(now-start)/duration
  draw(phase-.62*Math.sin(phase*2*Math.PI)/(2*Math.PI))
  frame=requestAnimationFrame(tick)
 }
 function play(){
  if(!frame&&!reducedMotion.matches)frame=requestAnimationFrame(tick)
 }
 summary.onpointermove=e=>{if(e.pointerType==='mouse'&&!hovered){hovered=true;play()}}
 summary.onpointerleave=()=>{hovered=false}
 summary.onfocus=()=>{if(summary.matches(':focus-visible')){focused=true;play()}}
 summary.onblur=()=>{focused=false}
 return play
}
let searchIndex
// The letter positions come from the rendered heading, including its tracking.
function assembleHeadline(title,animate){
 const lines=[...title.querySelectorAll('.headline-line')]
 const bounds=title.getBoundingClientRect(),style=getComputedStyle(title)
 const size=parseFloat(style.fontSize),pad=Math.ceil(size*.48)
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true')
 const width=Math.min(Math.ceil(bounds.width)+pad*2,Math.floor(document.documentElement.clientWidth-bounds.left+pad))
 const height=Math.ceil(bounds.height)+pad*2
 const scale=Math.min(devicePixelRatio,2)
 canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(height*scale)
 Object.assign(canvas.style,{position:'absolute',pointerEvents:'none',left:-pad+'px',top:-pad+'px',width:width+'px',height:height+'px'})
 const pen=canvas.getContext('2d')
 pen.scale(scale,scale)
 const sample=document.createElement('canvas')
 sample.width=width;sample.height=height
 const ink=sample.getContext('2d',{willReadFrequently:true})
 for(const ctx of [pen,ink]){
  ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
  ctx.letterSpacing=style.letterSpacing
 }
 const spacing=Math.max(3,Math.round(size/26))
 const rows=lines.map((line,i)=>{
  const r=line.getBoundingClientRect(),text=line.textContent
  const x=r.left-bounds.left+pad,y=r.top-bounds.top+pad+(ink.measureText(text).fontBoundingBoxAscent||size)
  ink.clearRect(0,0,width,height)
  ink.fillText(text,x,y)
  const pixels=ink.getImageData(0,0,width,height).data,dots=[]
  for(let v=0;v<height;v+=spacing)for(let u=0;u<width;u+=spacing){
   if(pixels[(v*width+u)*4+3]<128)continue
   const offset=(u-x)/r.width
   dots.push({u,v,dx:size*(Math.random()-.25)*1.1,dy:size*(Math.random()-.5)*.94,
    lag:offset*.22+Math.random()*.17,radius:.65+Math.random()*.85})
  }
  const delay=i*330/Math.max(1,lines.length-1)
  animate(line,[{opacity:0},{opacity:1}],440,delay+475)
  return {text,x,y,dots,delay}
 })
 title.append(canvas)
 const start=performance.now()
 const ease=t=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,t)))
 let frame
 function draw(now){
  const elapsed=now-start
  pen.clearRect(0,0,width,height)
  for(const row of rows){
   const p=(elapsed-row.delay)/940
   if(p<0||p>1)continue
   const fade=1-ease((p-.58)/.38)
   pen.strokeStyle='#2548c0';pen.lineWidth=.85
   pen.globalAlpha=.58*fade*ease(p/.45)
   pen.strokeText(row.text,row.x,row.y)
   pen.fillStyle='#192ff3'
   for(const dot of row.dots){
    const t=(p-dot.lag)/.43
    if(t<=0)continue
    const remaining=1-ease(t)
    pen.globalAlpha=fade*(.4+.5*(1-remaining))*Math.min(1,t*4)
    pen.beginPath()
    pen.arc(dot.u+dot.dx*remaining,dot.v+dot.dy*remaining,dot.radius,0,2*Math.PI)
    pen.fill()
   }
  }
  if(elapsed<1300&&title.isConnected)frame=requestAnimationFrame(draw)
  else canvas.remove()
 }
 frame=requestAnimationFrame(draw)
 return ()=>{cancelAnimationFrame(frame);canvas.remove()}
}

function animatePeriod(line,signal){
 if(!line.textContent.endsWith('.'))return
 line.firstChild.deleteData(line.textContent.length-1,1)
 line.insertAdjacentHTML('beforeend','<span class="period-art" aria-hidden="true"></span><span>.</span>')
 const anchor=line.querySelector('.period-art'),dot=anchor.nextElementSibling
 const {sin,cos,PI}=Math
 const ease=t=>.5-.5*cos(PI*Math.min(1,Math.max(0,t)))
 const pause=8000
 let timer,frame,visible=false
 function bloom(){
  anchor.innerHTML='<svg viewBox="-50 -50 100 100"><g fill="none" stroke="currentColor" stroke-width="1.55">'+
   '<ellipse/>'.repeat(21)+'</g></svg>'
  const svg=anchor.firstChild,petals=svg.querySelectorAll('ellipse')
  const start=performance.now()
  function draw(now){
   const t=(now-start)/4000
   if(t>=1){
    stop()
    timer=setTimeout(bloom,pause)
    return
   }
   const k=ease(t/.35)-ease((t-.68)/.32),angle=2*PI*t
   // The petals scale from the dot, and the dot follows their center.
   svg.style.transform='scale('+k+')'
   dot.style.transform='translate('+(.38*k)+'em,'+(-.435*k)+'em)'
   petals.forEach((petal,i)=>{
    const a=i*2*PI/petals.length
    petal.setAttribute('rx',28-4*k+3*sin(4*a-angle))
    petal.setAttribute('ry',22-12*k+3*sin(3*a-angle))
    petal.setAttribute('cx',k*(18+3*cos(3*a-angle)))
    petal.setAttribute('transform','rotate('+(i*360/petals.length+120*t)+')')
   })
   frame=requestAnimationFrame(draw)
  }
  draw(start)
 }
 function stop(){
  clearTimeout(timer)
  cancelAnimationFrame(frame)
  dot.style.transform=''
  anchor.replaceChildren()
 }
 function sync(){
  stop()
  if(visible&&!document.hidden&&!reducedMotion.matches)timer=setTimeout(bloom,2400)
 }
 const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
 view.observe(line)
 reducedMotion.addEventListener('change',sync,{signal})
 document.addEventListener('visibilitychange',sync,{signal})
 signal.addEventListener('abort',()=>{view.disconnect();stop()},{once:true})
}

function courseMotion(intro,plays){
 const hero=$('.hero'),stage=$('.stage'),outline=$('#outline')
 const events=new AbortController(),signal=events.signal
 animatePeriod($('.hero h1 .headline-line:last-child'),signal)
 const opening=[]
 function animate(el,frames,duration,delay=0){
  const motion=el.animate(frames,{duration,delay,easing:'cubic-bezier(.35,0,.2,1)',fill:'backwards'})
  opening.push(motion)
 }
 let clearLetters
 function finish(){
  clearLetters?.()
  clearLetters=null
  opening.splice(0).forEach(a=>a.cancel())
  hero.classList.remove('assembling')
 }
 if(intro){
  drawMark()
  hero.classList.add('assembling')
  const reveal=[{opacity:0,clipPath:'inset(-5% 100% -5% -5%)'},{opacity:1,clipPath:'inset(-5% -5% -5% -5%)'}]
  const appear=[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}]
  animate($('.brand'),[{clipPath:'inset(-4px calc(100% - 38px) -4px -4px)'},{clipPath:'inset(-4px)'}],680,90)
  document.querySelectorAll('.nav>*').forEach((item,i)=>animate(item,appear,560,70+i*78))
  animate($('.hero .kicker'),reveal,640,80)
  clearLetters=assembleHeadline($('.hero h1'),animate)
  animate($('.hero .intro'),[{opacity:0,clipPath:'inset(0 0 100%)'},{opacity:1,clipPath:'inset(0 0 -5%)'}],710,550)
  animate($('.hero .action'),[{opacity:0,backgroundColor:'transparent',color:'#192ff3',boxShadow:'inset 0 0 0 1px #192ff3'},
   {opacity:1,backgroundColor:'transparent',color:'#192ff3',boxShadow:'inset 0 0 0 1px #192ff3',offset:.45},
   {opacity:1,backgroundColor:'#192ff3',color:'#fff',boxShadow:'inset 0 0 0 1px #192ff3'}],870,580)
  animate($('#email'),reveal,630,850)
  animate(stage,[{opacity:0},{opacity:1}],460)
  stage.querySelectorAll('.figurelabel,.plus').forEach((item,i)=>animate(item,appear,520,70*i))
   if($('.try-hint'))animate($('.try-hint'),appear,600,950)
   animate($('.research'),appear,620,990)
  opening.at(-1).onfinish=finish
  for(const event of ['pointerdown','keydown'])document.addEventListener(event,finish,{once:true,signal,capture:true})
 }
 const chapters=[...plays.keys()]
 const motions=new Set()
 function drawIn(el,frames,duration,delay){
  const motion=el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.24,.08,.18,1)'})
  motions.add(motion)
  motion.onfinish=motion.oncancel=()=>motions.delete(motion)
 }
 const heading=outline.querySelector('.heading')
 const observer=new IntersectionObserver(entries=>{
  if(reducedMotion.matches)return
  let index=0
  for(const item of entries){
   if(!item.isIntersecting)continue
   const el=item.target
   observer.unobserve(el)
   el.classList.remove('waiting')
   const delay=index++*75+(hero.classList.contains('assembling')&&scrollY<10?760:0)
   const shape=el.querySelector('.shape')
   if(shape){
    shape.querySelectorAll('g>*').forEach((strand,n)=>{
     const len=strand.getTotalLength()+1
     drawIn(strand,[{strokeDasharray:String(len),strokeDashoffset:len,fillOpacity:0},
      {strokeDasharray:String(len),strokeDashoffset:0,fillOpacity:1}],800,delay+n*24)
    })
   }
   const text=shape?el.querySelectorAll('div>*,.end'):el.children
   Array.from(text).forEach((part,i)=>drawIn(part,[{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],540,delay+i*58))
  }
 },{threshold:.05})
 const targets=[heading,...chapters]
 if(!reducedMotion.matches)for(const target of targets){
  target.classList.add('waiting')
  observer.observe(target)
 }
 let frame,centered
 function shift(){
  frame=0
  const distance=Math.min(scrollY,hero.offsetHeight)
  stage.style.setProperty('--drift',(distance*.14).toFixed(1)+'px')
  // Play one forward loop as a chapter crosses the middle of the screen.
  const middle=innerHeight*.5
  const next=chapters.find(summary=>{
   const rect=summary.getBoundingClientRect()
   return rect.top<=middle&&rect.bottom>middle
  })
  if(next&&next!==centered)plays.get(next)()
  centered=next
 }
 function scroll(){
  if(!frame&&!reducedMotion.matches)frame=requestAnimationFrame(shift)
 }
 window.addEventListener('scroll',scroll,{passive:true,signal})
 const initialWidth=hero.offsetWidth
 window.addEventListener('resize',()=>{
  if(hero.offsetWidth!==initialWidth)finish()
 },{signal})
 function reset(){
  finish()
  cancelAnimationFrame(frame);frame=0
  stage.style.removeProperty('--drift')
  observer.disconnect()
  targets.forEach(el=>el.classList.remove('waiting'))
  for(const motion of motions)motion.cancel()
  motions.clear()
 }
 reducedMotion.addEventListener('change',reset,{signal})
 return ()=>{events.abort();reset()}
}
function mountOutline(){
 const chaptersUI=[...document.querySelectorAll('.chapter')],plays=new Map()
 for(const chapter of chaptersUI){
  chapter.querySelector('summary').insertAdjacentHTML('afterbegin',shape(chapter.dataset.chapter))
 }
 const totals=document.querySelectorAll('.course-heading').length+' courses · '+chaptersUI.length+' chapters · '+document.querySelectorAll('.chapter .row').length+' lessons'
 const input=$('#findLesson'),expand=$('#expand'),tally=$('#tally')
 const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 const animations=new Map()
 let previous,allOpen
 const visible=()=>chaptersUI.filter(d=>!d.hidden)
 const expanded=()=>visible().every(d=>d.open&&!d.dataset.closing)
 function label(){
  const open=expanded()
  expand.hidden=!visible().length
  if(allOpen===open)return
  allOpen=open
  expand.innerHTML=open?'Collapse all '+icon('collapse'):'Expand all '+icon('expand')
 }
 function reveal(d,open,animate=true){
  const active=animations.get(d)
  if(!active&&d.open===open)return
  const motion=animate&&!reducedMotion.matches&&!d.hidden
  const rows=d.querySelector('.rows')
  const start=motion&&d.open?rows.getBoundingClientRect().height:0
  const opacity=motion&&d.open?getComputedStyle(rows).opacity:0
  if(active){active.onfinish=null;active.cancel();animations.delete(d)}
  delete d.dataset.closing
  if(!motion){d.open=open;return}
  d.open=true
  if(!open)d.dataset.closing='true'
  const end=open?rows.getBoundingClientRect().height:0
  const animation=rows.animate([{height:start+'px',opacity},{height:end+'px',opacity:open?1:0}],
   {duration:open?340:260,easing:'cubic-bezier(.25,.55,.25,1)',fill:'both'})
  animations.set(d,animation)
  animation.onfinish=()=>{animations.delete(d);d.open=open;delete d.dataset.closing;animation.cancel();label()}
 }
 chaptersUI.forEach(d=>{
  const summary=d.querySelector('summary')
  const play=shapeMotion(summary)
  plays.set(summary,play)
  summary.onclick=e=>{
   e.preventDefault()
   play()
   const open=!d.open||!!d.dataset.closing
   reveal(d,open)
   label()
  }
  d.ontoggle=label
 })
 expand.onclick=()=>{
  const open=!expanded()
  visible().forEach(d=>reveal(d,open))
  label()
 }
 function filter(){
  searchIndex??=chaptersUI.flatMap(chapter=>{
   const title=chapter.querySelector('h3').textContent
   return Array.from(chapter.querySelectorAll('.row'),row=>normalize([chapter.dataset.course,title,row.lastElementChild.textContent].join(' ')))
  })
  const query=normalize(input.value)
  if(query&&!previous)previous=chaptersUI.map(d=>d.open&&!d.dataset.closing)
  const terms=query.split(' ')
  let total=0
  chaptersUI.forEach((d,c)=>{
   let count=0
   d.querySelectorAll('.row').forEach(row=>{
    row.hidden=!terms.every(term=>searchIndex[row.dataset.lesson].includes(term))
    if(!row.hidden)count++
   })
   d.hidden=!count
   total+=count
   const counter=d.querySelector('.chapter-count')
   counter.dataset.original??=counter.textContent
   counter.textContent=query?count+(count===1?' match':' matches'):counter.dataset.original
   reveal(d,query?!!count:previous?.[c]??d.open,false)
  })
  document.querySelectorAll('.course-heading').forEach(h=>{
   h.hidden=!chaptersUI.some(ch=>!ch.hidden&&ch.dataset.course===h.dataset.course)
  })
  if(!query)previous=null
  tally.textContent=query?total+(total===1?' lesson found':' lessons found'):totals
  $('.empty').hidden=!!total
  label()
 }
 input.oninput=filter
 $('#courseJump').onchange=e=>{
  if(!e.target.value)return
  input.value=''
  filter()
  const target=[...document.querySelectorAll('.course-heading')].find(el=>el.dataset.course===e.target.value)
  target?.scrollIntoView({block:'start'})
  target?.nextElementSibling.querySelector('summary')?.focus({preventScroll:true})
  e.target.value=''
 }
 $('.empty button').onclick=()=>{input.value='';filter();input.focus()}
 tally.textContent=totals
 label()
 return plays
}
function mountProviders(){
 const frame=$('.providers'),track=frame.firstElementChild,list=track.firstElementChild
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
 return ()=>{
  view.disconnect()
  resize.disconnect()
  cancelAnimationFrame(job)
  reducedMotion.removeEventListener('change',syncMotion)
 }
}
async function confirmedSave({render,savePrint}){
 render('saving')
 try{await savePrint();render('saved')}catch{render('error')}
}
function home(showIntro){
 const plays=mountOutline()
 const painted=drawLandscape($('.scene canvas'))
 drawLandscape($('.wire canvas'),true)
 const slider=$('.slider'),demo=$('#trySave'),card=$('.compare'),reset=$('#resetSave')
 const labels=card.querySelectorAll('.figurelabel'),wire=card.querySelector('.wire'),divider=card.querySelector('.divider')
 let tween=0,limit=100,intro=showIntro&&!reducedMotion.matches
 function updateButton(){
  const covered=slider.valueAsNumber>limit
  if(demo.inert!==covered)demo.inert=covered
 }
 const comparisonSize=new ResizeObserver(()=>{
  limit=95-100*demo.offsetWidth/card.offsetWidth
  updateButton()
 })
 comparisonSize.observe(card)
 comparisonSize.observe(demo)
 let sketch
 function stopSlide(){
  intro=false
  sketch?.clear();sketch=null
  cancelAnimationFrame(tween);tween=0
 }
 function move(){
  const v=slider.valueAsNumber,pct=Math.round(v)
  wire.style.setProperty('--cut',v+'%')
  slider.style.setProperty('--offset',v+'cqi')
  divider.style.transform='translateX(calc('+v+'cqi - 50%))'
  const description=pct+'% wireframe, '+(100-pct)+'% working interface'
  if(slider.getAttribute('aria-valuetext')!==description)slider.setAttribute('aria-valuetext',description)
  updateButton()
  labels.forEach(b=>{
   const pressed=String(Number(b.dataset.cut)===v)
   if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed)
  })
 }
 slider.oninput=()=>{stopSlide();move()}
 slider.addEventListener('pointerdown',stopSlide)
 const settle=animateComparison(slider,move)
 function slideTo(to,duration=430){
  stopSlide();settle()
  const from=Number(slider.value),start=performance.now()
  function step(now){
   if(!card.isConnected)return
   const t=reducedMotion.matches?1:Math.min(1,(now-start)/duration)
   slider.value=from+(to-from)*(1-(1-t)**3)
   move()
   tween=t<1?requestAnimationFrame(step):0
  }
  step(start)
 }
 mountProviders()
 courseMotion(intro,plays)
 if(intro){
  slider.value=100
  sketch=sketchBlueprint(card)
  Promise.all([painted,sketch.finished]).then(()=>{if(intro&&card.isConnected)slideTo(37,1050)})
 }
 move()
 labels.forEach(b=>b.onclick=()=>slideTo(Number(b.dataset.cut)))
 slider.addEventListener('keydown',e=>{
  stopSlide()
  const byKey={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}
  if(!(e.key in byKey))return
  e.preventDefault()
  slider.value=Number(slider.value)+byKey[e.key];move()
 })
 const hint=$('.try-hint span'),status=$('#saveStatus')
 const states={
  idle:['Landscape series',hint.textContent],
  saving:['Saving to collection…',''],
  error:['Couldn’t save this print.','Try again.'],
  saved:['In your collection','']
 }
 function render(state){
  demo.dataset.state=state
  demo.setAttribute('aria-disabled',String(state==='saving'||state==='saved'))
  demo.innerHTML=buttonLabel(state)
  status.textContent=states[state][0]
  hint.textContent=states[state][1]
  reset.hidden=state!=='error'&&state!=='saved'
  if(!reducedMotion.matches){
   status.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:220})
   if(state==='saved')demo.animate([{scale:'1',easing:'ease-in-out'},{scale:'1.045',easing:'ease-in-out'},{scale:'1'}],{duration:360})
  }
 }
 demo.onclick=()=>{
  const state=demo.dataset.state
  if(state==='saving'||state==='saved')return
  slideTo(0)
  confirmedSave({render,savePrint:()=>new Promise((resolve,reject)=>setTimeout(state==='error'?resolve:reject,950))})
 }
 reset.onclick=()=>{render('idle');slideTo(37);slider.focus({preventScroll:true})}
}
home(!location.hash)
