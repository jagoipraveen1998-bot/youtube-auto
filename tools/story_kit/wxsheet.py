import glob,sys
from PIL import Image
f=[p for p in sorted(glob.glob('/tmp/wxt/*.png')) if int(sys.argv[1])<=int(p[-10:-7])<=int(sys.argv[2])]
o=Image.new('RGB',(230*11,409*((len(f)+10)//11)))
for k,p in enumerate(f): o.paste(Image.open(p),(230*(k%11),409*(k//11)))
o.save('/tmp/wxsheet.jpg',quality=82); print(len(f))
