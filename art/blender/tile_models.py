TILE_PLACEMENT = Matrix.Translation((0, 0, CLIENT_TILE_TOP)) @ Matrix.Scale(1 / K, 4) @ Matrix.Translation((0, 0, -TOP))
BOARD_KEEP_OUT = (0.83, 0.33)
BOARD_PLAQUE_Y = -0.385
CLEARING = (0.0, 0.3, 0.0)
BOARDLESS = ("Mountain Belt",)
GROUND = {"Mountain Belt": "mountain_belt"}
SEA_TURNS = ((0, False), (180, False))
LAND_TURNS = {"Mountain Belt": ((0, False), (120, False), (240, False))}
USUAL_TURNS = ((0, False), (0, True), (0, False))


def taiga(t):
    land_props(t, "Taiga")


LAND_TILES = {
    "Forest": (Tile, forest),
    "Jungle": (Tile, jungle),
    "Meadows": (Tile, meadows),
    "Shrublands": (Tile, shrublands),
    "Wetlands": (Tile, wetlands),
    "Highlands": (HillTile, highlands_props),
    "Taiga": (Tile, taiga),
    "Tundra": (TundraTile, tundra),
    "Mountain Belt": (Tile, mountain_belt_props),
}


def keep_board_place_clear(has_board):
    global PLAQUE_Y
    KEEP_OUT[:] = BOARD_KEEP_OUT if has_board else (0, 0)
    PLAQUE_Y = BOARD_PLAQUE_Y


def land_tile(land):
    def build():
        keep_board_place_clear(land not in BOARDLESS)
        tile_class, props = LAND_TILES[land]
        props(tile_class(0, 0, P[GROUND.get(land, land.lower())], P["amp"] * AMP[land]))
    return build


def sea_tile():
    rot = math.radians(30)
    prism(6, R * 0.985, R * 0.985, 0, TOP - 0.12, mat(P["side"]), (0, 0), rot)
    prism(6, R * 0.985, R * 0.985, TOP - 0.12, TOP - 0.095, mat(P["water"], 0.12), (0, 0), rot)
    water_surface(0, 0)


def turned(build, degrees, mirrored):
    def build_turned():
        before = set(scene.objects)
        build()
        turn = Matrix.Rotation(math.radians(degrees), 4, "Z") @ Matrix.Scale(-1 if mirrored else 1, 4, (1, 0, 0))
        for part in set(scene.objects) - before:
            part.matrix_basis = turn @ part.matrix_basis
    return build_turned


def slug_of(land):
    return land.lower().replace(" ", "-")


def variants_of(land, build, turns):
    return {f"{slug_of(land)}-{number}": turned(build, degrees, mirrored) for number, (degrees, mirrored) in enumerate(turns, 1)}


TILE_MODELS = {
    **{name: build for land in LAND_TILES for name, build in variants_of(land, land_tile(land), LAND_TURNS.get(land, USUAL_TURNS)).items()},
    **variants_of("Sea", sea_tile, SEA_TURNS),
}
