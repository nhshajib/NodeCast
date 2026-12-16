from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server,threading,functools,json,time
out=Path(__file__).resolve().parent;results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for edition,folder,sizes in [('phone','/tmp/glowtv-web',[(320,568),(375,667),(390,844),(430,932),(1032,1376),(1376,1032)]),('android','/tmp/glowtv-android-web',[(412,915),(800,1280)]),('tv','/tmp/glowtv-tv-web',[(1280,720),(1920,1080),(3840,2160)])]:
  server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=folder));threading.Thread(target=server.serve_forever,daemon=True).start()
  for w,h in sizes:
   for theme in ['light','dark']:
    c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');c.add_init_script("localStorage.setItem('nodecast.preferences.v2',JSON.stringify({onboarded:false,player:'internal',theme:'"+theme+"',baseline:null}))")
    page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));start=time.monotonic();page.goto('http://127.0.0.1:'+str(server.server_port));page.get_by_test_id('startup-splash').wait_for(state='detached',timeout=30000)
    page.get_by_role('button',name='Add your playlist' if edition=='tv' else 'Explore demo',exact=True).last.wait_for();ready=time.monotonic()-start
    page.screenshot(path=str(out/f'{edition}-{w}-{h}-{theme}.png'))
    page.get_by_role('button',name='Add your playlist' if edition=='tv' else 'Get started',exact=True).last.click()
    page.get_by_role('tab',name='Xtream Codes',exact=True).last.wait_for()
    page.screenshot(path=str(out/f'{edition}-{w}-{h}-{theme}-provider.png'))
    results.append(dict(edition=edition,width=w,height=h,theme=theme,readySeconds=ready,errors=errors,overflow=page.evaluate('document.documentElement.scrollWidth>innerWidth')))
    c.close()
  server.shutdown()
 b.close()
(out/'visual.json').write_text(json.dumps(results,indent=2))
