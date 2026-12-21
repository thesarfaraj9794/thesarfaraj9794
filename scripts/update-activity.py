#!/usr/bin/env python3
"""Generate a matching profile dashboard from GitHub's contribution calendar.
The shipped images are labeled awaiting sync, never made-up account data.
--demo writes only to an explicitly chosen directory for design testing.
"""
import argparse, calendar, datetime as dt, html, json, math, os, random, urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parents[1]
COLORS=['#12313c','#155f59','#158e71','#26c895','#6af9c3']
BG='#07242e'; MINT='#7af4cf'; MUTED='#b6dadd'; WHITE='#effffc'; GOLD='#ffdc91'
UTC=dt.timezone.utc
def esc(v):return html.escape(str(v))
def txt(x,y,value,size=20,color=WHITE,weight=400,anchor='start'):
 return f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="{size}" fill="{color}" font-weight="{weight}" text-anchor="{anchor}">{esc(value)}</text>'
def rect(x,y,w,h,r,fill,stroke='none'):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>'
def panel(w,h,title,content):
 return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img"><title>{esc(title)}</title><defs>
 <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#06222c"/><stop offset="1" stop-color="#0b4346"/></linearGradient><linearGradient id="edge"><stop stop-color="#5cf2d0"/><stop offset="1" stop-color="#23757e"/></linearGradient>
 <linearGradient id="bar" x2="0" y2="1"><stop stop-color="#77ffdf"/><stop offset="1" stop-color="#10a28b"/></linearGradient>
 <linearGradient id="front" x2="0" y2="1"><stop stop-color="#22bf93"/><stop offset="1" stop-color="#135b64"/></linearGradient><linearGradient id="side" x2="0" y2="1"><stop stop-color="#168b87"/><stop offset="1" stop-color="#102f48"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#32edb7" stop-opacity=".26"/><stop offset="1" stop-color="#32edb7" stop-opacity="0"/></radialGradient><filter id="glow"><feGaussianBlur stdDeviation="3" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>{content}</svg>'''
