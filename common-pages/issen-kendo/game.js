const scene=document.getElementById('scene');
function select(selector,change){
  const options=Array.from(document.querySelectorAll(selector));
  options.forEach((option,index)=>option.addEventListener('click',()=>{
    options.forEach(button=>button.setAttribute('aria-pressed',String(button===option)));
    change(option,index);
  }));
}
select('.choices button',button=>{
  scene.src='art/'+button.dataset.image+'.jpg';
  scene.alt=button.dataset.alt;
});
select('.rival',(_,index)=>{
  document.querySelectorAll('.quote>div').forEach((div,i)=>div.hidden=i!==index);
});
