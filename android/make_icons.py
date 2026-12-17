# Иконка: синий фон (#1f4e8c) + белые буквы «Sr» (adaptive icon foreground + обычные PNG).
import sys, os
from PIL import Image, ImageDraw, ImageFont
res = sys.argv[1]
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
BLUE = (31, 78, 140, 255)
dens = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
def text(img, size_px, box):
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT, int(size_px))
    t = "Sr"
    l, tp, r, b = d.textbbox((0, 0), t, font=f)
    x = box[0] + (box[2] - (r - l)) / 2 - l
    y = box[1] + (box[3] - (b - tp)) / 2 - tp
    d.text((x, y), t, font=f, fill=(255, 255, 255, 255))
    # маленькая красная точка — как в кнопке «Ударения»
    rr = size_px * 0.09
    cx, cy = x + l + (r - l) * 0.80, y + tp - rr * 1.2
    d.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=(214, 48, 49, 255))
for name, k in dens.items():
    d = os.path.join(res, "mipmap-" + name); os.makedirs(d, exist_ok=True)
    fg = Image.new("RGBA", (int(108 * k),) * 2, (0, 0, 0, 0))
    s = 108 * k
    text(fg, s * 0.30, (0, 0, s, s))
    fg.save(os.path.join(d, "ic_launcher_fg.png"))
    n = int(48 * k)
    big = Image.new("RGBA", (n * 4, n * 4), (0, 0, 0, 0))
    ImageDraw.Draw(big).rounded_rectangle((0, 0, n * 4 - 1, n * 4 - 1), radius=n * 4 * 0.22, fill=BLUE)
    text(big, n * 4 * 0.45, (0, 0, n * 4, n * 4))
    big.resize((n, n), Image.LANCZOS).save(os.path.join(d, "ic_launcher.png"))
