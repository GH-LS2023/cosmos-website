"""python3 maintenance/pack_steps.py path/to/preview/b [output.html]
Run on built site after images & JS have been generated. Re-run after asset changes.
Without output.html updates the built index atomically. Keep the two data-pack81 script slots in index.html.
"""
import sys, re, json, base64, gzip
from pathlib import Path
p=Path(sys.argv[1]); index=p/'index.html'
out=Path(sys.argv[2]) if len(sys.argv)>2 else index
html=index.read_text()
def uri(path,mime):
 return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
def replace_once(pattern,repl):
 global html
 html,count=re.subn(pattern,lambda m:repl,html,flags=re.S)
 if count!=1:raise ValueError('Template changed: '+pattern[:70])
logo=p.parent.parent/'assets/figma/brand-logo.svg'
if logo.is_file():
 replace_once(r'<img src="(?:/assets/figma/brand-logo.svg|data:image/svg\+xml;base64,[^"]+)" alt="COSMOSWORKS">','<img src="'+uri(logo,'image/svg+xml')+'" alt="COSMOSWORKS">')
js=(p/'steps.js').read_text()
raw=(p/'selection.js').read_text()
catalog=json.loads(raw.split('=',1)[1].strip().rstrip(';'))
bike=catalog['bikes']['vapor']
key=next(v['id'] for v in bike['builds'] if not v['defaults'].get('frameOnly'))
image='assets/gallery/'+key+'-'+str(catalog['images']['vapor'][0][0])+'-0-0.webp'
if not (p/image).read_bytes().startswith(b'RIFF'):raise ValueError(image)
first=uri(p/image,'image/webp')
mark="if(hero.getAttribute('src')===path)return;"
if js.count(mark)!=1:raise ValueError('showPhoto changed')
js=js.replace(mark,'if(path.split("?")[0]==='+json.dumps(image)+')path="'+first+'";\n '+mark)
for name,code in [('selection',raw),('steps',js)]:
 if '</script' in code.lower():raise ValueError('Unsafe closing tag')
 replace_once(r'<script (?:src="(?:\./)?'+name+r'\.js(?:\?[^"]*)?"></script>|data-pack81="'+name+r'">.*?</script>)','<script data-pack81="'+name+'">\n'+code+'\n</script>')
tmp=out.with_suffix('.81.tmp')
tmp.write_text(html)
tmp.replace(out)
print('bytes:',out.stat().st_size,'gzip:',len(gzip.compress(out.read_bytes())),'hero:',image)
