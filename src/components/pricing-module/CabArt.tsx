import { FRONT_WHEEL, TRUCK_COLORS as C, WHEEL_R } from "./geometry";

/**
 * The cab traced from the photo of the truck as it stands at the end of the
 * drift stop (see driftStop.ts), so the photo can fade out over it without a
 * second cab showing. Every number here was measured off that picture, in
 * scene units. The photo is a three-quarter view pulled square, so the cab's
 * front face shows as a narrow strip on the right, and the front of the bed
 * with its tool cabinet fills the space behind the cab.
 *
 * Flat fills only. Ids used in <defs> all start with "pm-cab-".
 */

/* Colours that TRUCK_COLORS does not carry (the same ones TruckArt.tsx uses). */
const INK = "#1b1b1b";
const FRAME_LIGHT = "#3b3f44";
const FRAME_MID = "#2c2f33";
const SILVER = "#cdd3da";
const SILVER_SHADE = "#8c95a0";
const AMBER = "#f08a24";
const LAMP = "#f5f7f9";

type Pt = readonly [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;

/** A smooth curve through the points, continuing a path that is already at the first one. */
function curve(points: readonly Pt[]): string {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))];
  let d = "";
  for (let i = 0; i < points.length - 1; i += 1) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/* The space kept clear around the front wheel. */
const ARCH_R = WHEEL_R + 13;
const archX = (y: number, side: 1 | -1) => r1(FRONT_WHEEL.x + side * Math.sqrt(ARCH_R ** 2 - (FRONT_WHEEL.y - y) ** 2));

/* The top of the wheel arch flare, front to back, and the edge of the opening under it. */
const FLARE_OUTER: readonly Pt[] = [
  [1459, 703],
  [1450, 683],
  [1443, 667],
  [1433, 650],
  [1421, 632],
  [1407, 618],
  [1391, 609],
  [1365, 601],
];
const FLARE_INNER: readonly Pt[] = [
  [1310, 617],
  [1360, 618],
  [1390, 628],
  [1415, 645],
  [1430, 668],
];
const FLARE_FOOT: Pt = [archX(703, 1), 703];
const WELL_FOOT: Pt = [archX(703, -1), 703];
const FLARE_INNER_PATH = `L${FLARE_INNER[0][0]} ${FLARE_INNER[0][1]}${curve(FLARE_INNER)}L${archX(676, 1)} 676 A${ARCH_R} ${ARCH_R} 0 0 1 ${FLARE_FOOT[0]} ${FLARE_FOOT[1]}`;

const ROOF: readonly Pt[] = [
  [1322, 310],
  [1367, 307.5],
  [1436, 309.5],
  [1491, 316],
  [1539, 327],
  [1558, 341],
  [1574, 361],
];

const CAB_BODY = [
  "M1283 599 L1279 588 L1278 540 L1279 490 L1281 443 L1285 400 L1289 370 L1294 346 L1302 325 Q1306 311 1322 310",
  curve(ROOF),
  "L1583 396 L1590 432 L1599 480 L1607 500 L1611 521 Q1614 545 1614.5 560 L1616 590 L1616 664 L1525 664 L1525 703 L1459 703",
  curve(FLARE_OUTER),
  "Z",
].join(" ");

