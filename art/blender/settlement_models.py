SETTLEMENT_SIZE_ON_THE_MAP = 1.7
SETTLEMENT_PLACEMENT = Matrix.Scale(SETTLEMENT_SIZE_ON_THE_MAP / K, 4)
SETTLEMENT_PREVIEW_FRAME = 1.9
SETTLEMENT_PREVIEW_AIM = 0.33
RED = TRIBE_PREVIEW_COLOUR


class FlatGround:
    cx = 0.0
    cy = 0.0

    def h(self, wx, wy):
        return 0.0


def camp(t):
    tent(t, -0.2, 0.18, 1.0)
    tent(t, 0.22, 0.26, 0.85)
    fire(t, 0.02, -0.08)
    drying_rack(t, 0.12, -0.3)
    pennant(t, -0.42, -0.12)


def village(t):
    for wx, wy in [(-0.3, 0.28), (0.06, 0.4), (0.38, 0.24), (-0.42, -0.12), (0.42, -0.16)]:
        hut(t, wx, wy, 0.8)
    totem(t, -0.1, 0.05)
    fire(t, 0.14, -0.05)
    palisade(t, 0.0, 0.0, 0.6, math.radians(10), math.radians(170), 16)
    pennant(t, 0.02, -0.36)


def city(t):
    longhouse(t, 0.0, 0.32, 0.8)
    for wx, wy in [(-0.4, -0.02), (0.4, -0.04), (-0.2, -0.32), (0.22, -0.34)]:
        hut(t, wx, wy, 0.65)
    menhir(t, -0.12, 0.04, 0.28)
    menhir(t, 0.12, 0.06, 0.22)
    fire(t, 0.0, -0.12, 0.9)
    stone_wall(t, 0.0, 0.05, 0.58, math.radians(5), math.radians(175), 20)
    pennant(t, -0.38, 0.52, 0.7)
    pennant(t, 0.38, 0.52, 0.7)


def pen(t):
    fence(t, 0.0, 0.0, 0.42, 14)
    for wx, wy, a, c in [(-0.18, 0.1, 0.4, "#7a5a3a"), (0.18, 0.08, 2.6, "#e0d6c2"), (0.0, -0.16, -0.3, "#5a4030")]:
        animal(t, wx, wy, a, c)
    pennant(t, 0.46, -0.12)


def field(t):
    for row in range(5):
        grain_row(t, -0.3 + row * 0.15, 0.42 - abs(row - 2) * 0.06)
    pennant(t, -0.5, 0.0)


def settlement_model(layout):
    def build():
        before = set(scene.objects)
        layout(FlatGround())
        for part in (o for o in scene.objects if o not in before and o.type == "MESH"):
            put_on_tribe_material(part)
    return build


SETTLEMENT_MODELS = {
    "settlement": settlement_model(camp),
    "village": settlement_model(village),
    "city": settlement_model(city),
    "pen": settlement_model(pen),
    "field": settlement_model(field),
}
