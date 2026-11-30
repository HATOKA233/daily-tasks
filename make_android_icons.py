"""生成 Capacitor 安卓工程用的各密度启动图标（明亮柔光版，离线运行）。"""
from PIL import Image, ImageDraw
from pathlib import Path

ROOT = Path(__file__).parent / 'android-res'
C1, C2 = (255, 232, 186), (255, 184, 166)
CREAM = (255, 253, 248, 255)
ORANGE = (255, 166, 92, 255)
LINE = (226, 182, 160, 255)
BAR_ON, BAR_OFF = (255, 198, 126, 255), (238, 212, 192, 255)


def base(size, round=False, padding=0.0):
    s = size * 3
    img = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    px = img.load()
    for y in range(s):
        for x in range(s):
            u = (x + y) / (2 * (s - 1))
            c = tuple(int(C1[i] + (C2[i] - C1[i]) * u) for i in range(3))
            px[x, y] = c + (255,)
    if round:
        mask = Image.new('L', (s, s), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, s - 1, s - 1], fill=255)
        img.putalpha(mask)
    d = ImageDraw.Draw(img)
    pad = s * (0.22 if not padding else padding)
    d.rounded_rectangle([pad, s * 0.24, s - pad, s * 0.76],
                        radius=s * 0.085, fill=CREAM)
    lx, rx = pad + s * 0.085, s - pad - s * 0.06
    for i, yy in enumerate((0.38, 0.50, 0.62)):
        cy, r = s * yy, s * 0.026
        if i == 0:
            d.ellipse([lx - r, cy - r, lx + r, cy + r], fill=ORANGE)
            d.line([(lx - r * .45, cy), (lx - r * .1, cy + r * .4), (lx + r * .5, cy - r * .4)],
                   fill=CREAM, width=max(2, int(s * .011)), joint='curve')
        else:
            d.ellipse([lx - r, cy - r, lx + r, cy + r],
                      outline=LINE, width=max(2, int(s * .009)))
        d.rounded_rectangle([lx + s * .07, cy - s * .011, rx, cy + s * .011],
                            radius=s * .011,
                            fill=BAR_ON if i == 0 else BAR_OFF)
    return img.resize((size, size), Image.LANCZOS)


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
    base(launcher).save(out / 'ic_launcher.png')
    base(launcher, round=True).save(out / 'ic_launcher_round.png')
    base(fg, padding=0.30).save(out / 'ic_launcher_foreground.png')
    print('generated', folder)

print('done ->', ROOT)
