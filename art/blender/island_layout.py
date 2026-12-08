import math, random

DIRS = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]
ROOT3 = math.sqrt(3)


def hex_dist(a, b):
    dq, dr = a[0] - b[0], a[1] - b[1]
    return (abs(dq) + abs(dr) + abs(dq + dr)) // 2


def near(c):
    return [(c[0] + dq, c[1] + dr) for dq, dr in DIRS]


def world(c):
    return ROOT3 * (c[0] + c[1] / 2), -1.5 * c[1]


THREE_START = [((-4, 2), (0, -5)), ((2, -4), (5, 0)), ((2, 2), (-5, 5))]


def symmetries(c):
    q, r = c
    s = -q - r
    rots = [(q, r), (-r, -s), (s, q), (-q, -r), (r, s), (-s, -q)]
    return rots + [(b, a) for a, b in rots]


def start_layouts():
    out = []
    for k in range(12):
        out.append([tuple(symmetries(c)[k] for c in seat) for seat in THREE_START])
    return out


def has_hole(cells):
    xs = [c[0] for c in cells]; rs = [c[1] for c in cells]
    lo_q, hi_q, lo_r, hi_r = min(xs) - 2, max(xs) + 2, min(rs) - 2, max(rs) + 2
    start = (lo_q, lo_r)
    seen = {start}; todo = [start]
    while todo:
        c = todo.pop()
        for n in near(c):
            if lo_q <= n[0] <= hi_q and lo_r <= n[1] <= hi_r and n not in cells and n not in seen:
                seen.add(n); todo.append(n)
    outside = sum(1 for q in range(lo_q, hi_q + 1) for r in range(lo_r, hi_r + 1) if (q, r) not in cells)
    return len(seen) != outside


def line(a, b):
    n = hex_dist(a, b)
    out = []
    for i in range(n + 1):
        t = i / n if n else 0
        q = a[0] + (b[0] - a[0]) * t + 1e-6
        r = a[1] + (b[1] - a[1]) * t + 1e-6
        s = -q - r
        rq, rr, rs = round(q), round(r), round(s)
        dq, dr, ds = abs(rq - q), abs(rr - r), abs(rs - s)
        if dq > dr and dq > ds:
            rq = -rr - rs
        elif dr > ds:
            rr = -rq - rs
        out.append((rq, rr))
    return out


def grow_shape(size, must):
    cells = {(0, 0)}
    for c in must:
        cells.update(line((0, 0), c))
    def cost(c):
        x, y = world(c)
        squarish = max(abs(x) / 1.15, abs(y)) * 0.7 + math.hypot(x, y) * 0.3
        hugging = sum(n in cells for n in near(c))
        return 0.45 * squarish + 0.55 * hex_dist(c, (0, 0)) * 1.5 - 0.55 * hugging + random.uniform(0, 1.8)
    while len(cells) < size:
        frontier = {n for c in cells for n in near(c)} - cells
        cells.add(min(frontier, key=cost))
    if not must <= cells or has_hole(cells):
        return None
    if any(sum(n in cells for n in near(c)) < 3 for c in cells):
        return None
    return cells


def coastal(cells, c):
    return any(n not in cells for n in near(c))


def cut_pockets(cells, fixed):
    free = {c for c in cells if c not in fixed}
    pockets = []
    while free:
        seed = min(free, key=lambda c: (sum(n in free for n in near(c)), random.random()))
        target = random.choice([1, 2, 3, 3, 4, 4, 5])
        members = [seed]
        free.discard(seed)
        while len(members) < target:
            options = [n for m in members for n in near(m) if n in free]
            if not options:
                break
            pick = random.choice(options)
            members.append(pick)
            free.discard(pick)
        pockets.append(members)
    return pockets


