const renderVoices = (() => {
 const translations = {
  1:'You helped me see things I couldn’t see before. I’m grateful for your kindness, gentleness and the way you talk things through.',
  2:'Through your questions I found solutions I hadn’t seen and made decisions that helped me in my life.',
  3:'Dear Ola, thank you so much for the wonderful, wonderful session. It made such a difference to me.',
  4:'The session was so helpful. It brought things to light that I hadn’t noticed. I really benefited.',
  5:'For the first time in four years I felt such relief. I found someone who listened, advised me and offered solutions.',
  6:'We learned so much. May God bless you with more of His grace, joy and wisdom.',
  7:'You have a way of going deep while making it feel safe, helping someone find themselves and their true goal.',
  8:'You can go deep and keep things simple at the same time. Your observations are always clear and specific.',
  9:'I really enjoyed the session and felt lighter afterwards.',
  10:'You encouraged me to go for it. Thank you! I took the test and passed.',
  11:'There were traits I thought were weaknesses. You turned them into strengths with such ease, grace and charm.',
  12:'I learned when and how to give others a chance in relationships and how to set healthy boundaries.',
  14:'I want to thank Coach Ola for helping me take that step and understand myself better.',
  15:'In just two sessions, you helped me rethink how I saw life, stop thinking negatively and feel hopeful.',
  16:'Every word you say goes straight to my heart. I see myself in every topic you talk about.',
  17:'With each session I discovered more about myself. Most importantly, I loved myself more.',
  18:'Your approach, your questions and your style are absolutely wonderful.',
  19:'Wonderful! You shed light on parenting, helping us rethink how we raise our children and start conversations with them.',
  20:'Today I see life more positively, and the fear I felt inside is gone.',
  21:'Wonderful, Coach Ola. So many people have lived this. As you said, self-confidence leads to the most beautiful feeling.'
 };
 const container=get('#bubbles');
 const nextNote=bag();
 const slots=Array.from({length:3},()=>container.appendChild(document.createElement('div')));
 const visible=slots.map(()=>nextNote());
 const toggle=get('#pause-voices');
 const meter=get('#voices .timer div');
 let en=false,paused=false,inView=false,position=0,elapsed=0,frame=null,last=null;
 function paint(i){
  const [id,arabic]=visible[i];
  const message=document.createElement('button');
  message.type='button';
  message.className='bubble entrance';
  message.dataset.id=id;
  message.setAttribute('aria-haspopup','dialog');
  const label=en?(id===19||id===21?'Comment':'Message'):tag(id);
  const action=en?(id===12?'Read both parts':'Read original'):original(id);
  message.innerHTML='<span class="words"></span><span class="small">'+label+'<span>'+action+' <svg aria-hidden="true"><use href="#paper"/></svg></span></span>';
  message.firstChild.textContent=en?'“'+translations[id]+'”':'«'+arabic+'»';
  slots[i].replaceChildren(message);
 }
 function tick(now){
  if(last!==null)elapsed+=Math.min(250,now-last);
  last=now;
  if(elapsed>=5000){
   elapsed-=5000;
   visible[position]=nextNote();
   paint(position);
   position=(position+1)%slots.length;
  }
  meter.style.transform='scaleX('+(elapsed/5000)+')';
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  const running=inView&&!document.hidden&&!paused&&!modal.open&&!container.matches(':has(:focus-visible)');
  if(running&&frame===null)frame=requestAnimationFrame(tick);
  if(!running&&frame!==null){cancelAnimationFrame(frame);frame=null;last=null}
 }
 function labelToggle(){
  const title=paused?(en?'Resume messages':'استئناف العرض'):(en?'Pause messages':'إيقاف مؤقت');
  toggle.title=title;
  toggle.setAttribute('aria-label',title);
  toggle.setAttribute('aria-pressed',String(paused));
 }
 toggle.onclick=()=>{paused=!paused;labelToggle();sync()};
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe(container);
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['open']});
 container.addEventListener('focusin',sync);
 container.addEventListener('focusout',()=>queueMicrotask(sync));
 return function(english){
  en=english;
  modal.setAttribute('aria-label',en?'Original message':'الرسالة الأصلية');
  get('.close').setAttribute('aria-label',en?'Close':'إغلاق');
  slots.forEach((_,i)=>paint(i));
  labelToggle();
  sync();
 };
})();
