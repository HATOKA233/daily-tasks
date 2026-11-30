"""每日任务：用角色图生成安卓各密度启动图标（离线运行）。

数据源：icon-512.png。CI 会先把它移到 www/icons/ 下，两处都兼容。
生成：mipmap-* 的 ic_launcher / ic_launcher_round / ic_launcher_foreground，
     以及 anydpi-v26 自适应图标配置（背景直接用系统白，不与模板资源撞名）。
"""
from PIL import Image, ImageDraw
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE / 'android-res'
CREAM = (255, 248, 236, 255)

candidates = [HERE / 'icon-512.png', HERE / 'www' / 'icons' / 'icon-512.png']
SRC = next((p for p in candidates if p.exists()), None)
if SRC is None:
    raise SystemExit('缺少 icon-512.png：请把它和本脚本放在同一目录（或 www/icons/ 下）')
print('icon source:', SRC)

art = Image.open(SRC).convert('RGBA')


def square(size):
    return art.resize((size, size), Image.LANCZOS)


def round_icon(size):
    im = square(size)
    m = Image.new('L', (size, size), 0)
    ImageDraw.Draw(m).ellipse([0, 0, size - 1, size - 1], fill=255)
    im.putalpha(m)
    return im


def foreground(size):
    # 自适应图标只显示中间约 66/108：铺奶油白底，主体缩到 68% 居中防裁脸
    canvas = Image.new('RGBA', (size, size), CREAM)
    k = int(size * 0.68)
    t = art.resize((k, k), Image.LANCZOS)
    canvas.alpha_composite(t, ((size - k) // 2, (size - k) // 2))
    return canvas


SPECS = {
    'mipmap-mdpi': (48, 108),
    'mipmap-hdpi': (72, 162),
    'mipmap-xhdpi': (96, 216),
    'mipmap-xxhdpi': (144, 324),
    'mipmap-xxxhdpi': (192, 432),
}

for folder, (launcher, fg) in SPECS.items():
    out = ROOT / folder
    out.mkdir(parents=True, exist_ok=True)
    square(launcher).save(out / 'ic_launcher.png')
    round_icon(launcher).save(out / 'ic_launcher_round.png')
    foreground(fg).save(out / 'ic_launcher_foreground.png')
    print('generated', folder)

v26 = ROOT / 'mipmap-anydpi-v26'
v26.mkdir(parents=True, exist_ok=True)
XML = """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@android:color/white"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
"""
(v26 / 'ic_launcher.xml').write_text(XML, encoding='utf-8')
(v26 / 'ic_launcher_round.xml').write_text(XML, encoding='utf-8')

print('done ->', ROOT)
