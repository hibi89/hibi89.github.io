(() => {
  const root = document.documentElement
  const canvas = document.getElementById('crystals')
  const ctx = canvas.getContext('2d')
  const toggle = document.getElementById('crystal-toggle')
  if (!ctx) return
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const key = 'hibi.portfolio.crystals'
  let setting
  try { setting = localStorage.getItem(key) } catch {}
  const enabled = () => setting ? setting === 'on' : !reduce.matches
  const rand = (a,b) => a + Math.random()*(b-a)
  const tau = Math.PI*2
  // Every motif is a sixfold branched crystal, including the distant layer.
  function crystal(style) {
    const path = new Path2D()
    for (let i=0;i<6;i++) {
      const a=i*tau/6, c=Math.cos(a), s=Math.sin(a)
      const line=(x,y,u,v)=>{
        path.moveTo(c*x-s*y,s*x+c*y)
        path.lineTo(c*u-s*v,s*u+c*v)
      }
      line(0,0,12,0)
      for (const sign of [-1,1]) {
        line(6.6,0,9.7,sign*3.2)
        if (style!==1) line(4,0,6,sign*2.1)
        if (style===2) line(9.4,0,11.1,sign*1.65)
      }
      if (style===1) line(3.4,0,1.7,2.944)
    }
    return path
  }
  const shapes=[0,1,2].map(crystal)
  const guards = [...document.querySelectorAll('.top,.lead,.rail,.row,.card,#more,.engineering,#about,footer,.pf-count,#crystal-toggle')]
  const hero = document.querySelector('.hero')
  let width,height,flakes,rects,bounds,dirty=true,frame,last
  function resize(){
    width=innerWidth
    height=innerHeight
    const dpr=Math.min(devicePixelRatio||1,2)
    canvas.width=Math.round(width*dpr)
    canvas.height=Math.round(height*dpr)
    ctx.setTransform(dpr,0,0,dpr,0,0)
    ctx.lineCap='round'
    const count=Math.min(50,Math.max(12,Math.round(width*height/34000)))
    flakes=Array.from({length:count},(_,i)=>{
      const depth=Math.random()
      return {x:rand(0,width),y:rand(-16,height),phase:rand(0,tau),angle:rand(0,tau),
        spin:rand(.12,.48)*(i%2?1:-1),shape:shapes[i%3],
        speed:18+depth*30,size:(.58+depth*.72)*(width<600?.83:1),opacity:.19+.38*depth}
    })
    dirty=true
  }
  function draw(now){
    frame=requestAnimationFrame(draw)
    if(now-last<31)return
    const dt=Math.min(.08,(now-last)/1000)
    last=now
    if(dirty){
      bounds=hero.getBoundingClientRect()
      rects=guards.map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.bottom>-40&&r.top<height+40)
      dirty=false
    }
    ctx.clearRect(0,0,width,height)
    const light=root.classList.contains('light')
    for(const f of flakes){
      f.y+=dt*f.speed
      f.x+=dt*(Math.sin(now*.00046)*9+Math.sin(now*.001+f.phase)*16)
      f.angle+=dt*f.spin
      if(f.y>height+20){f.y=-20;f.x=rand(0,width)}
      if(f.x>width+20)f.x=-20
      if(f.x< -20)f.x=width+20
      let space=35
      for(const r of rects)space=Math.min(space,Math.max(r.left-f.x,f.x-r.right,r.top-f.y,f.y-r.bottom))
      const fade=Math.min(1,(space-f.size*9)/18)
      if(fade<=0)continue
      const inHero=f.y>=bounds.top&&f.y<=bounds.bottom
      // Keep the runner's face clear even on the narrow portrait crop.
      if(inHero&&hero.dataset.scene==='run'&&f.y<bounds.top+bounds.height*.5&&f.x>width*.62&&f.x<width*.91)continue
      ctx.save()
      ctx.translate(f.x,f.y)
      ctx.rotate(f.angle)
      ctx.scale(f.size,f.size)
      ctx.lineWidth=1.55/Math.sqrt(f.size)
      ctx.strokeStyle=light&&!inHero?'#416589':'#e2f5ff'
      ctx.globalAlpha=f.opacity*fade*(inHero?1:.63)
      ctx.stroke(f.shape)
      ctx.restore()
    }
  }
  function sync(){
    const on=enabled()
    toggle.hidden=false
    toggle.setAttribute('aria-pressed',String(on))
    toggle.title=on?'눈결정 효과 끄기':'눈결정 효과 켜기'
    cancelAnimationFrame(frame)
    canvas.hidden=!on||document.hidden||!!document.querySelector('dialog[open]')
    if(!canvas.hidden){
      if(!flakes||width!==innerWidth||height!==innerHeight)resize()
      dirty=true
      last=0
      frame=requestAnimationFrame(draw)
    }
  }
  toggle.onclick=()=>{
    setting=enabled()?'off':'on'
    try{localStorage.setItem(key,setting)}catch{}
    sync()
  }
  const observer=new MutationObserver(sync)
  document.querySelectorAll('dialog').forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['open']}))
  new ResizeObserver(()=>dirty=true).observe(document.body)
  document.querySelector('.filters').addEventListener('click',()=>dirty=true)
  addEventListener('scroll',()=>dirty=true,{passive:true})
  addEventListener('resize',()=>{if(!canvas.hidden)resize()})
  document.addEventListener('visibilitychange',sync)
  reduce.addEventListener('change',sync)
  sync()
})()

