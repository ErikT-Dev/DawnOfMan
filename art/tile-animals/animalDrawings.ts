export type FlatLook = "flat" | "outlined";
export type FlatAnimal =
  | "deer-alert"
  | "deer-graze"
  | "badger-walk"
  | "badger-sniff"
  | "fox-walk"
  | "fox-sniff"
  | "rabbit-sit"
  | "rabbit-nibble"
  | "bird-stand"
  | "bird-sing"
  | "bird-fly";

const FUR = "#b06f3c",
  FUR_DARK = "#7f4a27",
  FUR_LIGHT = "#c98a52",
  CREAM = "#f2e3c4",
  ANTLER = "#ead7ae",
  INK = "#2a1a10";

const deerLegs = `
<path fill="${FUR_DARK}" d="M140 114L156 110L153 150L152 190H143L144 150Z M60 114C74 112 84 120 82 130C80 142 73 148 71 158L74 190H65L60 157Z"/>
<path fill="${FUR}" d="M124 114L146 110L141 150L140 188H130L130 150Z M42 108C62 108 74 118 72 130C70 142 61 148 59 158L62 188H52L48 157C50 146 40 130 42 108Z"/>
<path fill="${INK}" d="M129.500 184H140.500L142 192H129Z M51.500 184H62.500L64 192H51Z M143 184H152L154 192H142Z M65 184H74L76 192H64Z"/>`;
const deerHead = `
<g fill="none" stroke="${FUR_LIGHT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M162 31C162 16 172 8 180 -10 M166 15C176 14 184 9 189 0"/></g>
<path fill="${FUR}" d="M141 46C141 34 151 28 163 30C173 32 184 40 192 45C197 50 193 57 186 57C176 58 168 63 158 61C148 59 141 55 141 46Z"/>
<path fill="${CREAM}" d="M160 60C170 61 178 57 187 57C193 56 195 53 194.500 50C184 52 172 52 160 60Z"/>
<path fill="${FUR_DARK}" d="M149 38C137 34 126 27 122 18C136 17 149 24 155 34Z"/>
<ellipse cx="192" cy="47" rx="5.500" ry="5" fill="${INK}"/><circle cx="166" cy="41" r="3.600" fill="${INK}"/><circle cx="167.200" cy="39.800" r="1.200" fill="#fff"/>
<g fill="none" stroke="${ANTLER}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M155 31C146 16 138 6 144 -16 M147 15C157 13 164 6 166 -6 M141 1C134 -3 128 -9 127 -18"/></g>`;
const deerMarks = `
<ellipse cx="42" cy="108" rx="7" ry="14" fill="${CREAM}"/><path fill="${FUR_DARK}" d="M43 90C33 92 28 102 31 114C38 111 43 104 46 97Z"/>
<g fill="${CREAM}"><circle cx="66" cy="95" r="3.200"/><circle cx="80" cy="103" r="3.200"/><circle cx="84" cy="92" r="2.800"/><circle cx="98" cy="100" r="3.200"/><circle cx="60" cy="108" r="2.800"/><circle cx="112" cy="95" r="2.800"/></g>`;
const belly = `<path fill="${CREAM}" d="M70 131C84 121 112 121 130 126C122 134 94 130 70 131Z"/>`;
const deerAlert = `${deerLegs}<path fill="${FUR}" d="M38 104C36 86 52 80 70 82C90 85 108 86 122 79C134 71 141 58 144 42L166 52C164 74 160 94 151 109C144 124 130 132 112 130C94 129 80 128 68 132C50 136 39 124 38 104Z"/><path fill="${CREAM}" d="M157 60L166 54C164 74 160 94 151 109C152 92 156 76 157 60Z"/>${belly}${deerMarks}${deerHead}`;
const deerGraze = `${deerLegs}<path fill="${FUR}" d="M38 104C36 86 52 80 70 82C92 86 112 82 128 84C148 88 162 106 176 130L190 146L170 162C158 148 150 136 140 128C130 133 122 131 112 130C94 129 80 128 68 132C50 136 39 124 38 104Z"/>${belly}${deerMarks}<g transform="translate(181 148) rotate(62) translate(-154 -46)">${deerHead}</g>`;

