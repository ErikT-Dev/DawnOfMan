import bpy, sys, numpy as np
a = sys.argv[sys.argv.index("--") + 1:]
for spec in a:
    src, dst, box = spec.split("|")
    im = bpy.data.images.load(src)
    w, h = im.size
    if box != "-":
        x0, y0, x1, y1 = map(int, box.split(","))
        px = np.array(im.pixels[:]).reshape(h, w, 4)[h - y1:h - y0, x0:x1]
        ch, cw = px.shape[:2]
        tmp = bpy.data.images.new("o", cw, ch, alpha=True)
        tmp.pixels[:] = px.ravel()
        tmp.filepath_raw = src + ".crop.png"
        tmp.file_format = "PNG"
        tmp.save()
        im = bpy.data.images.load(src + ".crop.png")
        w, h = im.size
    im.scale(1920, round(h * 1920 / w))
    im.filepath_raw = dst
    im.file_format = "JPEG"
    im.save(quality=90)
    print("M", dst, np.array(bpy.data.images.load(dst).pixels[:]).mean())
