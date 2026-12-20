import json, os, urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from pathlib import Path

def fetch(today):
    start = today - timedelta(days=364)
    query = """query($from: DateTime!, $to: DateTime!) {
      user(login:"thesarfaraj9794") {
        contributionsCollection(from:$from,to:$to) {
          contributionCalendar { weeks { contributionDays { date contributionCount } } }
        }
      }
    }"""
    body = dict(query=query, variables={'from':f'{start}T00:00:00Z','to':f'{today}T23:59:59Z'})
    req = urllib.request.Request('https://api.github.com/graphql',json.dumps(body).encode(),
        {'Authorization':'Bearer '+os.environ['GH_TOKEN'],'Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=30) as response:
        weeks=json.load(response)['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
    return {d['date']:d['contributionCount'] for week in weeks for d in week['contributionDays']}

def reconcile(counts):
    # Owner-confirmed calendar counts can exceed the public API view.
    merged=counts.copy()
    confirmed=json.loads(Path(__file__).with_name("confirmed-days.json").read_text())
    for day,n in confirmed.items():
        if day in merged:
            merged[day]=max(merged[day],n)
    return merged

def render(counts,today):
    counts=reconcile(counts)
    days=[today-timedelta(days=i) for i in reversed(range(365))]
    values=[counts[d.isoformat()] for d in days]
    run=best=0
    for v in values[:-1]:
        run=run+1 if v else 0
        best=max(best,run)
    run+=int(values[-1]>0)
    best=max(best,run)
    s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 248" font-family="Arial,sans-serif"><rect width="1080" height="248" rx="24" fill="#0c1420"/>'
    def label(x,y,t,size,c='#eff5fa',align='start'):
        return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}" text-anchor="{align}">{t}</text>'
    for x,n,t in [(36,run,'Current streak'),(280,best,'Best streak'),(530,sum(values),'Contributions')]:
        s+=label(x,41,t,19,'#abbacf')+label(x,87,str(n)+('+' if n==365 else '')+(' day' if n==1 else ' days' if x!=530 else ''),36,'#cbff70')
    s+=label(1040,42,'Last 365 days',19,'#abbacf','end')+label(1040,78,today.strftime('%d %b %Y'),25,align='end')
    for i,(d,v) in enumerate(zip(days[-14:],values[-14:])):
        x=65+i*73
        s+=f'<rect x="{x-30}" y="116" width="60" height="58" rx="12" fill="{("#cbff70" if v else "#253142")}"/>'
        s+=label(x,153,v,23,'#101825' if v else '#becddd','middle')+label(x,211,d.strftime('%d %b'),16,'#becddd','middle')
    Path('assets/activity.svg').write_text(s+'</svg>')
    print('Current, best, total:',run,best,sum(values))
    for d,v in zip(days[-14:],values[-14:]): print(d,v)

if __name__=='__main__':
    today=datetime.now(ZoneInfo('Asia/Kolkata')).date()
    render(fetch(today),today)