const badgerHead = `
<path fill="#f6f0e2" d="M158 60C168 48 184 48 197 57C210 67 222 78 231 85C236 90 231 98 222 98C204 101 180 103 166 97C154 91 151 69 158 60Z"/>
<path fill="#26211f" d="M156 66C172 57 194 65 215 83C205 90 188 88 176 84C167 81 158 77 156 66Z"/>
<circle cx="164" cy="55" r="8" fill="#26211f"/><path d="M158 50C161 46 168 46 170 50" fill="none" stroke="#f6f0e2" stroke-width="3.500" stroke-linecap="round"/>
<circle cx="191" cy="74" r="2.400" fill="#fff"/><ellipse cx="230" cy="89" rx="6.500" ry="5.500" fill="#26211f"/>`;
const badgerBody = `
<path fill="#d9d2c4" d="M34 70C20 68 8 76 3 88C15 95 30 92 42 84Z"/>
<path fill="#1f1b19" d="M58 92H80L78 118H58Z M130 92H152L150 118H130Z"/>
<path fill="#98948d" d="M26 84C26 56 60 36 100 36C136 36 162 46 176 62L174 96C150 108 60 110 40 104C30 100 26 94 26 84Z"/>
<path fill="#b9b4aa" d="M44 62C60 46 82 40 102 40C122 40 140 44 154 51C130 50 70 50 44 62Z"/>
<path fill="#3f3b38" d="M28 90C60 99 140 99 174 88L172 100C150 110 60 112 42 106C34 102 30 98 28 90Z"/>
<path fill="#2b2624" d="M40 94H64L62 116C66 118 68 120 68 122H42C40 112 38 104 40 94Z M148 94H172L170 116C174 118 176 120 176 122H150C148 112 147 104 148 94Z"/>`;

const foxBody = `
<path fill="#a8481c" d="M138 80L154 74L152 104L153 129H144L142 104Z M64 74C80 76 88 84 84 94C82 100 78 104 76 109L79 129H70L66 107Z"/><path fill="#241a17" d="M142.500 108H152L153 131H144Z M67 110H76L79 131H70Z"/>
<path fill="#d9692b" d="M56 62C38 48 14 54 2 74C-7 91 1 105 16 105C36 103 50 90 62 78Z"/><path fill="#f7eedd" d="M2 74C-7 91 1 105 16 105C23 97 17 82 2 74Z"/>
<path fill="#d9692b" d="M46 66C48 50 68 45 90 47C112 49 128 45 138 38L161 54C160 72 152 86 138 89C116 93 84 88 68 89C52 89 44 80 46 66Z"/>
<path fill="#f7eedd" d="M150 56L161 54C160 72 152 86 138 89C143 79 147 68 150 56Z"/>
<path fill="#d9692b" d="M124 84L144 78L140 104L139 128H130L128 104Z M48 70C66 70 76 80 74 92C72 100 67 104 65 110L67 128H57L53 107C55 98 46 86 48 70Z"/>
<path fill="#241a17" d="M128.500 107H140L139 128L141 131H129.500Z M53.500 109H65L67 128L69 131H57Z"/>`;
const foxHead = `
<path fill="#a8481c" d="M156 24L160 -3L174 24Z"/><path fill="#241a17" d="M158.300 8L160 -3L166 8.500Z"/>
<path fill="#d9692b" d="M135 40C136 27 149 20 164 22C175 24 186 36 200 45C203 50 199 55 192 55C178 59 162 63 150 59C140 55 134 48 135 40Z"/>
<path fill="#f7eedd" d="M148 58C158 47 176 47 201 48C201 53 197 55 192 55C178 59 162 63 148 58Z"/>
<path fill="#d9692b" d="M139 34L136 0L160 23Z"/><path fill="#241a17" d="M137 11L136 0L145 8.500Z"/><path fill="#8c3a17" d="M143 28L141 13L152 23Z"/>
<circle cx="169" cy="36" r="3.800" fill="${INK}"/><circle cx="170.300" cy="34.700" r="1.300" fill="#fff"/><ellipse cx="200" cy="46.500" rx="5" ry="4.500" fill="${INK}"/>`;

