/**
 * The kit for the "logo cut" item drawings: solid black and rust shapes, with
 * every detail made by a line cut out of them, the way the dogs in the logo are
 * drawn. A cut takes the color behind the item from --cut (white if unset), so
 * a piece also gets a clean edge against whatever it sits on.
 */

export const INK = "#141413";
export const RUST = "#8c431c";
const CUT = "var(--cut, #fff)";
const ROUND = { strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** `cut` is how wide the cut lines are, in the drawing's own units. */
export type CutProps = { cut: number };

/** One solid part, with a cut all around it. Later parts sit in front. */
export function Part({ d, rust = false, cut }: CutProps & { d: string; rust?: boolean }) {
  return <path d={d} fill={rust ? RUST : INK} stroke={CUT} strokeWidth={cut} {...ROUND} />;
}

/** Lines cut out of the parts drawn so far. */
export function Cuts({ d, cut }: CutProps & { d: string }) {
  return <path d={d} fill="none" stroke={CUT} strokeWidth={cut * 0.9} {...ROUND} />;
}

/** A bent bar, such as a bike frame or a spring, with a cut on both sides. */
export function Bar({ d, width, rust = false, cut }: CutProps & { d: string; width: number; rust?: boolean }) {
  return (
    <>
      <path d={d} fill="none" stroke={CUT} strokeWidth={width + cut} {...ROUND} />
      <path d={d} fill="none" stroke={rust ? RUST : INK} strokeWidth={width} {...ROUND} />
    </>
  );
}

const ROCKY = "M115 1Q102 1 92 4Q81 8 73 12Q64 17 56 26Q47 35 36 45Q24 55 23 58Q21 61 21 65Q20 69 21 72Q21 74 25 80Q28 87 35 93Q41 99 54 107Q68 115 77 121Q86 128 90 129Q94 131 98 131Q102 130 105 128Q107 126 109 123Q111 119 113 109Q116 98 116 92Q116 87 110 66Q105 45 105 40Q105 34 106 31Q107 27 108 26Q109 25 109 32Q108 38 109 43Q109 48 113 60Q118 72 120 82Q122 91 121 99Q121 106 117 117Q114 128 112 131Q110 134 107 135Q104 137 98 137Q91 138 86 135Q81 133 72 127Q63 120 49 113Q35 105 29 124Q23 143 12 170Q1 197 9 206Q17 216 26 224Q35 232 50 244Q66 255 86 264Q106 274 131 281Q156 288 156 286Q157 285 151 258Q145 232 143 221Q142 210 143 198Q144 186 147 178Q150 169 156 162Q162 155 163 153Q164 151 168 152Q171 152 182 156Q193 160 199 160Q206 160 214 159Q222 158 235 153Q248 148 250 146Q252 144 255 141Q257 138 258 130Q259 123 264 113Q269 103 269 99Q269 96 267 93Q266 91 263 90Q261 88 245 83Q229 78 219 74Q209 70 208 67Q207 65 207 56Q208 46 207 45Q206 43 197 33Q188 22 180 17Q173 12 165 9Q157 6 150 4Q144 3 135 2Q127 1 115 1ZM105 167Q106 166 107 167Q108 168 112 178Q116 189 121 198Q126 208 130 221Q134 234 133 235Q133 236 125 229Q118 222 113 214Q108 205 106 199Q105 194 105 181Q105 168 105 167ZM248 137Q249 136 249 137Q249 138 247 140Q245 141 241 143Q237 145 242 141Q246 137 248 137ZM261 94Q263 94 262 95Q262 96 254 101Q245 106 243 105Q242 105 240 102Q238 99 239 98Q240 96 246 95Q252 93 256 93Q260 93 261 94ZM175 56Q176 60 175 62Q174 64 173 64Q171 65 167 65Q164 65 158 63Q151 61 155 58Q158 54 162 52Q166 50 170 52Q173 53 175 56ZM173 38Q173 37 176 39Q180 42 181 44Q182 47 183 52Q183 58 182 58Q182 60 181 59Q180 58 179 53Q178 48 175 44Q172 39 173 38Z";
const ROCKY_SHAPE = "M115 1Q102 1 94 3Q86 6 77 10Q69 14 46 36Q22 58 21 62Q20 66 21 70Q21 74 25 80Q28 87 32 91Q36 96 37 98Q37 100 36 103Q34 106 28 126Q22 146 11 171Q1 197 9 206Q17 216 26 224Q35 232 50 244Q66 255 86 264Q106 274 131 281Q156 288 156 286Q157 285 151 258Q145 232 143 221Q142 210 143 198Q144 186 147 177Q151 168 154 164Q158 159 162 155Q166 152 169 152Q172 152 182 156Q193 160 199 160Q206 160 214 159Q222 158 235 153Q248 148 252 143Q257 138 258 130Q259 123 264 113Q269 103 269 99Q269 96 265 92Q261 88 245 83Q229 78 220 74Q210 70 208 67Q207 65 207 54Q206 43 197 33Q188 22 180 17Q173 12 158 8Q144 3 135 2Q127 1 115 1Z";

/** Rocky, the black dog, traced from the logo. He is 268 wide and 288 tall and looks right. */
export function Rocky({ cut }: CutProps) {
  return (
    <>
      <path d={ROCKY_SHAPE} fill={CUT} stroke={CUT} strokeWidth={cut} {...ROUND} />
      <path d={ROCKY} fill={INK} fillRule="evenodd" />
    </>
  );
}
