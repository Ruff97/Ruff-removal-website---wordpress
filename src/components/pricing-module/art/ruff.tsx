import type { ArtMap } from "./index";
import { Bar, Cuts, Part, Rocky, type CutProps } from "./cut";

/**
 * The ruff stuff, in the logo's style. Each drawing fills its item's box from
 * (0, 0) to (w, h) in items.ts, front on, with a flat base. Every item is worn
 * in one way, and that detail sits in an `art-*` group so it can move once when
 * the item is tapped (see globals.css).
 */

/** Sags on the right, and somebody patched it. */
function Couch({ cut }: CutProps) {
  return (
    <>
      <Part cut={cut} d="M12 106 L44 106 L38 131 L18 131 Z" />
      <Part cut={cut} d="M232 106 L264 106 L258 131 L238 131 Z" />
      <Part cut={cut} d="M36 88 L33 40 C32 14 46 3 74 3 C112 0 160 8 208 2 C234 0 243 13 243 36 L242 88 Z" />
      <Cuts cut={cut} d="M139 6 C136 28 140 46 138 70" />
      <Part cut={cut} rust d="M168 24 L197 19 L202 45 L172 50 Z" />
      <g className="art-squash">
        <Part cut={cut} rust d="M44 72 C70 60 112 60 138 70 L138 98 L45 98 Z" />
        <Part cut={cut} rust d="M138 70 C162 84 204 84 233 66 L234 98 L138 98 Z" />
      </g>
      <Part cut={cut} d="M42 96 L236 95 L236 118 L42 120 Z" />
      <Part cut={cut} d="M3 64 C0 34 48 32 50 60 L55 112 C55 117 52 120 47 120 L16 121 C10 121 8 118 8 112 Z" />
      <Part cut={cut} d="M273 64 C276 34 228 32 226 60 L221 112 C221 117 224 120 229 120 L260 121 C266 121 268 118 268 112 Z" />
      <Cuts cut={cut} d="M15 66 C14 49 37 48 38 62 C38 71 27 72 26 65 M261 66 C262 49 239 48 238 62 C238 71 249 72 250 65" />
    </>
  );
}

/** The door will not stay shut. */
function Fridge({ cut }: CutProps) {
  return (
    <>
      <Part cut={cut} d="M8 184 L40 184 L35 220 L13 220 Z" />
      <Part cut={cut} d="M72 184 L104 184 L99 220 L77 220 Z" />
      <Part cut={cut} rust d="M20 58 L108 58 L108 190 C108 196 105 199 99 199 L20 199 Z" />
      <Cuts cut={cut} d="M70 104 L108 104 M70 150 L108 150" />
      <Part cut={cut} d="M2 18 C2 7 7 1 18 1 L92 1 C103 1 108 7 108 18 L108 60 L2 60 Z" />
      <Cuts cut={cut} d="M90 20 L90 40" />
      <g className="art-swing">
        <Part cut={cut} d="M7 60 L78 60 L78 194 L7 205 C3 205 1 203 1 199 L1 66 C1 62 3 60 7 60 Z" />
        <Cuts cut={cut} d="M64 88 L64 134" />
        <Part cut={cut} rust d="M16 90 L43 87 L46 113 L19 117 Z" />
      </g>
    </>
  );
}

/** Floppy, with one spring loose. */
function Mattress({ cut }: CutProps) {
  return (
    <>
      <g className="art-boing">
        <Bar cut={cut} width={7} rust d="M66 14 C46 6 90 4 74 -5 C54 -14 94 -16 80 -25 C66 -33 80 -40 94 -36" />
      </g>
      <Part cut={cut} rust d="M4 30 C60 20 96 36 142 35 C190 34 226 20 281 28 L279 46 C278 53 274 55 268 54 C226 48 190 57 142 57 C96 57 60 48 14 55 C7 56 4 53 4 47 Z" />
      <Part cut={cut} d="M10 38 C2 38 1 32 1 24 C1 10 10 4 22 3 C34 2 42 4 47 9 C54 3 82 4 93 14 C102 7 128 8 139 14 C148 7 174 6 185 11 C194 4 220 1 231 6 C242 -1 268 -2 277 6 C284 12 284 32 274 35 C226 29 190 41 142 42 C96 43 60 30 10 38 Z" />
      <Cuts cut={cut} d="M47 8 L49 22 M93 13 L94 27 M139 13 L139 28 M185 10 L184 25 M231 5 L229 19" />
    </>
  );
}

