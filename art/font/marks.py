import math
import random

import pathops

STROKE = 74
STEP = 9


def curve(points):
    if len(points) == 2:
        return points
    padded = [points[0], *points, points[-1]]
    drawn = []
    for before, start, end, after in zip(padded, padded[1:], padded[2:], padded[3:]):
        for step in range(12):
            t = step / 12
            drawn.append(
                tuple(
                    0.5
                    * (
                        2 * b
                        + (c - a) * t
                        + (2 * a - 5 * b + 4 * c - d) * t * t
                        + (3 * b - a - 3 * c + d) * t * t * t
                    )
                    for a, b, c, d in zip(before, start, end, after)
                )
            )
    return [*drawn, points[-1]]


def evenly_spaced(points):
    spaced = [points[0]]
    for start, end in zip(points, points[1:]):
        steps = max(1, round(math.dist(start, end) / STEP))
        for step in range(1, steps + 1):
            spaced.append(tuple(a + (b - a) * step / steps for a, b in zip(start, end)))
    return spaced


def brush_stroke(points, width, hand):
    line = evenly_spaced(curve(points))
    phase, wave = hand.uniform(0, 6), hand.uniform(0.03, 0.05)
    left, right = [], []
    for index, (x, y) in enumerate(line):
        (x0, y0), (x1, y1) = line[max(0, index - 1)], line[min(len(line) - 1, index + 1)]
        length = math.dist((x0, y0), (x1, y1)) or 1
        across = (-(y1 - y0) / length, (x1 - x0) / length)
        end = min(index, len(line) - 1 - index) * STEP / (width / 2)
        rounded = 0.45 + 0.55 * math.sqrt(max(0, 1 - (1 - min(1, end)) ** 2))
        half = width / 2 * rounded * (1 + 0.09 * math.sin(phase + index * STEP * wave))
        left.append((x + across[0] * half, y + across[1] * half))
        right.append((x - across[0] * half, y - across[1] * half))
    path = pathops.Path()
    pen = path.getPen()
    outline = [*left, *reversed(right)]
    corner = [tuple((a + b) / 2 for a, b in zip(p, q)) for p, q in zip(outline, outline[1:] + outline[:1])]
    pen.moveTo(corner[-1])
    for control, end in zip(outline, corner):
        pen.qCurveTo(control, end)
    pen.closePath()
    return path


def dot(x, y):
    return ([(x - 5, y + 14), (x + 5, y - 14)], 78)


MARKS = {
    "?": [([(46, 610), (110, 706), (232, 700), (272, 606), (196, 500), (148, 430), (150, 350)], STROKE), dot(152, 196)],
    "(": [([(176, 762), (84, 640), (58, 440), (92, 250), (180, 118)], STROKE)],
    ")": [([(50, 762), (144, 640), (172, 440), (136, 250), (46, 118)], STROKE)],
    "/": [([(46, 128), (150, 420), (262, 746)], STROKE)],
    "'": [([(60, 730), (54, 675), (44, 610)], 66)],
    "\u00b7": [([(44, 454), (62, 390)], 104)],
    "\u2212": [([(46, 446), (220, 452), (392, 440)], STROKE)],
    "\u2013": [([(46, 430), (200, 438), (352, 426)], STROKE)],
    "\u2713": [([(48, 420), (106, 330), (156, 226), (262, 480), (424, 716)], STROKE)],
}


def painted_mark(character):
    hand = random.Random(ord(character))
    path = pathops.Path()
    for points, width in MARKS[character]:
        path.addPath(brush_stroke(points, width, hand))
    path.simplify(fix_winding=True)
    return path
