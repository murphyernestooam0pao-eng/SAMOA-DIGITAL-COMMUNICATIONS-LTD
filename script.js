document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('sdc-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='SUMMONING...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ LEGENDARY';b.style.boxShadow='0 0 30px rgba(212,160,57,.35)';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.boxShadow=''},3000)},1500)})}
    // Golden dust + regal sparkles + faint cat silhouettes
    const cv=document.getElementById('legend-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const items=[];
    for(let i=0;i<40;i++){const type=Math.random();items.push({x:Math.random()*w,y:Math.random()*h,type:type>.85?'sparkle':'dust',r:type>.85?Math.random()*2+1:Math.random()*1.2+.3,o:Math.random()*(type>.85?.08:.06)+(type>.85?.03:.01),vy:-(Math.random()*.12+.03),vx:(Math.random()-.5)*.08,phase:Math.random()*Math.PI*2,color:Math.random()>.4?'212,160,57':'232,196,104'})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.008;
    items.forEach(p=>{p.x+=p.vx+Math.sin(t+p.phase)*.12;p.y+=p.vy;
    if(p.y<-15){p.y=h+15;p.x=Math.random()*w}
    const fl=.4+.6*Math.sin(t*2.5+p.phase);
    if(p.type==='sparkle'){
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(t+p.phase);
    const s=p.r*fl;
    ctx.beginPath();ctx.moveTo(0,-s*2);ctx.lineTo(s*.4,0);ctx.lineTo(0,s*2);ctx.lineTo(-s*.4,0);ctx.closePath();
    ctx.fillStyle=`rgba(${p.color},${p.o*fl})`;ctx.fill();
    ctx.beginPath();ctx.moveTo(-s*2,0);ctx.lineTo(0,s*.4);ctx.lineTo(s*2,0);ctx.lineTo(0,-s*.4);ctx.closePath();
    ctx.fillStyle=`rgba(${p.color},${p.o*fl*.6})`;ctx.fill();
    ctx.beginPath();ctx.arc(0,0,s*3,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*fl*.06})`;ctx.fill();
    ctx.restore()}else{
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*fl,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*fl})`;ctx.fill()}});
    requestAnimationFrame(dr)}dr()}
});
