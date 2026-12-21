const $=selector=>document.querySelector(selector);
const nav=$('#nav'),menu=$('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
const links=Array.from(nav.querySelectorAll('a'));
const sections=Array.from(document.querySelectorAll('main>section[id]'));
function track(){
  const active=sections.filter(s=>s.getBoundingClientRect().top<window.innerHeight*.38).pop();
  links.forEach(a=>a.classList.toggle('current',a.hash==='#'+active?.id))
}
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track);
const messages={
contact:['مرحبًا علا، أودّ الاستفسار عن جلساتكِ.','Hello Ola, I’d like to ask about your coaching sessions.'],
free:['مرحبًا علا، أرغب في حجز جلسة استكشافية مجانية. ما المواعيد المتاحة؟','Hello Ola, when are you available for a free discovery call?'],
one:['مرحبًا علا، أودّ حجز جلسة ومضة.','Hello Ola, I’d like to book a Wamda session.'],
seed:['مرحبًا علا، أودّ حجز باقة بذرة.','Hello Ola, I’d like to book the Bathra package.'],
roots:['مرحبًا علا، أودّ حجز باقة جذور.','Hello Ola, I’d like to book the Juthoor package.'],
work:['مرحبًا علا، ما الورش القادمة ومواعيدها؟','Hello Ola, what workshops are coming up?'],
team:['مرحبًا علا، نودّ مناقشة ورشة تدريبية لفريقنا.','Hello Ola, we’d like to discuss a workshop for our team.'],
teen:['مرحبًا علا، أودّ الاستفسار عن جلسات المراهقات.','Hello Ola, I’d like to ask about coaching for teenage girls.']
};
const bilingual=Array.from(document.querySelectorAll('[data-en]'));
bilingual.forEach(n=>n.dataset.ar=n.textContent);
const initialTitle=document.title;
const pageURL=new URL(location.href);
let english=pageURL.searchParams.get('lang')==='en';
// Preserve section links from the previous site.
const previousSections=new Map([['#hero','home'],['#aboutme','about'],['#previousproject','workshops'],['#Testimonials','voices']]);
const destination=previousSections.get(location.hash);
if(destination)location.replace('#'+destination);
function render(){
 const lang=english?'en':'ar';
 document.documentElement.lang=lang;
 document.documentElement.dir=english?'ltr':'rtl';
 document.title=english?'Ola Tarabay | Relationship & emotional intelligence coach':initialTitle;
 bilingual.forEach(n=>n.textContent=n.dataset[lang]);
 document.querySelectorAll('[data-wa]').forEach(n=>{
  n.href='https://wa.me/971508780362?text='+encodeURIComponent(messages[n.dataset.wa][Number(english)]);
  n.target='_blank';n.rel='noopener noreferrer';
 });
 renderVoices(english);
 track()

}
$('#lang').onclick=()=>{
 english=!english;
 render();
 const url=new URL(location.href);
 if(english)url.searchParams.set('lang','en');
 else url.searchParams.delete('lang');
 if(location.protocol.startsWith('http'))history.replaceState(null,'',url);
};
render();
