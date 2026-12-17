
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('[data-celebrate]');
 if(btn) btn.addEventListener('click',()=>{
  const colors=['#f28cab','#e7b65d','#b99bd5','#f6c9a5','#d85c82'];
  for(let i=0;i<65;i++){const e=document.createElement('i');e.className='confetti';e.textContent=['✦','♥','✿','•'][Math.floor(Math.random()*4)];e.style.left=Math.random()*100+'vw';e.style.color=colors[Math.floor(Math.random()*colors.length)];e.style.fontSize=(10+Math.random()*18)+'px';e.style.animationDuration=(3+Math.random()*3)+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),6500)}
 });
});
