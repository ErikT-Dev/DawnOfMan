MEADOWS_RELIEF = 0.5


def meadows_1():
    meadows(Tile(0, 0, P["meadows"], P["amp"] * MEADOWS_RELIEF))


TILE_MODELS = {"meadows-1": meadows_1}
