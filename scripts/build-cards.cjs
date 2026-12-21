/** Render the selected teal concept as local image cards. Source artwork: original generated 3D atlas. */
const sharp=require('sharp');const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..'), assets=path.join(root,'assets');
const data=[
 ['restore','Restore Health Services',['Order medicine, book a blood test or','consult a doctor in one cohesive experience.'],['Flutter','Firebase','REST APIs']],
 ['sampark','Sampark',['Scan a vehicle’s QR code to contact its owner','without revealing either person’s phone number.'],['Flutter','Supabase','Firebase']],
 ['roadpulse','RoadPulse',['Report potholes, speed bumps and hazards,','then turn reports into an actionable live map.'],['Flutter','Google Maps','Dashboard']],
 ['brainboost','BrainBoost',['Study lessons and practise quizzes —','even without an internet connection.'],['Flutter','Dart','Offline storage']]
];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const txt=(x,y,v,size=22,fill='#e8fffc',weight=400,anchor='start')=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${esc(v)}</text>`;
const rect=(x,y,w,h,r,c,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}"/>`;
const defs=`<defs><linearGradient id="panel" x2="1" y2="1"><stop stop-color="#06202c"/><stop offset=".56" stop-color="#072f3a"/><stop offset="1" stop-color="#0a4247"/></linearGradient><linearGradient id="stroke"><stop stop-color="#38e5c7" stop-opacity=".9"/><stop offset="1" stop-color="#257d83"/></linearGradient><radialGradient id="halo"><stop stop-color="#31e8c5" stop-opacity=".21"/><stop offset="1" stop-color="#31e8c5" stop-opacity="0"/></radialGradient><linearGradient id="mint" x2="0" y2="1"><stop stop-color="#87ffe0"/><stop offset="1" stop-color="#18a99e"/></linearGradient><linearGradient id="amber" x2="1" y2="1"><stop stop-color="#fbda8f"/><stop offset="1" stop-color="#f5a5bd"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="3" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
function frame(w,h,content,title){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>${esc(title)}</title>${defs}${rect(1,1,w-2,h-2,23,'url(#panel)','url(#stroke)')}<ellipse cx="${w*.76}" cy="${h}" rx="${w*.45}" ry="${h*.75}" fill="url(#halo)"/>${content}</svg>`}
function tags(x,y,labels){const colors=['#84e9fb','#76f0c0','#ffda87'];return labels.map((t,i)=>{const w=Math.max(110,t.length*11+34), result=rect(x,y,w,36,18,'#123e48','#45898b')+txt(x+w/2,y+24,t,18,colors[i%3],700,'middle');x+=w+10;return result;}).join('')}
async function iconTile(file,x,y,w,h){const mask=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><filter id="f"><feGaussianBlur stdDeviation="8"/></filter></defs><rect x="9" y="6" width="${w-18}" height="${h-12}" rx="12" fill="white" filter="url(#f)"/></svg>`);return {input:await sharp(path.join(assets,'artwork',file+'.webp')).resize(w,h,{fit:'contain',background:'#05232d'}).ensureAlpha().composite([{input:mask,blend:'dest-in'}]).png().toBuffer(),left:x,top:y}}
async function save(name,svg,images=[]){await sharp(Buffer.from(svg)).composite(images).webp({quality:92}).toFile(path.join(assets,name))}
(async()=>{
 const atlas=path.join(assets,'artwork','3d-atlas.png'),m=await sharp(atlas).metadata(),cw=Math.floor(m.width/2),ch=Math.floor(m.height/3);
 const scenes=['restore','sampark','roadpulse','brainboost','taplatch','desk'];
 for(let i=0;i<scenes.length;i++)await sharp(atlas).extract({left:(i%2)*cw,top:Math.floor(i/2)*ch,width:cw,height:ch}).webp({quality:95}).toFile(path.join(assets,'artwork',scenes[i]+'.webp'));
 for(let i=0;i<data.length;i++){
  const [id,name,lines,tech]=data[i],right=i%2===0;const imgX=right?16:674,tx=right?563:46;
  const body=txt(tx,69,name,36,'#f1fffd',700)+lines.map((l,j)=>txt(tx,111+j*29,l,22,'#bde1e1')).join('')+tags(tx,172,tech)+`<path d="M${right?537:654} 36V204" stroke="#3c727a" stroke-opacity=".8"/>`;
  await save('projects/'+id+'.webp',frame(1200,244,body,name+' – product concept'),[await iconTile(id,imgX,18,510,208)]);
 }
 // Reusable stack panel with locally drawn brand-like glyphs and labels.
 const tiles=[
  ['Flutter','#51cdf2','<path d="M34 5h37L21 55 3 37Z M42 62h29L50 85 28 65 40 53 51 63Z" fill="#57d2f6"/>'],
  ['Dart','#5ebffc','<path d="M38 1 79 42 60 78 17 78 3 46 21 13Z" fill="#3da9e8"/><path d="M38 1 79 42 60 78 39 40 3 46 21 13Z" fill="#5ed7f7"/>'],
  ['React Native','#82e9ff','<g fill="none" stroke="#6fe1f4" stroke-width="5"><ellipse cx="41" cy="42" rx="37" ry="14"/><ellipse cx="41" cy="42" rx="37" ry="14" transform="rotate(60 41 42)"/><ellipse cx="41" cy="42" rx="37" ry="14" transform="rotate(120 41 42)"/></g><circle cx="41" cy="42" r="6" fill="#6fe1f4"/>'],
  ['Next.js','#f0fbff','<circle cx="41" cy="42" r="37" fill="#0e141c" stroke="#d7f4f7" stroke-width="2"/><text x="41" y="57" fill="#fff" font-family="Arial" font-size="47" font-weight="700" text-anchor="middle">N</text>'],
  ['Firebase','#ffd278','<path d="M18 17 4 68 43 84 81 67 68 19 46 50 34 0 25 41Z" fill="#f4b340"/><path d="M4 68 46 50 68 19 81 67 43 84Z" fill="#ffd568"/>'],
  ['Supabase','#7cf8c8','<path d="M42 2 4 48h36v34l37-48H42Z" fill="#66f5c4"/><path d="M42 2 4 48h36Z" fill="#47d8a8"/>'],
  ['REST APIs','#b1ebfa','<path d="M27 61H16a15 15 0 0 1-1-30 23 23 0 0 1 43-9 20 20 0 0 1 13 39H55" fill="none" stroke="#a5e9e6" stroke-width="5" stroke-linecap="round"/><path d="M32 40 23 49 32 58M50 40 59 49 50 58M46 36 36 63" fill="none" stroke="#a5e9e6" stroke-width="4" stroke-linecap="round"/>']
 ];
 let stack='';for(let i=0;i<tiles.length;i++){const [label,color,glyph]=tiles[i],x=14+i*170;stack+=rect(x,10,154,177,18,'url(#panel)','url(#stroke)')+`<ellipse cx="${x+77}" cy="77" rx="67" ry="55" fill="url(#halo)"/><g transform="translate(${x+44} 28) scale(.83)">${glyph}</g>`+txt(x+77,156,label,label==='React Native'?17:19,color,700,'middle')}
 fs.writeFileSync(path.join(assets,'stack','tech-stack.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="197" viewBox="0 0 1200 197"><title>Flutter, Dart, React Native, Next.js, Firebase, Supabase and REST APIs</title>${defs}${stack}</svg>`);
 // Package card, with a compact visual explanation of what the package does.
 let packageBody=txt(351,64,'TapLatch',46,'#effffb',700)+rect(568,31,158,43,21,'url(#mint)')+txt(647,59,'Flutter package',17,'#07333c',700,'middle')+
 txt(351,105,'Async button protection for Flutter.',26,'#c9edeb',700)+txt(351,138,'Prevents repeat taps while an async task runs.',23,'#b7dddd')+
 tags(351,163,['Repeat tap guard','Loading & cooldown','Error handling'])+
 rect(979,34,184,46,23,'#1f424e','#76d5cf')+txt(1071,64,'pub.dev ↗',21,'#def9fd',700,'middle')+
 `<path d="M32 220H1168M600 234V365" stroke="#2f7278"/>`+txt(36,251,'WITHOUT TAPLATCH',19,'#fbd7a4',700)+txt(632,251,'WITH TAPLATCH',19,'#87f5cd',700);
 for(let i=0;i<3;i++){let x=34+i*177;packageBody+=rect(x,269,156,45,12,'#383b58','#8a7b9e')+txt(x+78,298,'Submit',20,'#f3e9f9',700,'middle')}
 packageBody+=txt(36,349,'Repeated taps → possible duplicate requests',17,'#d5c5d0')+rect(631,269,162,45,12,'url(#mint)')+txt(712,298,'Submit',20,'#073f40',700,'middle')+
 txt(826,298,'→',30,'#8ff8d6',700,'middle')+rect(862,269,303,45,12,'#204b53','#6dcabc')+txt(1014,297,'Sending…',20,'#d7ffed',700,'middle')+txt(632,349,'One active callback; repeated taps ignored',17,'#b7e9dc');
 await save('package/taplatch.webp',frame(1200,380,packageBody,'TapLatch package and repeat tap comparison'),[await iconTile('taplatch',18,15,313,195)]);
 let footer=txt(428,64,'Work & Contact',41,'#effffb',700)+txt(428,103,'Open to freelance work, collaboration and full-time roles.',21,'#bde1e0')+
 rect(428,133,393,48,24,'#11414b','#7bd7c8')+txt(624,163,'sarfarajbabu748@gmail.com',19,'#e3fffb',700,'middle')+
 rect(836,133,331,48,24,'#11414b','#7bd7c8')+txt(1001,163,'@thesarfaraj9794',19,'#e3fffb',700,'middle');
 await save('contact/contact.webp',frame(1200,213,footer,'Work and contact'),[await iconTile('desk',14,14,386,185)]);
 console.log('Six 3D artwork tiles, four project cards, tech stack, package and contact rendered.');
})().catch(e=>{console.error(e);process.exitCode=1});
