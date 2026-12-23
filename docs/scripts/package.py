from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import subprocess,sys
from os import replace
from tempfile import TemporaryDirectory
root=Path(__file__).resolve().parent.parent
subprocess.run([sys.executable,str(root/'scripts/verify.py')],check=True)
name='ClaudeCode使用说明橙皮书'
files=[root/(name+ext) for ext in ['.html','.pdf','.md']]+[root/'assets/brand.svg',root/'使用说明.md',root/'sources.json',*sorted((root/'practice').glob('*.*')),*sorted((root/'assets').glob('guide-*.svg'))]
assert (root/(name+'.pdf')).stat().st_mtime>=(root/(name+'.html')).stat().st_mtime
with TemporaryDirectory(dir=root) as td:
 target=Path(td)/(name+'_完整资料包.zip')
 with ZipFile(target,'w',compression=ZIP_DEFLATED,compresslevel=9) as z:
  for f in files:
   if not f.name.startswith('.'):z.write(f,str(Path(name)/f.relative_to(root)))
 with ZipFile(target) as z:
  assert z.testzip() is None
  assert len(z.namelist())==30
  assert all(z.read(n)==(root/Path(n).relative_to(name)).read_bytes() for n in z.namelist())
 replace(target,root/target.name)
print('成品校验通过。资料包内共有 30 个文件。')