/* The door logo and the paint splatter, traced from the photo. */
const DOG_BLACK =
  "M1405.7 485.0 L1402.0 485.0 L1399.0 485.6 L1395.6 486.8 L1391.0 489.6 L1388.1 492.4 L1385.8 496.3 L1385.6 498.0 L1386.0 501.2 L1385.7 502.2 L1382.2 504.9 L1376.2 507.9 L1375.0 508.9 L1374.7 509.9 L1376.1 514.9 L1377.2 516.4 L1377.3 518.4 L1377.9 520.1 L1381.1 522.8 L1383.9 524.0 L1387.3 524.3 L1389.9 523.9 L1393.7 522.2 L1395.0 522.2 L1397.0 523.9 L1398.7 526.2 L1399.9 528.8 L1400.8 533.1 L1400.4 543.8 L1398.9 553.4 L1399.7 553.7 L1404.2 552.2 L1416.0 546.3 L1421.0 542.9 L1425.8 539.0 L1432.3 532.3 L1431.0 528.7 L1421.9 510.3 L1420.9 510.4 L1412.2 517.0 L1408.9 518.6 L1407.8 518.6 L1405.9 517.7 L1403.9 515.4 L1402.2 510.6 L1402.1 506.4 L1404.8 496.0 L1404.8 494.4 L1404.0 491.9 L1404.3 491.2 L1405.3 491.7 L1406.3 493.6 L1406.7 497.0 L1404.3 505.7 L1404.2 509.4 L1405.2 513.3 L1406.1 514.9 L1407.4 515.9 L1409.0 515.9 L1411.1 514.9 L1418.1 509.8 L1422.9 505.1 L1425.0 500.7 L1424.7 497.9 L1423.1 495.7 L1419.1 492.9 L1414.9 489.1 L1411.8 486.9 L1408.6 485.6Z M1408.0 525.7 L1408.6 526.4 L1408.6 531.3 L1407.4 537.0 L1406.6 539.0 L1404.3 542.3 L1403.1 543.7 L1402.6 543.8 L1402.1 543.3 L1402.1 542.2 L1404.1 534.6 L1406.8 526.3 L1407.3 525.7Z M1375.6 509.8 L1376.3 509.0 L1378.1 509.1 L1380.2 509.8 L1380.6 510.9 L1379.6 512.1 L1378.2 512.6 L1375.7 510.6Z M1389.7 496.1 L1390.7 495.0 L1391.3 495.0 L1391.8 496.1 L1391.0 498.3 L1391.4 498.3 L1392.7 497.3 L1393.2 497.3 L1396.2 499.6 L1396.2 500.6 L1395.2 501.0 L1390.9 501.6 L1390.2 499.8 L1388.9 498.6Z";
const DOG_RUST =
  "M1377.3 525.4 L1377.4 527.3 L1379.0 531.9 L1379.7 535.3 L1379.4 551.0 L1380.4 550.7 L1380.6 551.3 L1380.1 551.6 L1380.1 552.0 L1381.0 552.1 L1382.8 551.7 L1383.4 551.0 L1384.7 551.0 L1385.3 550.4 L1386.8 550.4 L1387.7 549.7 L1388.2 549.8 L1389.0 549.0 L1391.2 548.7 L1391.1 547.8 L1391.7 547.2 L1392.9 546.9 L1395.3 543.7 L1395.8 541.8 L1396.4 541.0 L1396.8 531.9 L1396.2 530.0 L1394.1 527.4 L1393.4 527.3 L1393.3 527.7 L1392.6 527.0 L1383.0 526.9 L1380.3 526.3 L1378.8 525.4Z M1384.8 532.7 L1385.4 533.3 L1385.8 535.8 L1385.3 537.9 L1384.1 539.4 L1383.8 540.7 L1383.8 533.4 L1384.2 532.7Z M1385.9 488.9 L1381.0 488.8 L1374.4 490.6 L1372.8 491.3 L1369.4 494.1 L1367.8 497.2 L1367.4 503.4 L1365.2 504.7 L1364.2 505.8 L1362.3 506.7 L1361.7 507.3 L1361.8 508.6 L1361.1 508.8 L1361.0 509.4 L1362.2 511.0 L1361.6 511.3 L1359.3 510.4 L1358.2 512.7 L1358.6 514.6 L1360.4 517.2 L1362.7 521.3 L1364.2 521.8 L1365.2 522.9 L1366.9 523.3 L1371.2 523.4 L1374.1 522.9 L1374.1 520.1 L1372.4 514.7 L1372.0 512.1 L1372.0 508.7 L1372.9 506.9 L1374.1 506.2 L1375.4 504.8 L1379.4 503.2 L1382.7 500.1 L1383.2 494.9 L1386.6 490.2 L1386.6 489.4Z";
