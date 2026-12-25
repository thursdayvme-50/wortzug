from playwright.sync_api import sync_playwright
import sys
U="file://" + __import__("os").path.abspath("index.html") + "?test=1"
OV="""()=>{const o=[];document.querySelectorAll('.car .de,.car small,.order b,.word .de,.word small,.tip span,.hud .sign').forEach(e=>{const p=e.closest('.car,.order .t,.word,.tip,.sign');if(!p)return;const a=e.getBoundingClientRect(),b=p.getBoundingClientRect();if(a.width&&b.width&&(a.left<b.left-1||a.right>b.right+1||a.bottom>b.bottom+2||a.top<b.top-1))o.push(e.textContent)});
const dep=document.querySelector('.depot button');if(dep&&dep.getBoundingClientRect().bottom>innerHeight-85)o.push('DEPOT LOW');const sc=document.querySelector('.scene');document.querySelectorAll('.order .t').forEach(e=>{if(e.getBoundingClientRect().top<document.querySelector('.tip').getBoundingClientRect().bottom-1)o.push('TIP/ORDER overlap')});return o}"""
with sync_playwright() as p:
  b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); errs=[]; bad=set()
  for (w,h,l) in [(360,640,'zh'),(360,640,'en'),(390,844,'zh'),(430,932,'en')]:
    g=b.new_page(viewport={"width":w,"height":h}); g.on("pageerror",lambda e:errs.append(str(e)))
    g.goto(U+"&lang="+l); g.evaluate("()=>{const s=setTimeout;window.setTimeout=(f,t)=>s(f,t/12)}")
    for lv in [0,1,2,3,4,-1]:
      g.evaluate(f"__wz.start({lv})"); n=0
      while n<(70 if lv<0 else 40):
        g.wait_for_timeout(20)
        st=g.evaluate("""()=>{const s=__wz.state();if(!s)return null;return {over:s.over,busy:s.busy,orders:s.orders.filter(o=>!o.done).map(o=>TARGETS[o.id][0]),yard:s.yard.map(c=>c.p),hearts:s.hearts}}""")
        if st['over']: break
        if st['busy']: continue
        for x in g.evaluate(OV): bad.add((w,l,x))
        if not st['orders']: continue
        ids=st['orders'][0]; yard=st['yard'][:]
        need=[i for o in st['orders'] for i in o]
        for i in need:
          if i in yard: yard.remove(i)
          else: errs.append(f"unsolvable L{lv} {i} {st}")
        for i in ids:
          g.evaluate("(i)=>{const s=__wz.state();const c=s.yard.find(c=>c.p===i&&!s.train.includes(c));c.el.click()}",i)
        for x in g.evaluate(OV): bad.add((w,l,'T:'+x))
        ge=g.evaluate("i=>PARTS[i][2]",ids[-1]); g.evaluate("g=>document.querySelectorAll('.depot button')['mfn'.indexOf(g)].click()",ge); n+=1
        if lv==4 and len(ids)==6 and h==844: g.screenshot(path="/tmp/wz_boss.png")
      g.wait_for_timeout(500)
      print(w,l,lv,n,g.evaluate("__wz.state()&&[__wz.state().over,__wz.state().score,__wz.state().hearts]"))
      if lv==4: g.screenshot(path=f"/tmp/wz_fin{w}{l}.png")
    g.close()
  # wrong moves + loss
  g=b.new_page(viewport={"width":390,"height":844}); g.on("pageerror",lambda e:errs.append(str(e))); g.goto(U); g.evaluate("__wz.start(1)"); g.wait_for_timeout(100)
  msgs=[]
  def tr(ids,k):
    g.evaluate("ids=>{const s=__wz.state();s.train=[];s.yard=ids.map((p,i)=>({p:p,n:9e3+i}));}",ids)
    g.evaluate("()=>{const s=__wz.state();s.train=s.yard.slice()}"); g.locator(".depot button").nth(k).click(); msgs.append(g.inner_text(".word"))
  tr(["schrank","kuehl"],0); tr(["hand","birne"],1); tr(["hand","tuch"],0); tr(["hand"],0)
  g.screenshot(path="/tmp/wz_wr.png")
  g.evaluate("()=>{const s=__wz.state();s.orders.forEach(o=>o.left=0);s.hearts=1}"); g.wait_for_timeout(900); msgs.append(g.inner_text(".sheet")); g.screenshot(path="/tmp/wz_lose.png")
  g.click(".sheet .btn.alt"); g.click(".row .btn.alt"); g.wait_for_timeout(200); g.screenshot(path="/tmp/wz_book.png")
  print(msgs); print("ERR",errs[:5]); print("OVERFLOW",bad); b.close()