const rabbitBody = `
<circle cx="17" cy="97" r="11" fill="#f7f0e2"/>
<path fill="#a4875f" d="M19 100C17 70 42 54 66 56C86 56 97 70 99 90C101 110 96 120 84 120H34C24 118 20 110 19 100Z"/>
<path fill="#efe2c8" d="M90 66C98 74 102 92 99 106C97 114 92 118 86 118C82 100 84 82 90 66Z"/>
<path fill="#8c7150" d="M80 90L93 86L95 114H102C106 116 106 121 102 121H84Z"/>
<ellipse cx="45" cy="97" rx="27" ry="23" fill="#b89a70"/><path fill="#8c7150" d="M36 112H70C78 112 78 121 70 121H36C30 120 30 113 36 112Z"/>`;
const rabbitHead = `
<g transform="rotate(8 98 40)"><ellipse cx="97" cy="16" rx="7.500" ry="26" fill="#8c7150"/></g>
<g transform="rotate(-16 88 40)"><ellipse cx="86" cy="16" rx="8.500" ry="27" fill="#a4875f"/><ellipse cx="87" cy="18" rx="4.200" ry="19" fill="#e2a793"/></g>
<path fill="#a4875f" d="M74 58C74 42 88 36 101 38C114 40 124 50 125 60C125 70 114 76 100 76C84 76 74 70 74 58Z"/>
<path fill="#efe2c8" d="M106 62C112 57 120 57 125 61C124 70 114 76 100 76C98 70 101 65 106 62Z"/>
<circle cx="104" cy="52" r="4.800" fill="${INK}"/><circle cx="105.700" cy="50.300" r="1.700" fill="#fff"/><ellipse cx="124" cy="59" rx="4" ry="3.500" fill="#b5605a"/>`;

function birdStanding(isSinging: boolean): string {
  return `
<path d="M80 100L78 126M92 100L92 126M72 127H86M86 127H100" stroke="#4a3018" stroke-width="4" stroke-linecap="round" fill="none"/>
<path fill="var-wing" d="M2 84L48 62L54 82L10 96Z"/>
<path fill="var-back" d="M38 76C42 50 68 38 90 34C98 20 124 18 131 36C133 44 131 48 133 56C134 86 110 105 84 105C60 105 42 94 38 76Z"/>
<path fill="var-breast" d="M112 38C120 32 130 36 131 44C138 76 118 102 88 105C90 88 98 74 104 60C106 50 106 44 112 38Z"/>
<path fill="var-belly" d="M124 78C116 94 102 103 84 105C74 105 66 103 58 99C80 100 106 94 124 78Z"/>
<path fill="var-wing" d="M50 70C62 56 86 58 98 66C92 86 64 96 32 90C42 86 46 78 50 70Z"/>
${isSinging ? `<path fill="#f0a52c" d="M129 29L151 22L133 38Z M131 40L149 44L131 47Z"/><path d="M160 22C166 28 166 38 161 45M170 14C180 25 180 42 171 54" stroke="#fff6d8" stroke-width="4.500" stroke-linecap="round" fill="none"/>` : `<path fill="#f0a52c" d="M130 33L151 39L131 46Z"/>`}
<circle cx="118" cy="33" r="4.500" fill="${INK}"/><circle cx="119.500" cy="31.500" r="1.500" fill="#fff"/>`;
}