def colour_pockets(pockets, counts, budget=20000):
    index = {c: i for i, p in enumerate(pockets) for c in p}
    touching = [set() for _ in pockets]
    for i, p in enumerate(pockets):
        for c in p:
            for n in near(c):
                j = index.get(n)
                if j is not None and j != i:
                    touching[i].add(j)
    order = sorted(range(len(pockets)), key=lambda i: -len(pockets[i]))
    left = dict(counts)
    used = {name: 0 for name in counts}
    choice = {}
    nodes = [0]
    def rec(k):
        nodes[0] += 1
        if nodes[0] > budget:
            return False
        if k == len(order):
            return all(v == 0 for v in left.values()) and all(2 <= used[n] <= 4 for n in counts)
        i = order[k]
        size = len(pockets[i])
        names = list(counts)
        random.shuffle(names)
        remaining = sum(len(pockets[j]) for j in order[k:])
        for name in names:
            if left[name] < size or used[name] >= 4:
                continue
            if any(choice.get(j) == name for j in touching[i]):
                continue
            left[name] -= size; used[name] += 1; choice[i] = name
            need = sum(max(0, 2 - used[n]) for n in counts)
            if need <= len(order) - k - 1 and rec(k + 1):
                return True
            left[name] += size; used[name] -= 1; del choice[i]
        return False
    if not rec(0):
        return None
    return choice


def paint(cells, counts, fixed):
    pockets = cut_pockets(cells, fixed)
    choice = colour_pockets(pockets, counts)
    if choice is None:
        return None
    land = dict(fixed)
    pocket_of = {}
    for i, members in enumerate(pockets):
        for c in members:
            land[c] = choice[i]
            pocket_of[c] = i
    return land, pocket_of


def build(counts, seed):
    random.seed(seed)
    for attempt in range(4000):
        starts = random.choice(start_layouts())
        cells = grow_shape(84, {c for seat in starts for c in seat})
        if cells is None:
            continue
        start_cells = {c for seat in starts for c in seat}
        inland = [c for c in cells if not coastal(cells, c) and c not in start_cells]
        pairs = [(a, b) for a in inland for b in near(a) if b in inland and a < b]
        if not pairs:
            continue
        mountain = random.choice(pairs)
        coast = [c for c in cells if coastal(cells, c) and c not in start_cells]
        random.shuffle(coast)
        bays = []
        for c in coast:
            if all(hex_dist(c, b) >= 3 for b in bays):
                bays.append(c)
            if len(bays) == 4:
                break
        if len(bays) < 4:
            continue
        fixed = {mountain[0]: "Mountain Belt", mountain[1]: "Mountain Belt"}
        fixed.update({b: "Sea" for b in bays})
        for tries in range(40):
            painted = paint(cells, counts, fixed)
            if painted:
                return cells, painted[0], painted[1], starts
    raise RuntimeError("no island")


def verify(cells, land, pocket_of, starts, counts):
    problems = []
    if len(cells) != 84: problems.append("size")
    if has_hole(cells): problems.append("hole")
    for name, count in counts.items():
        if sum(1 for v in land.values() if v == name) != count: problems.append("count " + name)
        pockets = {pocket_of[c] for c in land if land[c] == name}
        if not 2 <= len(pockets) <= 4: problems.append("pockets " + name)
        for p in pockets:
            members = [c for c in land if pocket_of.get(c) == p]
            if not 1 <= len(members) <= 5: problems.append("pocket size " + name)
        for c in land:
            if land[c] == name:
                for n in near(c):
                    if land.get(n) == name and pocket_of[n] != pocket_of[c]: problems.append("touch " + name)
    mb = [c for c in land if land[c] == "Mountain Belt"]
    if len(mb) != 2 or hex_dist(*mb) != 1 or any(coastal(cells, c) for c in mb): problems.append("mountain")
    sea = [c for c in land if land[c] == "Sea"]
    if len(sea) != 4 or not all(coastal(cells, c) for c in sea): problems.append("sea")
    profiles = []
    for i, seat in enumerate(starts):
        a, b = seat
        if sorted([hex_dist(a, (0, 0)), hex_dist(b, (0, 0))]) != [4, 5]: problems.append("centre")
        if hex_dist(a, b) != 7: problems.append("pair")
        if any(land[c] in ("Sea", "Mountain Belt") for c in seat): problems.append("start terrain")
        others = [c for j, s in enumerate(starts) if j != i for c in s]
        if any(hex_dist(x, y) < 3 for x in seat for y in others): problems.append("rival")
        profiles.append(sorted(hex_dist(x, y) for x in seat for y in others))
    if any(p != profiles[0] for p in profiles): problems.append("fair")
    return sorted(set(problems))
