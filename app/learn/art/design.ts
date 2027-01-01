export type Shape = "circle" | "square" | "rectangle";
const teal = "#137d76",
  gold = "#f5ad32",
  rose = "#de4460",
  ink = "#183d45",
  paper = "#fffaf0";
export function drawing(shape: Shape) {
  const lines: {
    d: string;
    transform: string;
    color: string;
    stage: number;
    width: number;
  }[] = [];
  const line = (d: string, color = "", transform = "", width = 2) =>
    lines.push({ d, transform, color, stage, width });
  const disc = (x: number, y: number, r: number) =>
    `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
  const around = (n: number, f: (transform: string) => void, offset = 0) => {
    for (let i = 0; i < n; i++) f(`rotate(${offset + (360 * i) / n})`);
  };
  let stage = 0;
  if (shape === "circle") {
    line(disc(0, 0, 168));
    line(disc(0, 0, 161), "", "", 1);
  } else {
    const w = shape === "square" ? 165 : 220;
    line(`M-${w} -165H${w}V165H-${w}Z`);
    line(`M-${w - 7} -158H${w - 7}V158H-${w - 7}Z`, "", "", 1);
  }
  function bud(t: string) {
    line("M0 0Q-9 -20 0 -42", "", t);
    line("M0 -30Q-26 -45 0 -72Q26 -45 0 -30Z", rose, t);
    line(
      "M0 -30Q-13 -30 -15 -52Q0 -45 0 -30Q4 -45 15 -52Q13 -30 0 -30Z",
      teal,
      t,
    );
  }
  function leaf(t: string) {
    line("M0 0Q-30 -32 0 -69Q30 -32 0 0Z", teal, t);
    line("M0 -4V-54M0 -23L-10 -36M0 -32L10 -45", "", t, 1.3);
  }
  function flower(t: string) {
    for (const angle of [-65, 65, -35, 35, 0])
      line(
        "M0 0C-28 -20 -22 -44 0 -73C22 -44 28 -20 0 0Z",
        rose,
        t + " rotate(" + angle + ")",
      );
    line(
      "M-52 -10Q-22 -13 0 2Q22 -13 52 -10Q24 26 0 9Q-24 26 -52 -10Z",
      teal,
      t,
    );
    line("M-21 0Q0 -26 21 0Q0 14 -21 0Z", gold, t);
  }
  if (shape === "rectangle") {
    stage = 1;
    line("M114 108Q144 45 113 -19M118 109Q55 28 55 -83M116 110Q171 62 174 -71");
    flower("translate(113 -19) scale(1.1)");
    stage = 2;
    bud("translate(57 -50) rotate(-19)");
    bud("translate(174 -44) rotate(12)");
    leaf("translate(122 65) rotate(-57) scale(1.12)");
    leaf("translate(129 84) rotate(46) scale(1.15)");
    stage = 3;
    line(
      "M-178 -4Q-148 16 -103 3Q-57 -10 -78 -54C-110 -109 -27 -126 -23 -77Q-22 -54 -45 -49Q-49 -34 -23 -8C23 40 -27 84 -94 70Q-154 61 -178 -4Z",
      gold,
    );
    line("M-25 -80L13 -67L-29 -62Z", rose);
    line(disc(-44, -81, 5), ink);
    line("M-73 -46Q-57 -32 -42 -46M-72 -39Q-56 -25 -40 -39");
    line("M-139 15Q-69 -18 -47 34Q-92 74 -139 15Z", teal);
    line("M-121 18Q-86 39 -61 28M-109 29Q-84 48 -64 34", "", "", 1.5);
    for (const [x, y, n] of [
      [-193, 85, 6],
      [-150, 110, 4],
      [-60, 136, 5],
    ])
      line(
        "M" + x + " " + y + "q18 -14 36 0q18 14 36 0".repeat(Math.floor(n / 2)),
        "",
        "",
        2,
      );
    line("M52 111Q127 79 199 111Q119 140 52 111Z", teal);
  } else {
    stage = 1;
    const scale = shape === "circle" ? 1 : 0.82;
    around(8, (t) =>
      line(
        "M0 -9Q-31 -44 0 -95Q31 -44 0 -9Z",
        rose,
        t + " scale(" + scale + ")",
      ),
    );
    around(
      8,
      (t) =>
        line(
          "M0 -7Q-19 -32 0 -60Q19 -32 0 -7Z",
          gold,
          t + " scale(" + scale + ")",
        ),
      22.5,
    );
    line(disc(0, 0, 18), teal);
    line(disc(0, 0, 10), gold);
    stage = 2;
    if (shape === "circle") {
      around(8, (t) => bud(t + " translate(0 -78)"));
      around(8, (t) => leaf(t + " translate(0 -77)"), 22.5);
    } else {
      around(4, (t) => bud(t + " rotate(45) translate(0 -84) scale(1.38)"));
      around(4, (t) =>
        leaf(t + " rotate(45) translate(0 -103) rotate(-30) scale(1.14)"),
      );
      around(4, (t) =>
        leaf(t + " rotate(45) translate(0 -103) rotate(30) scale(1.14)"),
      );
    }
    stage = 3;
    if (shape === "circle") {
      around(16, (t) => line(disc(0, -146, 5), gold, t), 11.25);
      around(8, (t) =>
        line(
          "M0 -65Q-23 -89 0 -116Q23 -89 0 -65Z",
          paper,
          t + " scale(.7)",
          1.2,
        ),
      );
    } else {
      around(4, (t) => {
        t += " translate(0 -5) scale(.68 1)";
        line(
          "M-44 -112Q-70 -122 -78 -144Q-43 -139 -36 -119Q17 -168 76 -112Q20 -57 -36 -105Q-47 -83 -78 -83Q-70 -104 -44 -112Z",
          gold,
          t,
        );
        line("M35 -136Q13 -112 35 -88", "", t);
        line(disc(48, -116, 5), ink, t);
        line("M-27 -112Q0 -142 17 -112Q0 -82 -27 -112Z", rose, t);
        line("M-18 -112H8", "", t);
      });
    }
  }
  return lines;
}