const SPLATTER_RUST =
  "M1303.6 486.6 L1299.2 487.6 L1298.0 489.4 L1296.6 489.4 L1293.3 492.0 L1292.3 494.0 L1285.7 495.0 L1283.2 499.6 L1281.7 500.7 L1281.4 527.2 L1285.1 527.0 L1287.3 521.3 L1292.4 520.4 L1293.2 518.6 L1295.9 517.9 L1296.3 512.6 L1294.7 511.2 L1291.1 510.8 L1292.7 508.1 L1303.2 506.9 L1303.0 505.4 L1299.4 501.6 L1303.2 497.0 L1303.0 492.9 L1305.2 489.4Z M1293.0 553.1 L1283.7 553.1 L1281.1 559.3 L1281.1 565.7 L1283.6 564.6 L1288.2 559.6 L1289.8 556.2 L1293.1 554.6Z M1293.7 528.3 L1290.0 529.2 L1290.6 532.9 L1291.9 533.0 L1293.9 531.0Z M1285.7 532.2 L1284.1 536.2 L1287.0 537.0 L1288.0 536.2 L1287.9 533.4 L1287.0 532.2Z M1539.7 606.9 L1536.4 604.6 L1534.8 604.8 L1532.7 606.9 L1532.2 611.3 L1525.9 615.0 L1523.4 619.8 L1523.1 618.4 L1519.0 620.0 L1511.9 621.0 L1510.8 618.7 L1511.8 616.2 L1510.3 615.6 L1510.4 614.7 L1512.2 613.6 L1516.0 613.7 L1517.7 612.4 L1521.8 604.7 L1521.0 602.8 L1513.2 603.8 L1508.4 609.2 L1506.0 609.7 L1503.0 612.3 L1502.6 614.8 L1497.7 616.4 L1497.7 619.1 L1496.2 622.1 L1485.4 629.9 L1486.0 631.6 L1488.9 631.2 L1496.1 627.6 L1498.2 624.1 L1504.3 623.2 L1504.3 626.4 L1501.1 628.9 L1500.1 631.2 L1497.2 631.6 L1496.9 630.0 L1495.9 629.9 L1495.1 631.7 L1487.7 635.7 L1487.4 637.3 L1483.4 638.2 L1477.2 645.0 L1473.1 647.7 L1472.7 651.7 L1468.4 656.6 L1463.0 660.9 L1458.6 660.3 L1454.8 665.6 L1450.6 669.0 L1447.3 673.8 L1459.6 702.0 L1465.8 703.0 L1484.2 702.3 L1486.4 698.2 L1491.0 696.0 L1491.8 692.2 L1494.1 690.6 L1494.6 685.3 L1502.6 677.4 L1506.9 678.2 L1508.7 677.1 L1509.2 674.2 L1506.7 673.4 L1512.6 668.0 L1512.2 664.2 L1516.6 658.8 L1521.7 655.6 L1524.3 655.7 L1522.8 660.8 L1540.6 660.9 L1540.6 619.4Z M1524.0 667.2 L1522.8 667.4 L1519.9 672.0 L1516.9 672.3 L1514.8 674.0 L1510.0 679.9 L1510.4 684.4 L1507.1 689.1 L1504.1 691.3 L1503.8 692.9 L1499.8 693.0 L1493.9 700.6 L1493.4 702.8 L1524.3 702.4 L1525.0 681.6Z M1602.2 523.8 L1599.9 525.3 L1598.7 528.7 L1597.3 528.7 L1594.3 531.3 L1593.7 538.1 L1586.8 555.4 L1583.8 558.7 L1583.7 562.3 L1581.1 567.6 L1579.2 576.6 L1577.3 577.4 L1576.9 581.2 L1574.4 585.2 L1574.0 587.8 L1575.0 588.8 L1579.4 590.0 L1593.8 590.0 L1596.6 585.8 L1601.2 571.4 L1603.0 570.2 L1603.6 568.2 L1605.4 567.9 L1607.9 563.8 L1608.1 558.9 L1611.0 553.9 L1612.0 548.4 L1612.9 548.2 L1610.2 531.7 L1607.6 533.6 L1606.6 536.6 L1604.0 539.4 L1603.0 543.3 L1597.7 551.3 L1595.4 556.8 L1592.1 557.7 L1591.9 559.2 L1589.3 559.1 L1590.7 556.2 L1592.8 556.2 L1592.7 554.2 L1591.6 553.7 L1592.4 553.3 L1594.1 545.9 L1598.0 541.2 L1599.8 536.0 L1599.2 533.2 L1601.0 531.4Z";
