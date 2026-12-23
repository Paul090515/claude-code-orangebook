from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parent.parent
with ZipFile(root/'可编辑稿与配图.zip','w',compression=ZIP_DEFLATED,compresslevel=9) as z:
 for p in [root/'assets/brand.svg',root/'ClaudeCode使用说明橙皮书.md',*sorted((root/'assets').glob('guide-*.svg')),*sorted((root/'practice').glob('*.*'))]:
  if not p.name.startswith('.'):z.write(p,p.relative_to(root))
