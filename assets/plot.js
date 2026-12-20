// Synthetic surfaces. x and y are normalized coordinates in [-1,1].
const drawPlot=(()=>{
 const c=document.getElementById('plot'),ctx=c.getContext('2d'),el=id=>document.getElementById(id);
 const path=[[.95,-.86]];
 // J = mean squared error for a standardized feature taking values -2 and 2.
 for(let i=0;i<32;i++){
  let [x,y]=path[i];path.push([x-.07*2*x,y-.07*8*y])
 }
 let mode=-1,en,run,time=0,last=0,angle=0,start=null;
 const tr=(pt,eng)=>en?eng:pt;
 function paint(){
  const w=c.clientWidth;if(!w)return;
  const ratio=Math.min(3,devicePixelRatio||1),W=Math.round(w*ratio);
  if(c.width!==W){c.width=W;c.height=Math.round(W/1.85)}
  ctx.setTransform(W/600,0,0,W/600,0,0);ctx.clearRect(0,0,600,330)
  const a=.68+angle+.34*Math.sin(time*.32),co=Math.cos(a),si=Math.sin(a);
  const cost=Math.round(6200+1300*Math.sin(time*.55)),step=Math.min(32,Math.floor(time*3)%44);
  const f=(x,y)=>mode===0?9-1.7*x*x-1.45*y*y+.65*x*y:mode===1?(115+35*x)*(60+20*y)-cost:x*x+4*y*y;
  const project=(x,y,z)=>[300+165*(co*x-si*y),220+56*(si*x+co*y)-z*154];
  const point=(x,y)=>{const v=f(x,y);return project(x,y,mode===0?(v-5.2)/3.8:mode===1?(v+3500)/10600:v/5)};
  function line(arr,color,width=1){
   ctx.beginPath();arr.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
  }
  for(let i=-1;i<=1;i+=.25){
   line([project(i,-1,0),project(i,1,0)],'#1b3540');line([project(-1,i,0),project(1,i,0)],'#1b3540')
  }
  const seq=Array.from({length:65},(_,i)=>i/32-1);
  for(const x of seq)for(const y of seq){
   const v=f(x,y),[u,b]=point(x,y),k=mode===0?(9-v)/3.8:mode===1?(v<0?1:0):v/5;
   ctx.fillStyle=mode===1&&v<0?'#65adf1':'rgb('+Math.round(148-98*k)+','+Math.round(252-115*k)+','+Math.round(175+18*k)+')';
   ctx.globalAlpha=.65+.23*Math.cos(5*(x+y)-time*2);ctx.beginPath();ctx.arc(u,b,1.55,0,7);ctx.fill()
  }
  ctx.globalAlpha=1;
  let track,msg,legend,title;
  const num=(v,n=0)=>v.toLocaleString(en?'en-US':'pt-BR',{minimumFractionDigits:n,maximumFractionDigits:n});
  if(mode===0){
   const t=Math.min(1,(time%10)/7);
   track=seq.map(q=>{let r=(1-t*(q+1)/2)**2;return [-r,.87*r]});
   const [x,y]=track.at(-1);
   title=tr('Resposta do milho à adubação','Corn yield response to nutrients');
   msg='N '+num(100+100*x,1)+' · P '+num(50+50*y,1)+' kg/ha  →  '+num(f(x,y),2)+' t/ha';
   legend=tr('Máximo simulado de 9 t/ha com 100 kg de N e 50 kg de P por hectare.','Simulated peak of 9 t/ha at 100 kg N and 50 kg P per hectare.')
  }else if(mode===1){
   track=seq.map(x=>[x,(cost/(115+35*x)-60)/20]).filter(p=>Math.abs(p[1])<=1);
   title=tr('Soja · Fronteira entre lucro e prejuízo','Soybeans · Break-even curve');
   msg=tr('Custo ','Cost ')+'R$ '+num(cost)+'/ha · 60 sc/ha → R$ '+num(cost/60,2)+'/sc';
   legend=tr('Preço × produtividade − custo. Verde indica lucro, azul indica perda e a curva branca marca o equilíbrio.','Price × yield − cost. Green indicates profit, blue indicates loss and the white curve marks break-even.')
  }else{
   track=path.slice(0,step+1);
   title=tr('Previsão de produtividade · Gradiente descendente','Yield prediction · Gradient descent');
   msg=tr('Iteração ','Step ')+step+' · α = '+num(.07,2)+' · MSE = '+num(f(...path[step]),4);
   legend=tr('A cada passo, o modelo linear ajusta dois parâmetros para reduzir o erro quadrático médio.','At each step, the linear model adjusts two parameters to reduce mean squared error.')
  }
  line(track.map(p=>point(...p)),'#fff',2.2);
  const [u,b]=mode===1?point((cost/60-115)/35,0):point(...track.at(-1));
  ctx.shadowBlur=14;ctx.shadowColor='#ffe69a';ctx.fillStyle='#ffe69a';ctx.beginPath();ctx.arc(u,b,5,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle='#b1cad1';ctx.font='15px monospace';ctx.textAlign='center';
  (mode===0?['N','P']:mode===1?[tr('Preço','Price'),tr('Sacas/ha','Bags/ha')]:['Δβ₀','Δβ₁']).forEach((label,i)=>{
   let [x,y]=project(i?0:1.18,i?1.18:0,0);ctx.fillText(label,x,y+14)
  });
  el('model').textContent=title;el('metrics').textContent=msg;el('legend').textContent=tr('Simulação · ','Simulation · ')+legend;c.setAttribute('aria-label',title+' '+msg)
 }
 function tick(now){
  if(run&&c.offsetWidth&&!document.hidden&&now-last>=40){time+=Math.min(.1,(now-last)/1000);last=now;paint()}
  requestAnimationFrame(tick)
 }
 c.onpointerdown=e=>{start=e.clientX;c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(start!==null){angle+=(e.clientX-start)*.01;start=e.clientX;paint()}};
 c.onlostpointercapture=()=>start=null;
 new ResizeObserver(paint).observe(c);requestAnimationFrame(tick);
 return (m,l,r)=>{if(m!==mode){time=0;angle=0}mode=m;en=l;run=r;paint()}
})();
