// Preencha quando o repositório técnico estiver público.
const projectRepo = "";
// Adicione objetos {pt:"Título",en:"Title",url:"data/arquivo.csv",info:"..."} para arquivos públicos.
const datasets = [];
const $ = id=>document.getElementById(id);
let english=false, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
try{english=localStorage.getItem('language')==='en'}catch{}
let pick=0;
const choices=[...document.querySelectorAll('figcaption button:not(#play)')];
choices.forEach((b,i)=>b.onclick=()=>{pick=i;animate()});
function animate(){
 choices.forEach((b,i)=>b.setAttribute('aria-pressed',pick===i));
 drawPlot(pick,english,playing);
 $('play').textContent=playing?(english?'Ⅱ Pause':'Ⅱ Pausar'):(english?'▶ Play':'▶ Animar');
}
function render(){
 const lang=english?'en':'pt';
 document.documentElement.lang=english?'en':'pt-BR';
 document.querySelectorAll('[data-t]').forEach(x=>x.textContent=x.dataset.t.split('|')[+english]);
 for(const l of ['pt','en']) $(l).setAttribute('aria-pressed',lang===l);
 if(projectRepo){$('repo').hidden=false;$('repo').href=projectRepo}
 $('files').replaceChildren();
 for(const row of datasets){
 const a=document.createElement('a');a.href=row.url;a.textContent=row[lang]+' ↓';a.download='';
 const p=document.createElement('p');p.textContent=row.info;$('files').append(a,p);
 }
 animate();navigate()
}
function navigate(){
 const id=['#projects','#data'].includes(location.hash)?location.hash.slice(1):'about';
 document.querySelectorAll('main').forEach(x=>x.hidden=x.id!==id);
 document.querySelectorAll('.tabs a').forEach(x=>x.setAttribute('aria-current',x.hash==='#'+id?'page':'false'));
 window.scrollTo(0,0)
}
for(const l of ['pt','en']) $(l).onclick=()=>{english=l==='en';try{localStorage.setItem('language',l)}catch{}render()};
$('play').onclick=()=>{playing=!playing;animate()};
window.onhashchange=navigate;render();
