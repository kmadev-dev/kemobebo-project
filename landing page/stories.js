// Direct excerpts. The twelfth story has a second page.
const notes=[
 [1,'ونورتي حاجات قدامي كانت بعيدة عن اني اشوفها ممتنة جدا ليكي ولزوقك ورقتك واسلوبك المميز فى الحوار'],
 [2,'ووصلت بطرحك للأسئله معي لحلول مكنتش شايفاها واخدت قرارات افادتني في حياتي'],
 [3,'علا حبيبتي تسلمي بجد علي الجلسه الرائعه الرائعه فرقت معايا كتير اوي'],
 [4,'جلسة كانت مفيدة جدا ونورت عندي حاجات مكنتش واخدة بالي منها حقيقي استفدت'],
 [5,'بصراحه اول مره من أحس براحه كبيره من أربع سنين ولقيت حدا يسمعني ينصحني ويعطيني حلول'],
 [6,'ما شاء الله استفدنا كثير الله يزيدك من فضله ونعيمه ويرزقك الحكمة'],
 [7,'عندك قدرة ع الدخول في العمق بمنتهى السلامة و توصلي الواحد لنفسه و هدفه الحقيقي فعلاً'],
 [8,'بتقدري تدخلي في العمق وفي نفس الوقت بكل بساطه تحليلك دايما سلس ومحدد'],
 [9,'بصراحه كثير استمتعت بالجلسه وحسيت نفسي خفيفه من بعدها'],
 [10,'وحفزتني اتشجع. روح اعمله. وفعلا اشكرك. انا عملت الاختبار ونجحت فيه'],
 [11,'في صفات عندي كنت بعتقد انها نقاط ضعف بس انتي حولتيها عندي لنقاط قوة بكل سهولة ويسر وجمال وسحر'],
 [12,'اتعلمت متى وكيف اعطي فرص في العلاقات للآخرين و اصنع حدود صحية في العلاقات','شكراً على اجتهادك في عملك و رسالتك الإنسانية في مساعدة الآخرين'],
 [14,'و أنا من هذا المنطلق حابة أشكر كوتش علا اللي ساعدتني في إني أخطي هذي الخطوة و أفهم نفسي أكثر'],
 [15,'رغم انو جلستين خليتيني اعيد نظرتي للحياه ووقف تفكير السلبي وكون متفائله'],
 [16,'واي كلمة بتقوليها بتدخل قلبي على طول وكل موضوع بتتكلمي عنو بشوف نفسي جواهو'],
 [17,'وكل جلسة كنت بكتشف فيها نفسي اكتر وأهم شي اني كنت بحب نفسي اكتر'],
 [18,'طريقتك واسئلتك وأسلوبك أكثر من رائع'],
 [19,'رائعه تبارك الرحمن هاي التربيه الي تنورنا بيها ونعيد صياغتها باولادنا ونفتح معهم باب الحوار'],
 [20,'اليوم صرت أشوف الحياة بإيجابية أكبر، والخوف اللي كان بداخلي اختفى.'],
 [21,'رائعة كوتش علا واقع كثير عايشته من الناس ومثل ما قلتي الثقه بالنفس بتوصل لاحلى شعور']
];
const get=s=>document.querySelector(s);
const tag=id=>id===19||id===21?'من تعليقاتكنّ':'من رسائلكنّ';
const original=id=>id===12?'اقرئي الجزأين':'اقرئي الأصل';
const modal=get('#full');
const gallery=get('#images');
function expand(id){
 const note=notes.find(item=>item[0]===id);
 if(!note)return;
 const english=document.documentElement.lang==='en';
 const pages=id===12?[12,13]:[id];
 gallery.replaceChildren();
 pages.forEach((page,index)=>{
  const zoom=document.createElement('button');
  zoom.type='button';
  zoom.className='story-page';
  zoom.setAttribute('aria-pressed','false');
  const label=english?'Zoom original image':'تكبير الصورة الأصلية';
  zoom.setAttribute('aria-label',pages.length>1?label+' '+(index+1):label);
  const image=new Image(1080,1920);
  image.alt=note[index+1];
  image.lang='ar';
  image.src='stories/'+String(page).padStart(2,'0')+'.webp';
  image.onerror=()=>{
   const link=document.createElement('a');
   link.href=image.src;
   link.textContent=english?'Open original image':'افتحي الصورة الأصلية';
   zoom.replaceWith(link);
  };
  zoom.append(image);
  zoom.onclick=()=>{
   const enlarge=zoom.getAttribute('aria-pressed')!=='true';
   zoom.setAttribute('aria-pressed',String(enlarge));
   zoom.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
  };
  gallery.append(zoom);
 });
 modal.showModal();
 modal.scrollTop=0;
}
modal.addEventListener('close',()=>gallery.replaceChildren());
get('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.body.addEventListener('click',e=>{
 const el=e.target.closest('[data-id]');
 if(el) expand(Number(el.dataset.id));
});
function shuffle(arr){
 const pool=arr.slice();
 for(let i=pool.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[pool[i],pool[r]]=[pool[r],pool[i]]}
 return pool;
}
function bag(){
 let order=[],last=[];
 return function(){
  if(!order.length){
   const candidates=shuffle(notes);
   order=[...candidates.filter(v=>!last.includes(v)),...candidates.filter(v=>last.includes(v))];
  }
  const n=order.shift();last=[n,...last.slice(0,2)];return n;
 };
}