const SPLATTER_BLACK =
  "M1295.9 464.7 L1293.1 465.4 L1291.4 467.7 L1286.9 465.9 L1282.8 467.8 L1281.9 469.0 L1281.8 478.2 L1288.4 477.1 L1291.2 473.8 L1290.9 469.9 L1291.8 468.1 L1295.4 466.1Z M1301.7 460.0 L1300.0 459.7 L1299.3 461.6 L1301.6 461.1Z M1482.0 628.6 L1480.0 629.6 L1476.4 628.8 L1472.4 632.2 L1470.7 636.7 L1467.0 638.7 L1464.6 641.9 L1461.3 642.2 L1459.9 646.7 L1458.6 646.4 L1458.6 644.4 L1457.0 644.8 L1452.8 649.3 L1451.9 653.7 L1450.1 655.0 L1446.8 655.4 L1444.8 657.3 L1443.1 660.6 L1445.3 661.6 L1448.6 661.0 L1444.7 666.4 L1446.6 671.9 L1454.6 665.0 L1458.1 659.6 L1459.7 659.1 L1462.1 660.8 L1471.8 652.1 L1472.4 647.9 L1469.6 650.1 L1468.8 648.8 L1470.1 647.4 L1472.1 647.4 L1472.4 645.0 L1483.3 633.8 L1483.7 632.0 L1482.1 630.2Z M1522.3 657.0 L1516.8 659.1 L1513.4 663.7 L1512.9 665.6 L1514.0 667.0 L1513.8 668.8 L1508.7 672.1 L1508.7 673.0 L1511.2 673.1 L1509.4 677.2 L1506.6 678.9 L1504.3 678.1 L1501.7 678.6 L1494.8 686.0 L1495.1 692.0 L1496.3 693.2 L1494.9 693.9 L1494.4 692.6 L1492.1 693.4 L1492.2 695.2 L1494.4 697.0 L1496.8 696.1 L1499.1 692.8 L1502.9 692.3 L1506.6 689.0 L1509.7 684.1 L1509.1 680.3 L1509.9 678.7 L1515.3 672.6 L1519.7 671.4 L1522.3 666.9 L1525.0 665.9 L1525.0 661.3 L1522.8 661.8 L1521.3 660.6Z M1483.7 667.9 L1480.8 668.1 L1473.8 672.8 L1471.3 676.7 L1471.4 678.9 L1466.7 684.4 L1466.1 690.0 L1463.8 694.0 L1468.0 690.8 L1472.8 684.4 L1477.0 682.7 L1481.2 679.4 L1483.1 675.4 L1482.6 671.6Z M1500.2 638.7 L1495.7 639.2 L1492.8 641.2 L1490.3 648.4 L1485.9 652.8 L1485.4 655.1 L1489.7 653.7 L1491.8 650.3 L1500.1 642.6 L1500.9 641.0Z M1459.3 614.6 L1457.0 614.4 L1454.3 617.0 L1453.9 619.9 L1455.4 622.2 L1458.1 622.2 L1460.7 620.2 L1461.2 617.3Z M1494.6 697.4 L1490.8 697.1 L1487.1 698.7 L1485.4 703.0 L1490.4 703.0 L1491.0 701.6 L1493.2 701.0Z M1478.9 613.9 L1476.8 614.1 L1475.3 615.6 L1474.9 618.1 L1476.6 619.6 L1478.6 619.1 L1480.3 617.0 L1480.4 615.7Z M1447.7 629.8 L1445.9 629.6 L1443.8 631.0 L1444.9 634.3 L1448.0 633.1Z M1485.4 624.1 L1482.6 626.0 L1481.9 628.2 L1486.4 627.2Z M1612.7 551.1 L1611.8 551.1 L1611.1 555.0 L1608.8 558.3 L1608.3 563.9 L1604.4 572.4 L1603.4 572.6 L1603.1 570.8 L1602.1 570.8 L1600.6 575.3 L1601.9 575.4 L1602.0 577.2 L1598.6 581.3 L1598.7 584.1 L1595.1 590.0 L1611.3 590.0 L1612.0 587.2 L1612.4 590.0 L1613.3 590.0Z M1575.0 571.2 L1572.2 572.1 L1571.2 578.4 L1569.3 578.8 L1568.1 580.4 L1568.0 581.8 L1570.0 584.8 L1570.9 584.8 L1571.7 580.6 L1574.3 576.2Z M1587.7 570.9 L1586.8 570.9 L1585.8 573.2 L1585.4 583.2 L1586.9 582.9 L1586.8 581.0 L1587.6 580.8 L1588.3 575.1Z M1577.3 534.9 L1576.4 534.9 L1575.6 537.2 L1576.0 541.3 L1577.8 539.7Z M1572.9 557.2 L1571.9 557.3 L1570.2 560.6 L1570.6 563.0 L1572.4 561.2Z M1567.4 568.1 L1566.1 568.8 L1565.9 572.6 L1567.7 571.2Z";