const birdFlying = `<g transform="translate(6 22) rotate(-8 80 60)">
<path fill="var-wing" d="M88 48C78 22 88 -8 110 -30C122 -4 122 24 112 46Z"/>
<path fill="var-wing" d="M-4 62L44 54L46 74L2 80Z"/>
<path fill="var-back" d="M36 66C46 48 76 44 98 42C106 30 128 30 134 44C136 60 122 80 92 84C66 86 44 80 36 66Z"/>
<path fill="var-breast" d="M118 42C126 38 134 42 135 48C134 64 120 80 92 84C100 72 108 54 118 42Z"/>
<path fill="var-belly" d="M112 74C100 83 76 87 56 79C76 80 96 78 112 74Z"/>
<path fill="var-wing" d="M58 60C34 40 20 12 20 -18C54 -6 84 18 96 54C86 64 70 66 58 60Z"/>
<path fill="var-back" d="M68 56C52 42 42 24 38 6C58 16 76 32 86 52Z"/>
<path fill="#f0a52c" d="M133 42L153 49L133 54Z"/><circle cx="121" cy="46" r="4.200" fill="${INK}"/><circle cx="122.300" cy="44.700" r="1.400" fill="#fff"/></g>`;

const SHAPES: Record<
  FlatAnimal,
  { readonly box: readonly [number, number, number, number]; readonly drawing: string }
> = {
  "deer-alert": { box: [10, -34, 200, 234], drawing: deerAlert },
  "deer-graze": { box: [10, 60, 260, 140], drawing: deerGraze },
  "badger-walk": { box: [-8, 24, 256, 106], drawing: badgerBody + badgerHead },
  "badger-sniff": {
    box: [-8, 24, 256, 106],
    drawing: `${badgerBody}<g transform="rotate(17 164 78)">${badgerHead}</g>`,
  },
  "fox-walk": { box: [-10, -10, 222, 146], drawing: foxBody + foxHead },
  "fox-sniff": {
    box: [-10, -10, 222, 146],
    drawing: `${foxBody}<g transform="rotate(30 142 54)">${foxHead}</g>`,
  },
  "rabbit-sit": { box: [0, -18, 138, 144], drawing: rabbitBody + rabbitHead },
  "rabbit-nibble": {
    box: [0, -18, 158, 144],
    drawing: `${rabbitBody}<g transform="translate(2 8) rotate(28 80 66)">${rabbitHead}</g>`,
  },
  "bird-stand": { box: [-8, 8, 196, 128], drawing: birdStanding(false) },
  "bird-sing": { box: [-8, 8, 196, 128], drawing: birdStanding(true) },
  "bird-fly": { box: [-12, -24, 186, 142], drawing: birdFlying },
};
const PLUMAGE = [
  { wing: "#5d3e22", back: "#8f683d", breast: "#ea6a33", belly: "#f3e6cc" },
  { wing: "#275f98", back: "#4b97d3", breast: "#f6cf4c", belly: "#fbe899" },
  { wing: "#7d5d20", back: "#dcab2c", breast: "#fbdc55", belly: "#fff0ab" },
] as const;

function colouredDrawing(animal: FlatAnimal, plumage: number): string {
  const colours = PLUMAGE[plumage % 3] ?? PLUMAGE[0];
  return SHAPES[animal].drawing
    .replaceAll("var-wing", colours.wing)
    .replaceAll("var-back", colours.back)
    .replaceAll("var-breast", colours.breast)
    .replaceAll("var-belly", colours.belly);
}

export function animalMarkup(animal: FlatAnimal, plumage: number): string {
  return colouredDrawing(animal, plumage);
}

export function flatAnimalPicture(
  animal: FlatAnimal,
  look: FlatLook,
  plumage: number,
): { readonly url: string; readonly ratio: number; readonly height: number } {
  const {
    box: [x, y, w, h],
  } = SHAPES[animal];
  const coloured = colouredDrawing(animal, plumage);
  const radius = animal.startsWith("bird") ? 4.5 : 4;
  const outline = `<filter id="o" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="${radius}" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="e"/><feMerge><feMergeNode in="e"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="${x} ${y} ${w} ${h}">${look === "outlined" ? outline : ""}<g${look === "outlined" ? ' filter="url(#o)"' : ""}>${coloured}</g></svg>`;
  return { url: `data:image/svg+xml,${encodeURIComponent(svg)}`, ratio: w / h, height: h };
}
