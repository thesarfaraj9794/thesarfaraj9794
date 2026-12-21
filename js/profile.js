(() => {
 const g=window.gsap;if(!g)return;
 const hero=document.querySelector('#hero'),motion=document.querySelector('#motion'),cube=document.querySelector('#cube');
 const query=window.matchMedia('(prefers-reduced-motion: reduce)');
 const fine=window.matchMedia('(hover: hover) and (pointer: fine)');
 if(!hero||!motion||!cube)return;
 g.set(cube,{rotationX:-25,rotationY:40});
 const spin=g.to(cube,{rotationY:400,duration:9,repeat:-1,ease:'none',paused:true});
 let playing=!query.matches;
 function update(value){
  playing=value;
  hero.src=value?hero.dataset.animated:'./assets/banners/hero.svg';
  value?spin.play():spin.pause();
  motion.textContent=value?'Pause motion':'Play motion';
  motion.setAttribute('aria-pressed',String(!value));
  if(!value)document.querySelectorAll('.tilt').forEach(el=>{g.killTweensOf(el);g.set(el,{rotationX:0,rotationY:0});});
 }
 motion.hidden=false;update(playing);
 motion.addEventListener('click',()=>update(!playing));
 query.addEventListener('change',e=>update(!e.matches));
 document.querySelectorAll('.tilt').forEach(el=>{
  g.set(el,{transformPerspective:1200});
  el.addEventListener('pointermove',e=>{if(!playing||!fine.matches)return;const r=el.getBoundingClientRect();g.to(el,{rotationX:-(e.clientY/r.height-r.top/r.height-.5)*5,rotationY:(e.clientX/r.width-r.left/r.width-.5)*6,duration:.3,overwrite:'auto'});});
  el.addEventListener('pointerleave',()=>g.to(el,{rotationX:0,rotationY:0,duration:.35,overwrite:'auto'}));
 });
})();