def frame(x,y,w,h):return rect(x+1,y+1,w-2,h-2,19,'url(#bg)','url(#edge)')
def stamp(data):return 'DEMO DATA' if data and data.get('demo') else ('AWAITING SYNC' if not data else 'GITHUB API')
def month_start(day,offset):
 n=day.year*12+day.month-1+offset
 return dt.date(n//12,n%12+1,1)
def iso(dt_obj):return dt_obj.isoformat().replace('+00:00','Z')
def fetch(login,token):
 now=dt.datetime.now(UTC);today=now.date();start=today-dt.timedelta(days=364)
 from_date=dt.datetime.combine(start,dt.time.min,UTC)
 def args(a,b):return 'from:'+json.dumps(iso(a))+',to:'+json.dumps(iso(b))
 year_range=args(from_date,now)
 aliases=[]
 dates=[]
 for offset in range(-11,1):
  m=month_start(today,offset); nxt=month_start(today,offset+1)
  a=dt.datetime.combine(m,dt.time.min,UTC); b=min(now,dt.datetime.combine(nxt,dt.time.min,UTC)-dt.timedelta(seconds=1))
  dates.append(m)
  aliases.append(f'm{len(dates)-1}:contributionsCollection({args(a,b)}){{totalCommitContributions}}')
 query='query($login:String!){user(login:$login){year:contributionsCollection('+year_range+'){totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}} '+ ' '.join(aliases)+'}}'
 req=urllib.request.Request('https://api.github.com/graphql',data=json.dumps({'query':query,'variables':{'login':login}}).encode(),headers={'Authorization':'Bearer '+token,'Content-Type':'application/json','User-Agent':'sarfaraz-profile-renderer'},method='POST')
 with urllib.request.urlopen(req,timeout=45) as response:res=json.load(response)
 if res.get('errors') or not (res.get('data') or {}).get('user'):raise RuntimeError('GitHub GraphQL request failed: '+str(res.get('errors','user unavailable')))
 user=res['data']['user'];year=user['year'];cal=year['contributionCalendar']
 days={dt.date.fromisoformat(d['date']):int(d['contributionCount']) for w in cal['weeks'] for d in w['contributionDays'] if start<=dt.date.fromisoformat(d['date'])<=today}
 if not days:raise RuntimeError('GitHub returned no calendar dates.')
 monthly=[{'month':m.strftime('%b'),'date':m,'commits':user[f'm{i}']['totalCommitContributions'],'contributions':sum(c for d,c in days.items() if d.year==m.year and d.month==m.month)} for i,m in enumerate(dates)]
 return {'start':start,'today':today,'days':days,'total':cal['totalContributions'],'commits':year['totalCommitContributions'],'monthly':monthly,'demo':False}
def sample():
 today=dt.date(2026,12,21);start=today-dt.timedelta(days=364);rng=random.Random(77)
 days={start+dt.timedelta(days=i):(rng.randrange(1,10) if rng.random()<.74 or 120<=i<147 or i>=347 else 0) for i in range(365)}
 days[today-dt.timedelta(days=18)]=0
 monthly=[]
 raw_commits={d:max(0,c-rng.randrange(0,3)) for d,c in days.items()}
 for offset in range(-11,1):
  m=month_start(today,offset); monthly.append({'month':m.strftime('%b'),'date':m,'commits':sum(c for d,c in raw_commits.items() if d.year==m.year and d.month==m.month),'contributions':sum(c for d,c in days.items() if d.year==m.year and d.month==m.month)})
 return {'start':start,'today':today,'days':days,'total':sum(days.values()),'commits':sum(raw_commits.values()),'monthly':monthly,'demo':True}
def streaks(data):
 if not data:return None,None
 days=data['days'];d=data['today']
 if not days.get(d,0):d-=dt.timedelta(days=1)
 cur=0
 while days.get(d,0)>0:cur+=1;d-=dt.timedelta(days=1)
 longest=run=0
 for i in range((data['today']-data['start']).days+1):
  d=data['start']+dt.timedelta(days=i);run=run+1 if days.get(d,0)>0 else 0;longest=max(longest,run)
 return cur,longest
def level(c):return 0 if c==0 else 1 if c<=2 else 2 if c<=5 else 3 if c<=9 else 4
def points(data):
 return ('—','—','—','—') if not data else (str(streaks(data)[0]),str(streaks(data)[1]),f"{data['total']:,}",f"{data['commits']:,}")
def overview(data):
 cur,best,total,commits=points(data)
 b=frame(0,0,808,290)+frame(826,0,374,136)+frame(826,154,374,136)
 b+='<ellipse cx="340" cy="195" rx="380" ry="100" fill="url(#halo)"/>'
 b+=txt(28,45,'CURRENT STREAK',23,MINT,700)+txt(28,128,cur+' DAYS' if data else '— DAYS',79,WHITE,700)
 b+='<path d="M528 54V145" stroke="#3a8b8b" stroke-width="1.5"/>'+txt(554,75,'LONGEST STREAK',19,GOLD,700)+txt(554,123,best+' DAYS' if data else '— DAYS',39,GOLD,700)
 n=min(22,streaks(data)[0]) if data else 0
 for i in range(22):
  x=36+i*33.5;y=193;fill='#63f9c2' if i<n else '#123d49'
  b+=f'<path d="M{x} {y-10}l10 -6 10 6v12l-10 6-10-6Z" fill="{fill}" stroke="#4da38f" stroke-opacity=".8"/>'
  if i<n:b+=f'<path d="M{x} {y-10}l10 6 10-6-10-6Z" fill="#c0ffe4"/>'
 b+=txt(28,247,(cur+' consecutive active days' if data else 'Run Profile activity workflow to load real stats'),19,MUTED,600)+txt(781,267,stamp(data),13,GOLD,700,'end')
 b+=txt(856,42,'CONTRIBUTIONS',19,MINT,700)+txt(856,98,total,55,WHITE,700)+txt(1174,119,'Rolling 365 days',13,MUTED,400,'end')
 b+=txt(856,196,'COMMITS',19,MINT,700)+txt(856,252,commits,55,WHITE,700)+txt(1174,273,'Rolling 365 days',13,MUTED,400,'end')
 return panel(1200,290,'Current streak, longest streak, contributions and commits',b)
def grid(data,w=660,h=315):
 b=frame(0,0,w,h)+txt(23,35,'Contribution Calendar',23,WHITE,700)+txt(w-18,35,stamp(data),12,GOLD,700,'end')
 b+=txt(23,65,(f"{data['total']:,} contributions · rolling 365 days" if data else 'Calendar appears after the first successful GitHub sync'),16,MUTED)
 if data:start=data['start'];today=data['today'];days=data['days']
 else:today=dt.datetime.now(UTC).date();start=today-dt.timedelta(days=364);days={}
 sunday=start-dt.timedelta(days=(start.weekday()+1)%7);weeks=(today-sunday).days//7+1
 stepx=11.05;stepy=19;x0=57;y0=105
 prev=None
 for windex in range(weeks):
  date=sunday+dt.timedelta(days=7*windex);m=date.month
  if m!=prev:b+=txt(x0+windex*stepx,94,date.strftime('%b'),12,MUTED);prev=m
  for j in range(7):
   d=date+dt.timedelta(days=j);num=days.get(d)
   if num is not None or not data:
    color=COLORS[level(num or 0)];b+=f'<g><title>{d.isoformat()}: {num if num is not None else "pending sync"}</title>{rect(x0+windex*stepx,y0+j*stepy,9.2,15,2,color)}</g>'
 for j,name in [(1,'Mon'),(3,'Wed'),(5,'Fri')]:b+=txt(14,y0+j*stepy+12,name,12,MUTED)
 b+=txt(23,h-30,f'{start.isoformat()} – {today.isoformat()}' if data else 'No actual counts stored yet',13,MUTED)
 b+=txt(w-155,h-30,'Less',12,MUTED)
 for i,c in enumerate(COLORS):b+=rect(w-122+i*15,h-42,12,12,3,c)
 b+=txt(w-42,h-30,'More',12,MUTED)
 return panel(w,h,'Contribution calendar from GitHub',b)
def city(data):
 w,h=510,315
 b=frame(0,0,w,h)+txt(20,35,'Contribution City',23,WHITE,700)+txt(w-18,35,stamp(data),12,GOLD,700,'end')
 b+=txt(20,61,'Monthly contribution totals · 3D skyline',14,MUTED)
 b+='<ellipse cx="260" cy="196" rx="250" ry="120" fill="url(#halo)"/>'
 # Isometric platform, 4 x 3 monthly buildings. Each height scales square-root of
 # the month's real calendar contribution count. Empty pending state has no fake buildings.
 b+='<polygon points="28,222 258,151 481,216 256,287" fill="#123b43" stroke="#45d2bd"/><polygon points="28,222 256,287 256,300 28,235" fill="#0b2838" stroke="#298788"/><polygon points="256,287 481,216 481,229 256,300" fill="#12444a" stroke="#42d8bd"/>'
 if not data:
  b+=txt(255,156,'Awaiting GitHub sync',24,WHITE,700,'middle')+txt(255,190,'Real city appears here',16,MUTED,400,'middle')
  return panel(w,h,'Contribution city awaiting sync',b)
 months=data['monthly'];mx=max(1,max(m['contributions'] for m in months))
 buildings=[]
 for i,m in enumerate(months):
  row=i//4;col=i%4;x=100+col*81+row*31;y=197+col*13-row*19;count=m['contributions'];ht=10+100*math.sqrt(count/mx) if count else 4
  A=(x,y);B=(x+41,y+12);C=(x+16,y+22);D=(x-24,y+10)
  p=lambda v,h=0:f'{v[0]:.1f},{v[1]-h:.1f}'
  s=f'<g><title>{m["month"]}: {count} contributions</title><polygon points="{p(D)} {p(C)} {p(C,ht)} {p(D,ht)}" fill="url(#front)" stroke="#55ddc0"/><polygon points="{p(B)} {p(C)} {p(C,ht)} {p(B,ht)}" fill="url(#side)" stroke="#39b9a6"/><polygon points="{p(A,ht)} {p(B,ht)} {p(C,ht)} {p(D,ht)}" fill="#72f2cd" stroke="#baffed"/>'
  # Tiny glowing windows emphasize the building geometry without changing the data scale.
  for k in range(1,int(ht//15)+1):
   yy=y+9-k*13
   for j in (0,1):
    xx=x-17+j*15;s+=f'<path d="M{xx} {yy+j*4}l8 2v7l-8 -2Z" fill="#88ffe1" opacity=".8"/>'
  s+=f'</g>'
  buildings.append((y,x,s))
 b+=''.join(s for _,_,s in sorted(buildings))
 b+=txt(255,309,'Tallest building = busiest month · current month may be partial',12,MUTED,400,'middle')
 return panel(w,h,'3D monthly contribution city based on real calendar counts',b)
def commits_chart(data):
 w,h=600,275;b=frame(0,0,w,h)+txt(23,35,'Monthly Commits',23,WHITE,700)+txt(w-20,35,stamp(data),12,GOLD,700,'end')
 b+=txt(23,60,'Last 12 calendar months · current month may be partial',14,MUTED)
 if not data:
  b+=txt(w/2,152,'Awaiting GitHub sync',24,WHITE,700,'middle')+txt(w/2,182,'No commit counts fabricated',15,MUTED,400,'middle')
  return panel(w,h,'Monthly commits awaiting first sync',b)
 m=data['monthly'];peak=max(4,math.ceil(max(x['commits'] for x in m)/4)*4);chart_bottom=225;chart_h=145;startx=61
 for i in range(5):
  y=chart_bottom-chart_h*i/4;b+=f'<path d="M{startx} {y}H580" stroke="#35717a" stroke-opacity=".55"/>'+txt(startx-8,y+4,peak*i//4,11,MUTED,400,'end')
 for i,x in enumerate(m):
  xx=startx+7+i*43;hh=chart_h*x['commits']/peak;b+=f'<g><title>{x["month"]}: {x["commits"]} commits</title>{rect(xx,chart_bottom-hh,28,max(1,hh),4,"url(#bar)")}</g>'+txt(xx+14,chart_bottom+20,x['month'],12,MUTED,400,'middle')
 return panel(w,h,'Real monthly commit counts',b)
def font(size,bold=False):
 for fontpath in [('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'),('/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf')]:
  try:return ImageFont.truetype(fontpath,size)
  except OSError:pass
 return ImageFont.load_default()
def snake(data,out):
 # GIF is generated from actual contribution-cell colors. The snake follows the
 # calendar in serpentine order; the path itself is decorative, not a statistic.
 w,h=600,275;im=Image.new('RGB',(w,h),'#05222c');d=ImageDraw.Draw(im)
 d.rounded_rectangle((1,1,w-2,h-2),19,fill='#0a343d',outline='#46d6be',width=1)
 d.text((23,15),'Contribution Snake',font=font(23,True),fill=WHITE)
 d.text((w-20,24),stamp(data),font=font(13,True),fill=GOLD,anchor='ra')
 if not data:
  d.text((w//2,132),'Awaiting GitHub sync',font=font(22,True),fill=WHITE,anchor='mm')
  d.text((w//2,164),'Animation appears after calendar data loads',font=font(14),fill=MUTED,anchor='mm')
  im.save(out,format='GIF');return
 today=data['today'];start=data['start'];sunday=start-dt.timedelta(days=(start.weekday()+1)%7);weeks=(today-sunday).days//7+1
 path=[];x0=22;y0=79;step=10.5;dy=21
 for col in range(weeks):
  for row in range(7):
   date=sunday+dt.timedelta(days=col*7+row);c=data['days'].get(date)
   x=x0+col*step;y=y0+row*dy
   if c is not None:d.rounded_rectangle((round(x),y,round(x+8),y+15),radius=2,fill=COLORS[level(c)])
  row=3+round(2*math.sin(col/3.0));path.append((round(x0+col*step+4),y0+row*dy+7))
 d.text((23,240),'Calendar cells = contributions · animated path is decorative',font=font(13),fill=MUTED)
 frames=[]
 for head in range(min(15,len(path)-1),len(path)):
  image=im.copy();draw=ImageDraw.Draw(image);trail=path[max(0,head-15):head+1]
  if len(trail)>1:draw.line(trail,fill='#2baa83',width=11,joint='curve')
  for k,(x,y) in enumerate(trail):
   rad=7 if k==len(trail)-1 else 4;draw.ellipse((x-rad,y-rad,x+rad,y+rad),fill=MINT if k==len(trail)-1 else '#38dca0')
  x,y=path[head];draw.ellipse((x-2,y-3,x,y-1),fill='#07323c');draw.ellipse((x+2,y-3,x+4,y-1),fill='#07323c')
  frames.append(image)
 frames[0].save(out,save_all=True,append_images=frames[1:],duration=80,loop=0,optimize=True,disposal=2)
def main():
 parser=argparse.ArgumentParser();g=parser.add_mutually_exclusive_group();g.add_argument('--placeholder',action='store_true');g.add_argument('--demo',action='store_true');parser.add_argument('--out',type=Path,default=ROOT/'assets'/'activity');parser.add_argument('--login',default=os.getenv('GITHUB_REPOSITORY_OWNER'));a=parser.parse_args()
 if a.demo and a.out.resolve()==(ROOT/'assets'/'activity').resolve():raise SystemExit('For demo, choose a separate --out directory.')
 if a.placeholder:data=None
 elif a.demo:data=sample()
 else:
  token=os.getenv('PROFILE_STATS_TOKEN') or os.getenv('GITHUB_TOKEN')
  if not token or not a.login:raise SystemExit('Set PROFILE_STATS_TOKEN/GITHUB_TOKEN and --login.')
  data=fetch(a.login,token)
 a.out.mkdir(parents=True,exist_ok=True)
 for name,svg in [('overview.svg',overview(data)),('calendar.svg',grid(data)),('city.svg',city(data)),('commits.svg',commits_chart(data))]:(a.out/name).write_text(svg,encoding='utf-8')
 snake(data,a.out/'snake.gif')
 print('Rendered overview, calendar, city, monthly commits and contribution snake.')
if __name__=='__main__':main()
