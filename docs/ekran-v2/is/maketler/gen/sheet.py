import sys
from PIL import Image
names=sys.argv[2:]
ims=[Image.open(f'png/{n}.png') for n in names]
W=sum(i.width for i in ims)+10*(len(ims)-1); H=max(i.height for i in ims)
sh=Image.new('RGB',(W,H),'white'); x=0
for i in ims: sh.paste(i,(x,0)); x+=i.width+10
sh.save(sys.argv[1])
