from pathlib import Path
import hashlib,json,zipfile,xml.etree.ElementTree as ET
root=Path(__file__).resolve().parent
manifest=json.loads((root/'package.json').read_bytes())
items=['package.json',*(x for x in manifest['files'] if x!='locale'),'locale/en.json','locale/zh.json']
(root/'dist').mkdir(exist_ok=True)
out=root/'dist'/f"GitLab-Workspace-{manifest['version']}-Windows.zip"
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    for item in items:
        z.write(root/item,'GitLab-Workspace/'+item)
with zipfile.ZipFile(out) as z:
    assert not z.testzip() and len(z.namelist())==len(items)
    for name in items:
        raw=z.read('GitLab-Workspace/'+name)
        assert raw==(root/name).read_bytes()
        if name.startswith('locale/'):assert json.loads(raw)['meta']['description']
        if name.endswith('.svg'):assert ET.fromstring(raw).tag.endswith('svg') and len(raw)<262144
        print(name,len(raw))
print(out.name,hashlib.sha256(out.read_bytes()).hexdigest())
