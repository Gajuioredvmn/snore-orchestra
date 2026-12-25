cd /home/claude/snore
timeout 200 python3 t/crop.py 5 12.6 4.2 0 .62 /tmp/z5a.png 40
python3 t/yan.py
python3 -c "
from PIL import Image
a=Image.open('/tmp/z5a.png').convert('RGB').crop((110,0,490,600)); b=Image.open('/tmp/yan0.png').convert('RGB'); im=Image.new('RGB',(800,700)); im.paste(a,(0,0)); im.paste(b,(380,0)); im.save('/tmp/z5.png')"
