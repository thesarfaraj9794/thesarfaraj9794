/** GSAP numeric 3D projection, pre-rendered to a looping profile-safe GIF. */
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const {execFileSync}=require('node:child_process');
const gsap=require('../vendor/gsap.min.js').gsap;
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets','banners'),temp=fs.mkdtempSync(path.join(root,'.hero-frames-'));
const state={yaw:Math.PI/4,tilt:-.35,bob:0,phase:0};
const tl=gsap.timeline({paused:true});
tl.to(state,{yaw:Math.PI/4+2*Math.PI,phase:2*Math.PI,duration:6,ease:'none'},0).to(state,{bob:-11,tilt:-.48,duration:1.5,ease:'sine.inOut'},0).to(state,{bob:8,tilt:-.22,duration:3,ease:'sine.inOut'},1.5).to(state,{bob:0,tilt:-.35,duration:1.5,ease:'sine.inOut'},4.5);
const verts=[[-62,-62,-62],[62,-62,-62],[62,62,-62],[-62,62,-62],[-62,-62,62],[62,-62,62],[62,62,62],[-62,62,62]];
const faces=[{i:[0,1,2,3],c:'url(#violet)'},{i:[4,5,6,7],c:'url(#pink)'},{i:[0,4,7,3],c:'url(#darkside)'},{i:[1,5,6,2],c:'url(#violet)'},{i:[0,1,5,4],c:'url(#top)'},{i:[3,2,6,7],c:'url(#darkside)'}];
const project=([x,y,z])=>{let c=Math.cos(state.yaw),s=Math.sin(state.yaw),xx=x*c-z*s,zz=x*s+z*c,tt=Math.cos(state.tilt),ts=Math.sin(state.tilt),yy=y*tt-zz*ts,q=y*ts+zz*tt,k=470/(470-q);return {x:954+xx*k,y:224+state.bob+yy*k,z:q}};
const txt=(x,y,s,fs,c,w=700,anchor='start')=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${fs}" fill="${c}" font-weight="${w}" text-anchor="${anchor}">${s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`;
const pill=(x,y,w,name,color)=>`<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="#201235" stroke="#9d62c4" stroke-opacity=".8"/><circle cx="${x+21}" cy="${y+20}" r="6" fill="${color}"/>${txt(x+36,y+26,name,19,'#f7e9ff',700)}`;
function frame(){
 const p=verts.map(project);const cube=faces.map(f=>({c:f.c,p:f.i.map(i=>p[i])})).sort((a,b)=>a.p.reduce((s,p)=>s+p.z,0)-b.p.reduce((s,p)=>s+p.z,0)).map(f=>{
  const points=f.p.map(q=>q.x.toFixed(1)+','+q.y.toFixed(1)).join(' ');
  return `<polygon points="${points}" fill="${f.c}" stroke="#f4aaf8" stroke-width="1.7" stroke-linejoin="round"/>`
 }).join('');
 const xs=Array.from({length:16},(_,i)=>`<path d="M900 266L${i*110-250} 400"/>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400"><title>Sarfaraz Alam cross-platform app developer</title><defs>
 <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#100619"/><stop offset=".55" stop-color="#250b3d"/><stop offset="1" stop-color="#160928"/></linearGradient>
 <linearGradient id="name" x2="1" y2=".2"><stop stop-color="#f475b2"/><stop offset=".5" stop-color="#ff9fa0"/><stop offset="1" stop-color="#ffd288"/></linearGradient>
 <linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffca80"/><stop offset=".5" stop-color="#f98f9f"/><stop offset="1" stop-color="#d744ad"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#e55ab9" stop-opacity=".31"/><stop offset="1" stop-color="#e55ab9" stop-opacity="0"/></radialGradient>
 <linearGradient id="pink" x2="0" y2="1"><stop stop-color="#e94cdd"/><stop offset="1" stop-color="#8e1c9a"/></linearGradient><linearGradient id="violet" x2="1" y2="1"><stop stop-color="#9339eb"/><stop offset="1" stop-color="#481176"/></linearGradient><linearGradient id="top" x2="1" y2="1"><stop stop-color="#f98ff1"/><stop offset="1" stop-color="#b447ed"/></linearGradient><linearGradient id="darkside" x2="1" y2="1"><stop stop-color="#5517b0"/><stop offset="1" stop-color="#321255"/></linearGradient>
 <clipPath id="sunclip"><circle cx="971" cy="161" r="135"/></clipPath><filter id="blur"><feGaussianBlur stdDeviation="13"/></filter><filter id="glow"><feGaussianBlur stdDeviation="5" result="a"/><feMerge><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs><rect width="1200" height="400" rx="25" fill="url(#bg)"/><ellipse cx="960" cy="170" rx="320" ry="220" fill="url(#halo)"/>
 <circle cx="971" cy="161" r="135" fill="url(#sun)"/><g clip-path="url(#sunclip)" stroke="#391342" stroke-width="4" opacity=".88">${Array.from({length:9},(_,i)=>`<path d="M800 ${112+i*24}H1140"/>`).join('')}</g>
 <path d="M620 268L714 203 773 242 836 180 910 267 992 220 1057 261 1143 204 1200 262V400H620Z" fill="#241039" opacity=".78"/>
 <g stroke="#c44aac" fill="none" stroke-opacity=".58">${xs}<path d="M0 283H1200M0 304H1200M0 336H1200M0 380H1200"/></g>
 <ellipse cx="954" cy="314" rx="102" ry="16" fill="#ec4dbc" opacity=".35" filter="url(#blur)"/>
 <g filter="url(#glow)">${cube}</g><g fill="#ecd8ff"><circle cx="741" cy="31" r="1.6"/><circle cx="1174" cy="70" r="1.5"/><circle cx="681" cy="89" r="1.2"/><circle cx="1113" cy="24" r="1"/></g>
 ${txt(54,64,"> hello world, I'm",25,'#79f4d1',600)}${txt(54,137,'SARFARAZ ALAM',67,'url(#name)',900)}${txt(56,181,'Cross-Platform App Developer',32,'#fff0ff',700)}${txt(56,216,'Android  ·  iOS  ·  Web',20,'#cdb9eb',500)}
 ${pill(54,238,149,'Flutter','#71cdf8')}${pill(216,238,190,'React Native','#70d6e7')}${pill(419,238,137,'Next.js','#f0f7ff')}${pill(54,290,149,'Firebase','#f5be68')}${pill(216,290,172,'Supabase','#6cf8c2')}
 <rect x="54" y="347" width="335" height="36" rx="18" fill="#123c32" stroke="#4baf7e"/><circle cx="75" cy="365" r="8" fill="#60f5ac" filter="url(#glow)"/>${txt(95,371,'Open to work & freelance',18,'#b3ffde',700)}<rect x="1" y="1" width="1198" height="398" rx="25" fill="none" stroke="#744190"/>
 </svg>`;
}
(async()=>{try{for(let i=0;i<72;i++){tl.seek(i/12,false);let svg=frame();if(i===0)fs.writeFileSync(path.join(dir,'hero.svg'),svg);await sharp(Buffer.from(svg)).flatten({background:'#170c22'}).png().toFile(path.join(temp,'frame-'+String(i).padStart(3,'0')+'.png'))}execFileSync('ffmpeg',['-v','error','-y','-framerate','12','-i',path.join(temp,'frame-%03d.png'),'-filter_complex','[0:v]split[a][b];[a]palettegen=max_colors=192[p];[b][p]paletteuse=dither=bayer:bayer_scale=4','-loop','0',path.join(dir,'hero.gif')],{stdio:'inherit'});console.log('GSAP '+gsap.version+' rendered 72 frames.')}finally{fs.rmSync(temp,{recursive:true,force:true});tl.kill();gsap.ticker.sleep()}})().catch(e=>{console.error(e);process.exitCode=1});
