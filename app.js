(() => {
 const tabs=[...document.querySelectorAll('[role="tab"]')];
 const panels=[...document.querySelectorAll('[role="tabpanel"]')];
 const all=document.getElementById('all-menu');
 const list=document.querySelector('[role="tablist"]');
 let current=0;
 function select(index,focus=false){
  current=index;
  tabs.forEach((tab,i)=>{
   const active=i===index;
   tab.setAttribute('aria-selected',String(active));
   tab.tabIndex=active?0:-1;
   panels[i].classList.toggle('active',active);
   panels[i].classList.remove('show-all');
  });
  all.textContent='Show full menu';
  all.setAttribute('aria-pressed','false');
  if(focus) tabs[index].focus({preventScroll:true});
  if(index!==0 || focus){
   const tab=tabs[index];
   if(list.scrollWidth>list.clientWidth) list.scrollLeft=Math.max(0,tab.offsetLeft-(list.clientWidth-tab.offsetWidth)/2);
  }
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>select(i));
  tab.addEventListener('keydown',event=>{
   let next=null;
   if(event.key==='ArrowRight') next=(i+1)%tabs.length;
   if(event.key==='ArrowLeft') next=(i-1+tabs.length)%tabs.length;
   if(event.key==='Home') next=0;
   if(event.key==='End') next=tabs.length-1;
   if(next!==null){event.preventDefault();select(next,true);}
  });
 });
 all.addEventListener('click',()=>{
  if(all.getAttribute('aria-pressed')==='true'){
   select(current);
   document.getElementById('menu').scrollIntoView();
  }else{
   panels.forEach(p=>p.classList.add('show-all'));
   tabs.forEach(t=>t.setAttribute('aria-selected','false'));
   all.textContent='Show one category';
   all.setAttribute('aria-pressed','true');
  }
 });
 select(0);
})();