/* RUFF, as drawn letters so that it does not depend on the page's font. */
const F = (x: number) => `M${x} 547.5 h16.4 v6.4 h-9.1 v5.4 h7.8 v6 h-7.8 v10.8 h-7.3 Z`;
const RUFF = [
  "M1421.3 547.5 H1434.5 Q1442.6 547.5 1442.6 556.2 Q1442.6 562.6 1437.2 564.4 L1443 576.5 H1435 L1430 565.3 H1428.6 V576.5 H1421.3 Z",
  "M1428.6 553.6 V559.4 H1433.4 Q1435.6 559.4 1435.6 556.5 Q1435.6 553.6 1433.4 553.6 Z",
  "M1445.2 547.5 H1452.5 V565.5 Q1452.5 570.3 1456.15 570.3 Q1459.8 570.3 1459.8 565.5 V547.5 H1467.1 V565.8 Q1467.1 577 1456.15 577 Q1445.2 577 1445.2 565.8 Z",
  F(1471.3),
  F(1491.1),
].join(" ");

/* The line under it: each word, where it starts and how wide it is set. */
const REMOVAL_CO: readonly (readonly [string, number, number])[] = [
  ["REMOVAL", 1419.2, 65],
  ["CO.", 1486.6, 23.2],
];

export function CabLayer() {
  return (
    <g>
      <defs>
        <clipPath id="pm-cab-trace-body">
          <path d={CAB_BODY} />
        </clipPath>
      </defs>

      {/* the front of the bed, seen behind the cab: sloping brace, rack, tool cabinet and what hangs under it */}
      <path d="M1100 186 L1128 193 L1322 252 H1349 Q1357 252 1357 260 V314 H1296 V652 H1250 V761 H1104 V705 H1100 Z" fill={C.black} />
      <path d="M1126 193 L1322 252 H1349 Q1357 252 1357 260 V280 H1322 L1140 222 Z" fill={C.frame} />
      <path d="M1128 193 L1322 252 H1350" fill="none" stroke={FRAME_LIGHT} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M1119 318 V263 H1270 V318 M1163 263 V318 M1131 216 L1163 263" fill="none" stroke={FRAME_LIGHT} strokeWidth={2.5} strokeLinejoin="round" />
      <rect x={1113} y={320} width={124} height={330} fill={C.black} stroke={FRAME_LIGHT} strokeWidth={2} />
      <rect x={1121} y={328} width={104} height={312} rx={2} fill={C.frame} stroke={FRAME_LIGHT} strokeWidth={2.5} />
      {[
        [1130, 385],
        [1127.5, 545],
      ].map(([x, y]) => (
        <g key={y}>
          <rect x={x} y={y} width={27} height={25} rx={4} fill={SILVER} stroke={INK} strokeWidth={2} />
          <rect x={x + 7} y={y + 9} width={13} height={7} rx={2} fill={SILVER_SHADE} />
        </g>
      ))}
      {/* the chassis rail carries on under the cabinet */}
      <rect x={1100} y={652} width={150} height={53} fill={C.frame} />
      <rect x={1100} y={652} width={150} height={6} fill={FRAME_LIGHT} />
      <rect x={1100} y={699} width={150} height={6} fill={C.black} />
      <rect x={1108} y={729} width={94} height={25} rx={9} fill={FRAME_MID} />
      <rect x={1125} y={710} width={58} height={3} rx={1.5} fill={FRAME_LIGHT} />
      <rect x={1233} y={672} width={17} height={80} rx={2} fill={FRAME_MID} />

      {/* intake hose down the back of the cab */}
      <path d="M1298 318 Q1279 324 1275 352 L1269 420 L1266 500 L1261 600 L1259 646" fill="none" stroke={C.black} strokeWidth={13} strokeLinecap="round" />
      <path d="M1298 318 Q1279 324 1275 352 L1269 420 L1266 500 L1261 600 L1259 646" fill="none" stroke={FRAME_LIGHT} strokeWidth={13} strokeDasharray="2.5 6" />

      {/* dark space in the wheel arch, and the mudflap behind the wheel */}
      <path
        d={`M1262 640 L1284 617 ${FLARE_INNER_PATH} A${ARCH_R} ${ARCH_R} 0 0 0 ${WELL_FOOT[0]} ${WELL_FOOT[1]} Z`}
        fill={C.black}
      />
      <path
        d={`M1250 668 L1262 652 L${WELL_FOOT[0]} ${WELL_FOOT[1]} A${ARCH_R} ${ARCH_R} 0 0 0 ${archX(799, -1)} 799 L1239 803 L1241 752 H1250 Z`}
        fill={C.black}
      />
      <path d="M1267 623 Q1276 613 1284 622 Q1287 632 1279 644 L1270 661 H1262 L1262 652 L1268 635 Z" fill={SILVER} stroke={INK} strokeWidth={2} strokeLinejoin="round" />

      {/* valance under the cab's front corner, with its side marker */}
      <path d={`M${FLARE_FOOT[0]} 703 A${ARCH_R} ${ARCH_R} 0 0 1 ${archX(737, 1)} 737 L1530 737 L1530 700 Z`} fill={C.black} />
      <rect x={1464} y={711} width={62} height={3} fill={FRAME_LIGHT} />
      <rect x={1477} y={720} width={34} height={7.5} rx={1.5} fill={AMBER} />

      {/* far mirror and roof marker lights, behind the body */}
      <path d="M1580 392 L1596 395 Q1602 397 1602 406 V420" fill="none" stroke={C.black} strokeWidth={5} strokeLinecap="round" />
      <rect x={1597} y={415} width={11.5} height={75} rx={5} fill={C.black} />
      <path d="M1452 314 Q1451 300 1465 300 Q1479 300 1478 316 Z" fill={AMBER} stroke={C.black} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M1518 326 Q1520 314 1531 316 Q1541 318 1541 332 Z" fill={AMBER} stroke={C.black} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M1546 336 Q1547 326 1552 328 Q1557 330 1557 342 Z" fill={AMBER} stroke={C.black} strokeWidth={2} strokeLinejoin="round" />

      <path d={CAB_BODY} fill={C.cream} />

      {/* paint splatter, clipped to the body */}
      <g clipPath="url(#pm-cab-trace-body)">
        <path d={SPLATTER_RUST} fill={C.rust} />
        <path d={SPLATTER_BLACK} fill={C.black} />
      </g>

      {/* windscreen and cowl on the front face */}
      <path
        d="M1497 346 Q1494 336 1504 336 L1540 341 L1569 357 L1576 366 L1583 396 L1590 432 L1599 480 L1607 500 L1610 521 L1561 508 L1553 486 L1536 467 Z"
        fill={C.black}
        stroke={C.black}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M1505 345 L1539 348 L1564 362 L1571 370 L1578 398 L1585 434 L1594 480 L1596 487 L1562 469 L1541 461 Z" fill={C.glass} />
      <path d="M1521 385 L1569 386 L1590 474 L1542 454 Z" fill={C.steelShade} />

      {/* side window */}
      <path
        d="M1341 340 L1462 340 Q1476 341 1482 356 L1496 403 L1503 447 L1505 484 Q1505 498 1493 497 L1338 443 Q1327 439 1327 428 L1327 356 Q1327 340 1341 340 Z"
        fill={C.black}
      />
      <path
        d="M1343 346 L1461 346 Q1472 347 1477 359 L1490 404 L1497 447 L1499 483 Q1499 491 1491 490 L1341 437.5 Q1333 435 1333 427 L1333 357 Q1333 346 1343 346 Z"
        fill={C.glass}
      />
      <path d="M1333 357 Q1333 346 1343 346 L1418 346 V392 L1380 387 L1333 393 Z" fill={C.steelDark} opacity={0.3} />

      {/* door seams and handle */}
      <path
        d="M1308 598 L1306 480 L1311 388 Q1314 350 1322 338 Q1330 326 1348 326 L1462 326 Q1482 328 1490 344 L1501 380 L1510 414 L1519 448 Q1523 465 1523 480 L1524 662"
        fill="none"
        stroke={INK}
        strokeWidth={2}
        opacity={0.55}
      />
      <rect x={1314} y={519} width={29} height={57} rx={7} fill={C.black} />
      <rect x={1321.5} y={527} width={8} height={38} rx={4} fill={FRAME_LIGHT} />

      {/* the two dogs and the name on the door */}
      <path d={DOG_RUST} fill={C.rust} fillRule="evenodd" />
      <path d={DOG_BLACK} fill={C.black} fillRule="evenodd" />
      <path d={RUFF} fill={C.black} fillRule="evenodd" />
      {REMOVAL_CO.map(([word, x, length]) => (
        <text
          key={word}
          x={x}
          y={592}
          fontFamily="inherit"
          fontWeight={700}
          fontSize={17.4}
          textLength={length}
          lengthAdjust="spacingAndGlyphs"
          fill={C.black}
        >
          {word}
        </text>
      ))}

      {/* headlight, grille and the far headlight's edge */}
      <rect x={1571} y={589} width={42} height={75} fill={C.frame} />
      <rect x={1576} y={596} width={33} height={14} rx={2} fill={C.black} />
      <rect x={1577} y={626} width={31} height={15} rx={2} fill={C.black} />
      <path d="M1573 615 Q1592 621 1611 612 M1575 646 Q1592 651 1610 644" fill="none" stroke={FRAME_LIGHT} strokeWidth={4} />
      <rect x={1612} y={586} width={4.5} height={70} rx={2} fill={SILVER} stroke={INK} strokeWidth={1.5} />
      <path d="M1542 567 Q1542 557 1548 562 L1567 584 Q1571 589 1571 596 L1571 662 L1542 662 Z" fill={LAMP} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M1551 578 L1566 594 V607 H1551 Z" fill={SILVER} />
      <rect x={1547} y={619} width={19} height={36} rx={3} fill={SILVER} />
      <rect x={1543.5} y={574} width={5} height={19} rx={1.5} fill={AMBER} />
      <path d="M1542 612.5 H1571" stroke={INK} strokeWidth={2} />

      {/* body outline */}
      <path d={CAB_BODY} fill="none" stroke={C.black} strokeWidth={3} strokeLinejoin="round" />

      {/* wheel arch flare */}
      <path
        d={`M1283 600 L1365 601 ${curve([...FLARE_OUTER].reverse())} L${FLARE_FOOT[0]} 703 A${ARCH_R} ${ARCH_R} 0 0 0 ${archX(676, 1)} 676 L1430 668 ${curve([...FLARE_INNER].reverse())} L1283 617 Z`}
        fill={C.frame}
        stroke={C.black}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* mirror, on its two arms */}
      <path d="M1371 331 L1441 330 Q1470 333 1484 358 M1455 336 V354" fill="none" stroke={C.black} strokeWidth={8} strokeLinecap="round" />
      <path d="M1376 329 H1436" stroke={FRAME_LIGHT} strokeWidth={2} strokeLinecap="round" />
      <path d="M1460 452 L1460 487 Q1461 497 1470 500 L1493 507" fill="none" stroke={C.black} strokeWidth={6} strokeLinecap="round" />
      <rect x={1488} y={503} width={25} height={36} rx={6} fill={C.black} />
      <rect x={1418} y={351} width={52} height={107} rx={11} fill={C.black} />
      <rect x={1423.5} y={363} width={4} height={82} rx={2} fill={FRAME_LIGHT} />

      {/* front bumper */}
      <path d="M1525 660 H1616 V678 H1534 V739 H1525 Z" fill={C.black} />
      <path d="M1532 672 L1620 663 L1620 700 Q1620 712 1612 717 L1577 736 L1532 739 Z" fill={C.frame} stroke={C.black} strokeWidth={3} strokeLinejoin="round" />
      <path d="M1533.5 672.5 L1618.5 663.8 V670 L1533.5 679 Z" fill={FRAME_LIGHT} />
      <rect x={1566} y={688} width={13} height={25} rx={2} fill={C.black} />
      <rect x={1585} y={684.5} width={10.5} height={27} rx={2} fill={C.black} />
      <rect x={1606} y={681} width={8.5} height={23.5} rx={2} fill={C.black} />
    </g>
  );
}
