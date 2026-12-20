const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced && window.gsap) gsap.from('#intro > *',{y:22,opacity:0,duration:.65,stagger:.08});
function init(T){
  const host=document.querySelector('#scene'),button=document.querySelector('button');
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.1,50);
  camera.position.set(0,6,10);camera.lookAt(0,0,0);
  const stack=new T.Group();scene.add(stack);
  stack.rotation.y=-.74;
  scene.add(new T.HemisphereLight(0xffffff,0x9999ff,1.7));
  const key=new T.DirectionalLight(0xfffaff,2.1);
  key.position.set(-3,7,4);scene.add(key);
  const shape=new T.Shape();
  shape.moveTo(-1.35,-1.6);
  shape.lineTo(1.35,-1.6);shape.quadraticCurveTo(1.6,-1.6,1.6,-1.35);
  shape.lineTo(1.6,1.35);shape.quadraticCurveTo(1.6,1.6,1.35,1.6);
  shape.lineTo(-1.35,1.6);shape.quadraticCurveTo(-1.6,1.6,-1.6,1.35);
  shape.lineTo(-1.6,-1.35);shape.quadraticCurveTo(-1.6,-1.6,-1.35,-1.6);
  const geo=new T.ExtrudeGeometry(shape,{depth:.14,bevelThickness:.06,bevelSize:.06,bevelSegments:6});
  geo.center();geo.rotateX(-Math.PI/2);
  const tiles=[0xa58aff,0x37486a,0xc3ff55].map((color,i)=>{
    const tile=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.39,metalness:.15}));
    tile.position.y=(i-1)*.81;stack.add(tile);return tile;
  });
  const ink=new T.MeshBasicMaterial({color:0x111c29});
  const mark=new T.Group();tiles[2].add(mark);mark.rotation.y=.74;
  for(const [a,b,c,d] of [[-.5,-.45,-1.03,0],[-1.03,0,-.5,.45],[.5,-.45,1.03,0],[1.03,0,.5,.45],[.2,-.66,-.2,.66]]){
    const line=new T.Mesh(new T.BoxGeometry(Math.hypot(c-a,d-b)+.08,.02,.14),ink);
    line.rotation.y=-Math.atan2(d-b,c-a);line.position.set((a+c)/2,.14,(b+d)/2);mark.add(line);
  }
  const ring=new T.Mesh(new T.TorusGeometry(2.78,.008,8,160),new T.MeshBasicMaterial({color:0x8275b3}));
  ring.rotation.set(1.28,.48,0);scene.add(ring);
  const dot=new T.Mesh(new T.SphereGeometry(.08),new T.MeshBasicMaterial({color:0xcbff70}));
  dot.position.x=2.78;ring.add(dot);
  function draw(){renderer.render(scene,camera)}
  function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientWidth,false);draw()}
  resize();host.append(renderer.domElement);host.style.background='none';new ResizeObserver(resize).observe(host);
  let expanded=false;
  button.hidden=false;
  button.onclick=()=>{
    expanded=!expanded;button.textContent=expanded?'Bring layers together':'Separate layers';
    tiles.forEach((tile,i)=>gsap.to(tile.position,{y:(i-1)*(expanded?1.48:.81),duration:reduced?0:.7,ease:'power3.out',overwrite:true,onUpdate:draw}));
  };
  let last;
  host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);last=e.clientX};
  host.onpointermove=e=>{if(last!=null){stack.rotation.y+=(e.clientX-last)*.01;last=e.clientX;draw()}};
  host.onlostpointercapture=()=>last=null;
  if(!reduced){
    gsap.to(stack.position,{y:.13,yoyo:true,repeat:-1,duration:2,ease:'sine.inOut'});
    gsap.to(ring.rotation,{z:Math.PI*2,duration:18,ease:'none',repeat:-1});
    new IntersectionObserver(([entry])=>renderer.setAnimationLoop(entry.isIntersecting?draw:null)).observe(host);
  }
}
try{if(window.THREE && window.gsap)init(THREE)}catch(error){console.warn('Using SVG fallback',error)}