/** The front tire is flat. */
function Bike({ cut }: CutProps) {
  return (
    <>
      <Bar cut={cut} width={7} d="M22 30 a18.5 18.5 0 1 0 .1 0 Z" />
      <g className="art-wobble">
        <Bar cut={cut} width={7} d="M80 67.5 A18.5 18.5 0 1 1 100 67.5 Z" />
        <Bar cut={0} width={7} d="M77 67.5 L103 67.5" />
      </g>
      <Bar cut={cut} width={6} rust d="M22 49 L41 23 L78 22 L54 49 L22 49 M41 23 L54 49 M90 52 L76 9" />
      <Bar cut={cut} width={6} d="M41 23 L38 12 M28 10 C34 13 42 12 50 10 M74 10 C78 3 88 2 92 9" />
      <Part cut={cut} d="M54 42 a7 7 0 1 0 .1 0 Z" />
    </>
  );
}

/** One board is falling off, and somebody left the duck in. */
function HotTub({ cut }: CutProps) {
  return (
    <>
      <Part cut={cut} d="M74 26 a24 24 0 1 0 .1 0 Z" />
      <Part cut={cut} d="M118 -4 a32 32 0 1 0 .1 0 Z" />
      <Part cut={cut} d="M166 22 a24 24 0 1 0 .1 0 Z" />
      <Cuts cut={cut} d="M104 27 C104 18 110 12 118 11" />
      <g className="art-bob">
        <Part cut={cut} rust d="M262 76 C240 62 242 42 256 34 C232 20 238 -18 270 -19 C302 -20 312 14 292 32 C318 40 342 32 356 12 C370 40 362 70 330 78 Z" />
        <Part cut={cut} d="M250 -8 C236 -6 222 0 214 9 C226 17 240 20 254 18 Z" />
        <Cuts cut={cut} d="M273 -3 l0 .1" />
      </g>
      <Part cut={cut} d="M22 88 L399 88 L391 184 C391 188 388 191 384 191 L37 191 C33 191 30 188 30 184 Z" />
      <Cuts cut={cut} d="M66 94 L70 189 M112 94 L114 189 M158 94 L159 189 M262 94 L261 189 M308 94 L306 189 M354 94 L350 189" />
      <Part cut={cut} rust d="M190 90 L236 98 L222 191 L177 187 Z" />
      <Part cut={cut} d="M12 58 L409 58 C416 58 420 62 420 68 L418 86 C417 91 414 94 408 94 L13 94 C7 94 4 91 3 86 L1 68 C1 62 5 58 12 58 Z" />
    </>
  );
}

/** Rocky already found something good in here. */
function JunkPile({ cut }: CutProps) {
  return (
    <>
      <Part cut={cut} d="M146 82 L226 10 L240 26 L162 98 Z" />
      <Bar cut={cut} width={6} d="M150 82 L157 40" />
      <Part cut={cut} rust d="M124 34 L143 2 L172 8 L179 46 Z" />
      <g className="art-peek">
        <g transform="translate(46 0) scale(.29)">
          <Rocky cut={cut / 0.29} />
        </g>
      </g>
      <Part cut={cut} d="M160 64 L184 54 L166 47 L142 60 Z" />
      <Part cut={cut} rust d="M86 68 L160 63 L163 119 L89 120 Z" />
      <Cuts cut={cut} d="M122 66 L125 118" />
      <Part cut={cut} d="M86 68 L70 56 L112 51 L126 65 Z" />
      <Part cut={cut} d="M5 120 C-6 92 12 76 31 72 C24 63 31 55 40 59 C49 53 58 60 51 71 C75 78 88 98 78 120 Z" />
      <Cuts cut={cut} d="M35 74 C29 84 27 94 29 104 M47 74 C53 84 57 94 56 103" />
      <Part cut={cut} d="M208 52 a34 34 0 1 0 .1 0 Z" />
      <Cuts cut={cut} d="M208 71 a15 15 0 1 0 .1 0 Z M208 52 L208 59 M242 86 L235 86 M174 86 L181 86 M232 62 L227 67 M184 62 L189 67" />
    </>
  );
}

export const RUFF_ART: ArtMap = {
  couch: Couch,
  fridge: Fridge,
  mattress: Mattress,
  bike: Bike,
  hotTub: HotTub,
  junkPile: JunkPile,
};
