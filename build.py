from pathlib import Path
root=Path(__file__).parent
page=(root/'template.html').read_text(encoding='utf8')
for name in ['model','ui']:
    page=page.replace('/*'+name.upper()+'*/',(root/(name+'.js')).read_text(encoding='utf8'))
(root/'index.html').write_text(page,encoding='utf8')
