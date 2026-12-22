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


COAST_COLOURS = {"sand": "#d8c08a", "wet_sand": "#b9a274", "shallow": "#5f9fb0"}
FACE_DOWN_COLOUR = "#6b5a44"
COAST_VARIANTS = 3
COAST_STEPS = 12
EDGE_INRADIUS = R * math.cos(math.radians(30))
TILE_EDGE = EDGE_INRADIUS * 0.985
SEA_EDGE = 2 * EDGE_INRADIUS - TILE_EDGE
SAND_HEIGHT = TOP + 0.008
SLOPE_FOOT = (SEA_EDGE + 0.08, TOP - 0.078)
SHALLOW_HEIGHT = TOP - 0.08


def edge_point(reach, along, height):
    return (reach, (2 * along - 1) * reach * math.tan(math.radians(30)), height)


def coast_row(reach_at, height_at):
    return [edge_point(reach_at(i / COAST_STEPS), i / COAST_STEPS, height_at(i / COAST_STEPS)) for i in range(COAST_STEPS + 1)]


def strip(name, inner, outer, colour):
    bm = bmesh.new()
    inside = [bm.verts.new(point) for point in inner]
    outside = [bm.verts.new(point) for point in outer]
    for i in range(COAST_STEPS):
        bm.faces.new((inside[i], outside[i], outside[i + 1], inside[i + 1]))
    link(name, bm, mat(colour))


def wobble(offset, scale):
    return lambda along: scale * math.sin(math.pi * along) * noise.noise(Vector((along * 3.2 + offset, offset, 0.5)))


def coast_piece():
    offset = random.uniform(0, 100)
    dry = wobble(offset, 0.12)
    wet = wobble(offset + 7, 0.05)
    shallow = wobble(offset + 13, 0.2)
    sand_inside = coast_row(lambda u: TILE_EDGE - 0.33 - dry(u), lambda u: SAND_HEIGHT + 0.006)
    wet_inside = coast_row(lambda u: TILE_EDGE - 0.13 - wet(u), lambda u: SAND_HEIGHT + 0.002)
    tile_edge = coast_row(lambda u: TILE_EDGE, lambda u: SAND_HEIGHT)
    foot = coast_row(lambda u: SLOPE_FOOT[0], lambda u: SLOPE_FOOT[1])
    shallow_inside = coast_row(lambda u: SLOPE_FOOT[0] - 0.02, lambda u: SHALLOW_HEIGHT)
    shallow_outside = coast_row(lambda u: SEA_EDGE + 0.42 + shallow(u), lambda u: SHALLOW_HEIGHT)
    strip("sand", sand_inside, wet_inside, COAST_COLOURS["sand"])
    strip("wet_sand", wet_inside, tile_edge, COAST_COLOURS["wet_sand"])
    strip("beach", tile_edge, foot, COAST_COLOURS["wet_sand"])
    strip("shallow", shallow_inside, shallow_outside, COAST_COLOURS["shallow"])


def face_down_tile():
    rot = math.radians(30)
    prism(6, R * 0.985, R * 0.985, 0, TOP * 0.55, mat(P["side"]), (0, 0), rot)
    prism(6, R * 0.985, R * 0.985, TOP * 0.55, TOP, mat(FACE_DOWN_COLOUR), (0, 0), rot)
    prism(6, R * 0.8, R * 0.77, TOP, TOP + 0.012, mat(shift(FACE_DOWN_COLOUR, 1.12)), (0, 0), rot)


TILE_MODELS = {
    **{name: build for land in LAND_TILES for name, build in variants_of(land, land_tile(land), LAND_TURNS.get(land, USUAL_TURNS)).items()},
    **variants_of("Sea", sea_tile, SEA_TURNS),
    **{f"coast-{number}": coast_piece for number in range(1, COAST_VARIANTS + 1)},
    "face-down": face_down_tile,
}
