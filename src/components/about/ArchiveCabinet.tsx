import type { CSSProperties } from "react";
import {
  axisVector,
  boxCorners,
  corners,
  cylinder,
  depthOf,
  fitProjection,
  lineOnTop,
  planOutline,
  slabOf,
  type Plan,
  type Projection,
  type SolidPaths,
} from "../../../vendor/anatomy/iso-kit";
import styles from "./ArchiveTimeline.module.css";

const viewWidth = 400;
const shelfHeight = 31;
const pull = 41;
const base: Plan = { x: 0, y: -9, w: 159, d: 124, r: 4 };
const color = {
  shell: ["#749495", "#263f44", "#345358", "#4e7073", "#627f82"],
  rail: ["#a8bcba", "#526b6d", "#617a7a", "#829b99", "#94aaa7"],
  dark: ["#51636a", "#182b31", "#243a40", "#314a50", "#43575f"],
  folder: ["#e0caa1", "#887450", "#a18a60", "#b8a178", "#c6b58d"],
  paper: ["#f2ead7", "#9d9380", "#b7ab97", "#cfc4af", "#e0d5bf"],
  brass: ["#d1a462", "#6d4d34", "#927050", "#ad885c", "#be9667"],
} as const;

type Finish = keyof typeof color;

function Solid({ paths, finish }: { paths: SolidPaths; finish: Finish }) {
  const [top, ...shades] = color[finish];
  return (
    <g>
      <path d={paths.fill} fill={top} />
      {paths.shades.map((shade, index) => shade ? <path key={shade} d={shade} fill={shades[index]} /> : null)}
      {paths.bevel ? <path d={paths.bevel} fill="none" stroke="#e8eeeb" strokeOpacity=".42" strokeWidth=".5" /> : null}
      <path d={paths.outline} fill="none" stroke="#324a4b" strokeOpacity=".68" strokeWidth=".47" />
      <path d={paths.crease} fill="none" stroke="#e1ece6" strokeOpacity=".26" strokeWidth=".55" />
    </g>
  );
}

function cabinet(projection: Projection) {
  const block = (x: number, y: number, w: number, d: number, z: number, h: number, finish: Finish, r = 1) => (
    <Solid paths={slabOf({ x, y, w, d, r }, z, h, projection, 2, r > 1 ? .6 : 0)} finish={finish} />
  );
  const screw = (x: number, y: number, z: number) => (
    <g>
      <Solid paths={cylinder(x, y, 1.35, z, .65, projection, 12)} finish="brass" />
      <path d={lineOnTop([x - .65, y], [x + .65, y], z + .65, projection)} stroke="#665443" strokeWidth=".5" />
    </g>
  );
  return { block, screw };
}

export function ArchiveCabinet({ title, count }: { title: string; count: number }) {
  const viewHeight = count > 3 ? 465 : 366;
  const roof = 17 + count * shelfHeight;
  const projection = fitProjection(boxCorners({ ...base, d: base.d + pull - 4 }, 0, roof + 8), viewWidth, viewHeight, {
    azimuth: 62,
    elevation: 24,
    pad: 14,
  });
  const [dx, dy] = axisVector(projection, [0, pull, 0]);
  const vars = { "--drawer-x": `${dx}px`, "--drawer-y": `${dy}px` } as CSSProperties;
  const { block, screw } = cabinet(projection);
  const feet = corners(base, 12).sort((a, b) => depthOf([...a, 0], projection) - depthOf([...b, 0], projection));

  return (
    <svg data-anatomy-cabinet viewBox={`0 0 ${viewWidth} ${viewHeight}`} role="img" aria-label={`Kabinet laci arsip isometrik untuk ${title.toLowerCase()}`} className={styles.cabinet} style={vars}>
      <path d={planOutline({ ...base, x: -6, y: -15, w: 172, d: 139, r: 12 }, 0, projection, 5)} fill="#cbd9cf" opacity=".55" />
      {feet.map(([x, y]) => <g key={`${x}-${y}`}>{block(x - 7, y - 6, 14, 12, 0, 4, "dark", 2)}</g>)}
      {block(base.x, base.y, base.w, base.d, 4, 7, "dark", 4)}
      {block(4, -5, 151, 115, 11, 6, "shell", 3)}
      {[12, 145].map((x) => <g key={x}>{block(x - 4, 1, 8, 96, 17, roof - 17, "dark")}</g>)}
      {block(16, 0, 125, 5, 17, roof - 17, "dark")}
      {Array.from({ length: count }, (_, level) => {
        const index = count - 1 - level;
        const z = 17 + level * shelfHeight;
        return (
          <g key={index}>
            {block(16, 5, 125, 92, z, 3, "shell")}
            {[20, 133].map((x) => <g key={x}>{block(x, 7, 4, 86, z + 3, 2.5, "rail")}</g>)}
            <g data-archive-drawer={index} className={styles.drawer}>
              {block(24, 7, 109, 87, z + 5.5, 2.5, "rail")}
              {block(24, 8, 4, 86, z + 8, 6, "dark")}
              {block(129, 8, 4, 86, z + 8, 6, "dark")}
              {block(28, 8, 101, 4, z + 8, 5.5, "shell")}
              {block(36, 21, 89, 68, z + 8, 2, "folder", 2)}
              {block(41, 23, 77, 58, z + 10, 1.1, "paper", 1)}
              {block(49, 26, 67, 51, z + 11.1, 1.1, "paper")}
              {block(50, 30, 64, 45, z + 12.2, 1, "folder")}
              {block(57, 69, 24, 6, z + 13.2, .6, "brass")}
              {[39, 46, 53, 60].map((y) => <path key={y} d={lineOnTop([59, y], [105, y], z + 13.2, projection)} stroke="#978360" strokeWidth=".65" />)}
              {block(21, 94, 114, 7, z + 5.5, 19, "shell", 2)}
              {block(35, 101, 25, 1.4, z + 11, 8, "brass")}
              {block(39, 102.4, 17, .5, z + 13, 3.6, "paper")}
              {[69, 110].map((x) => <g key={x}>{block(x, 101, 5, 8, z + 13, 4, "rail")}</g>)}
              {block(69, 109, 46, 4, z + 13, 4, "brass", 1.3)}
              {[29, 127].map((x) => <g key={x}>{screw(x, 97.3, z + 24.5)}</g>)}
            </g>
          </g>
        );
      })}
      {block(6, -2, 145, 108, roof, 5, "shell", 3)}
      {block(11, 2, 135, 98, roof + 5, 1.5, "rail", 2)}
      <path d={planOutline({ x: 15, y: 6, w: 127, d: 90, r: 2 }, roof + 6.5, projection, 4)} fill="none" stroke="#587a76" strokeWidth=".7" />
      {[18, 139].map((x) => [7, 93].map((y) => <g key={`${x}-${y}`}>{screw(x, y, roof + 6.5)}</g>))}
      {[16, 142].map((x) => [4, 104].map((y) => <g key={`${x}-${y}`}>{screw(x, y, 17)}</g>))}
    </svg>
  );
}
