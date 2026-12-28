// 觀眾自己帶來的東西。每張圖以 512×512 為單位，七欄七列共用一張紋理。
export function propAtlas() {
  const sheet = document.createElement('canvas');
  sheet.width = sheet.height = 2048;
  const ctx = sheet.getContext('2d');
  ctx.scale(4 / 7, 4 / 7);
  ctx.lineCap = ctx.lineJoin = 'round';
  const ink = '#391528',
    white = '#fff6df',
    red = '#ab122e',
    pink = '#f67b8c',
    sea = '#21665c',
    honey = '#ffd271',
    bronze = '#8c4228',
    light = '#fffbd6',
    night = '#211526';
  const { cos, sin, PI } = Math;
  function place(x, y, w, h, r, fn) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r);
    ctx.scale(w, h);
    fn();
    ctx.restore();
  }
  function cell(i, fn) {
    place((i % 7) * 512, Math.floor(i / 7) * 512, 1, 1, 0, () => {
      ctx.beginPath();
      ctx.rect(8, 8, 496, 496);
      ctx.clip();
      fn();
    });
  }
  function gradient(g, stops) {
    stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
    return g;
  }
  const v = (y, h, ...c) => gradient(ctx.createLinearGradient(0, y, 0, h), c);
  const u = (x, w, ...c) => gradient(ctx.createLinearGradient(x, 0, w, 0), c);
  const rad = (x, y, r, ...c) => gradient(ctx.createRadialGradient(x, y, 0, x, y, r), c);
  const gold = (a, b) => v(a, b, '#fffad0', '#e79729', '#ffdf78', '#ad4613');
  const silk = (a, b) => v(a, b, '#fff6f4', '#bea1a3', '#fff6dc', '#fab180');
  const ruby = (a, b) => v(a, b, '#ff9e80', '#ec1438', '#a10831', '#570d28');
  function paint(p, f, s, l) {
    if (f) {
      ctx.fillStyle = f;
      ctx.fill(p);
    }
    if (s) {
      ctx.strokeStyle = s;
      ctx.lineWidth = l || 4;
      ctx.stroke(p);
    }
  }
  const path = (d, ...c) => paint(new Path2D(d), ...c);
  const line = (d, s, l) => path(d, null, s, l);
  function oval(x, y, w, h, ...c) {
    const p = new Path2D();
    p.ellipse(x, y, w, h, 0, 0, 2 * PI);
    paint(p, ...c);
  }
  function box(x, y, w, h, r, ...c) {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    paint(p, ...c);
  }
  function pearl(x, y, r) {
    oval(x, y, r, r, rad(x - r * 0.24, y - r * 0.42, r * 1.4, 'white', '#fffad0', '#b97450'), bronze, r * 0.09);
  }
  function shine(x, y, r) {
    place(x, y, r, r, 0, () =>
      path('M0 -1Q.08 -.05 .71 0Q.08 .05 0 1Q-.08 .05 -.71 0Q-.08 -.05 0 -1', 'white'),
    );
  }
  function halves(fn) {
    for (const side of [-1, 1]) place(256, 0, side, 1, 0, fn);
  }
  function heart(x, y, size, angle = 0, rose = false) {
    place(x, y, size / 100, size / 100, angle, () => {
      const color = rose
        ? ['#ffdad5', '#ff7b98', '#f03f6a', '#a21850']
        : ['#ffb299', '#fa3143', '#d51339', '#77042c'];
      path(
        'M0 44C-14 35 -54 10 -49 -18Q-41 -59 0 -32Q41 -59 49 -18C54 10 14 35 0 44Z',
        rad(-19, -30, 80, ...color),
        ink,
        3.4,
      );
      line('M-40 -17Q-35 -34 -21 -32', '#fff9df', 5);
      line('M3 36Q31 15 38 3', '#ff98a1', 2);
      oval(26, -32, 6, 3, '#ffffffc7');
    });
  }
  function rose(x, y, r, k = 0) {
    place(x, y, r / 32, r / 32, x * 0.31 + y, () => {
      const [a, b, c, d] = [
        ['#fff3cf', '#ffb09a', '#eb475d', '#921634'],
        ['#fffef7', '#fff6d7', '#f6c491', '#b66248'],
        ['#ffac87', '#ff5265', '#bf1337', '#650c2c'],
      ][k];
      oval(0, 0, 30, 30, d);
      for (let j = 0; j < 6; j++)
        place(0, 0, 1, 1, (j * PI) / 3, () => {
          oval(0, -19, 16, 13, v(-32, -7, b, c, d), d, 1);
          line('M-11 -27Q-2 -35 10 -28', a, 2);
        });
      for (let j = 0; j < 4; j++)
        place(0, 0, 1, 1, (j * PI) / 2 + 0.5, () => oval(-3, -10, 14, 10, v(-20, -2, a, b, c, d), c, 1.3));
      oval(0, 0, 10, 9, v(-10, 6, b, d));
      line('M-8 0C-2 -10 11 -4 7 3Q4 10 0 3', b, 3);
    });
  }
  function leaf(x, y, r, angle) {
    place(x, y, r, r, angle, () => {
      path('M0 0Q-.5 -.7 0 -1Q.56 -.6 0 0', u(-0.2, 0.2, '#8cc680', sea, '#103930'), '#1b3632', 0.045);
      line('M0 -.05L0 -.84', '#e4c779', 0.037);
    });
  }
  function bow(x, y, w, r = 0) {
    place(x, y, w / 200, w / 200, r, () => {
      for (const d of [-1, 1])
        place(0, 0, d, 1, 0, () => {
          path(
            'M3 -15Q70 -72 89 -49Q106 -7 91 43Q83 65 6 16Z',
            rad(61, -32, 89, '#ff9c81', '#ef263d', '#920629', '#4d061d'),
            ink,
            5,
          );
          path('M4 0Q42 -26 74 -24Q31 -12 14 10L53 20Q33 20 5 12', '#850a28');
          line('M38 -32Q74 -57 85 -41', '#ffc4a1', 4);
        });
      box(-20, -25, 40, 50, 12, rad(-7, -15, 45, '#ffc593', '#ef3144', '#981131'), ink, 4);
    });
  }
  function bell(x, y, r) {
    place(x, y, 0.8, 0.8, r, () => {
      oval(0, 29, 10, 11, honey, bronze, 3);
      path(
        'M-35 25Q-21 18 -20 -8Q-19 -31 0 -30Q19 -31 20 -8Q21 18 35 25Z',
        u(-34, 34, bronze, honey, light, '#e98c28', bronze),
        bronze,
        4,
      );
      box(-36, 22, 72, 8, 4, gold(22, 31), bronze, 2);
      line('M-10 -15L-14 8', light, 3);
    });
  }

  // 0 花門與金鈴
  cell(0, () => {
    const frame = 'M47 465V236C47 2 465 2 465 236V465';
    line(frame, ink, 31);
    line(frame, gold(62, 488), 24);
    line(frame, light, 4);
    halves(() => {
      box(169, 455, 79, 41, 10, gold(455, 498), ink, 4);
      box(178, 440, 62, 21, 5, gold(438, 464), ink, 3);
      line('M0 83Q66 163 176 123', '#f7bc68', 4);
      for (let j = 0; j < 5; j++) {
        let k = 0.14 + j * 0.174,
          x = 132 * k + 44 * k * k,
          y = 83 + 160 * k - 120 * k * k;
        place(x, y, 1, 1, Math.atan2(160 - 240 * k, 132 + 88 * k), () => {
          path('M-12 0L12 0L0 26Z', j % 2 ? gold(0, 26) : ruby(0, 26), bronze, 1.8);
        });
      }
      path(
        'M130 86Q230 85 220 175Q199 283 222 326Q239 373 235 437L161 441Q161 376 181 321Q180 278 171 226Q162 139 130 86Z',
        u(158, 241, '#e6a47dcc', '#fffceaf2', '#f8d0bac9', '#fffae4f9', '#c37c64e8'),
        bronze,
        3,
      );
      path(
        'M70 75Q124 194 185 315L218 328Q171 197 198 151Q158 87 70 75Z',
        v(99, 320, '#f7b389', '#fffcdfdb', '#edd3c7db', '#fff6db', '#ae5b51'),
        bronze,
        3,
      );
      line(
        'M104 95Q160 188 193 304M159 121Q169 222 206 315M190 328Q164 416 175 438M203 338Q224 399 208 438',
        white,
        5,
      );
      path('M149 81Q132 138 199 183L211 149Q156 102 149 81Z', '#fff5dbb0');
      line('M162 444Q171 459 186 444Q200 458 214 443Q228 454 236 434', honey, 4);
      line('M182 308L218 327', red, 18);
      path('M201 317L163 373L179 371L184 385L208 326L218 388L225 375L233 382L217 323Z', ruby(315, 385), ink, 2);
      bow(203, 319, 78, -0.16);
      for (let j = 0; j < 15; j++) {
        const a = 0.09 + j * 0.117;
        const x = 213 * sin(a),
          y = 45 + 175 * (1 - cos(a));
        leaf(x, y, 32, j % 2 ? 0.27 : 2);
      }
      for (let j = 0; j < 10; j++) {
        const a = 0.16 + j * 0.15;
        rose(214 * sin(a), 49 + 163 * (1 - cos(a)), j % 3 ? 18 : 24, (j + 1) % 3);
      }
      bell(25, 105, 0.38);
    });
    heart(256, 51, 84);
    shine(269, 35, 15);
  });

  // 1 紅毯
  cell(1, () => {
    path(
      'M164 23L348 23L499 486Q457 503 418 481Q383 503 341 481Q298 503 256 481Q212 503 170 481Q130 503 94 481Q56 503 13 486Z',
      v(22, 492, '#660b24', '#cb1431', '#ff4042', '#a6082f'),
      ink,
      5,
    );
    path('M183 26L329 26L460 469H52Z', v(20, 475, '#a60725', '#ed1837', '#ac0826'));
    halves(() => {
      line('M86 25L230 475', gold(20, 480), 12);
      line('M76 26L209 466', '#f6ac53', 4);
      for (let j = 0; j < 10; j++) {
        const p = (j / 9) ** 1.5;
        pearl(79 + 141 * p, 39 + 421 * p, 2 + 3 * p);
      }
    });
    for (let i = 0; i < 4; i++) {
      const w = 46 + i * 15,
        y = 76 + i * 109;
      path(`M256 ${y - w * 0.6}l${w} ${w * 0.6}l-${w} ${w * 0.6}l-${w} -${w * 0.6}Z`, null, '#f47d5d', 3);
      heart(256, y, w * 0.69, 0.03, true);
    }
    for (let i = 0; i < 25; i++) {
      const h = (i * 0.618) % 1;
      place(256 + sin(i * 52) * (57 + 121 * h), 55 + h * 396, 1, 1, i * 0.83, () =>
        oval(0, 0, 6 + 4 * h, 3 + 2 * h, i % 2 ? '#ffb3b5' : white),
      );
    }
  });

  // 2 花冠頭紗
  cell(2, () => {
    halves(() => {
      path(
        'M33 53Q158 13 187 175Q203 332 234 426Q246 471 222 469Q200 507 163 481Q134 496 124 448Q99 440 118 386Q144 233 51 147Z',
        u(74, 230, '#f8bfa7b0', '#fffff772', '#ffd6ff69', '#fff9dcde'),
        '#ebae81',
        4,
      );
      line('M74 96Q143 153 149 294Q146 404 146 451M106 82Q162 120 174 253Q191 380 193 457', '#fffde8c4', 8);
      for (let j = 0; j < 11; j++) pearl(180 + 53 * (j / 10) ** 2, 162 + j * 26, 5);
      for (let j = 0; j < 5; j++) leaf(46 + j * 19, 88 + j * 4, 61, j * 0.69 - 0.48);
    });
    line('M103 122Q250 33 408 122', gold(46, 130), 64);
    for (let j = -3; j <= 3; j++) rose(256 + 48 * j, 75 + 5.8 * j * j, 39 - 3 * Math.abs(j), j % 2 ? 1 : 0);
    for (let j = -5; j <= 5; j++) pearl(256 + j * 29, 123 + j * j * 1.64, 8);
    rose(256, 78, 48, 0);
    shine(264, 52, 17);
  });

  // 3 捧花
  cell(3, () => {
    path('M201 456L184 164L356 218L297 476Q243 503 201 456Z', u(197, 323, sea, '#98be63', sea), ink, 7);
    path('M42 168Q204 153 440 156L318 375H192Z', silk(185, 372), bronze, 6);
    for (let j = 0; j < 18; j++) {
      const a = (j * PI) / 9;
      leaf(255 + 111 * cos(a), 203 + 92 * sin(a), 108, a + PI / 2);
    }
    for (const s of [1, 0.55])
      for (let j = 0; j < 9; j++) {
        const a = (j * PI * 2) / 9 + s;
        rose(256 + 142 * s * cos(a), 185 + 113 * s * sin(a), 38 + s * 10, j % 3);
      }
    rose(247, 179, 63, 2);
    path('M233 333L132 459L194 441L199 482L265 362L343 478L346 431L395 450L272 328Z', ruby(330, 470), ink, 5);
    bow(251, 342, 196, 0.08);
  });
  function camera() {
    box(166, 54, 90, 87, 12, gold(54, 141), ink, 10);
    box(184, 69, 57, 36, 3, night, ink, 7);
    box(48, 67, 74, 56, 8, gold(67, 114), ink, 10);
    box(34, 109, 364, 225, 30, ruby(96, 335), ink, 10);
    box(24, 93, 383, 223, 25, silk(88, 329), ink, 10);
    box(28, 140, 376, 148, 16, v(140, 294, '#553647', night, '#372734'), ink, 5);
    box(54, 164, 47, 34, 6, gold(160, 200), ink, 3);
    oval(361, 181, 18, 18, ruby(162, 205), ink, 5);
    for (const [r, c] of [
      [121, gold(79, 343)],
      [106, ink],
      [93, silk(112, 297)],
      [79, rad(248, 257, 94, '#4da0ae', '#252343', '#03031b')],
    ]) {
      oval(217, 216, r, r, c, ink, 7);
    }
    oval(189, 185, 25, 20, '#f5ffffcd');
    oval(245, 238, 11, 11, '#9af5ff');
    box(338, 4, 44, 106, 12, ink);
    oval(361, 46, 81, 81, gold(-30, 120), ink, 8);
    oval(361, 46, 64, 64, rad(361, 45, 65, 'white', '#bcd4ed', '#53536b', white), ink, 4);
    oval(361, 46, 39, 39, rad(353, 34, 50, 'white', '#fffe93', '#ffae39'), white, 4);
    shine(360, 42, 58);
  }
  cell(4, () => {
    line('M257 225V416M256 258L133 484M256 258L379 484', ink, 28);
    line('M257 225V416M256 258L133 484M256 258L379 484', gold(280, 483), 12);
    place(64, 48, 0.885, 0.781, 0, camera);
  });
  cell(5, () => {
    oval(256, 437, 233, 57, gold(380, 500), ink, 8);
    for (let j = 0; j < 3; j++) {
      const w = 206 - 52 * j,
        y = 334 - 103 * j;
      box(256 - w, y, w * 2, 121, 33, silk(y, y + 126), bronze, 6);
      oval(256, y, w, 28, light, bronze, 4);
      box(256 - w, y + 73, w * 2, 27, 10, ruby(y + 70, y + 104));
      for (let i = -2; i < 2; i++) {
        const x = 256 + (i * w) / 2;
        line(`M${x} ${y + 15}q${w / 4} 72 ${w / 2} 0`, bronze, 13);
        line(`M${x} ${y + 14}q${w / 4} 72 ${w / 2} 0`, white, 10);
      }
      for (let i = -2; i <= 2; i++) rose(256 + (i * w) / 2, y + 17, 18, i % 2 ? 0 : 2);
      bow(256, y + 86, 97);
    }
    heart(215, 66, 103, -0.34);
    heart(298, 72, 99, 0.29, true);
  });
  cell(6, () => {
    box(50, 33, 412, 349, 90, ruby(23, 391), ink, 10);
    box(85, 59, 342, 278, 64, rad(251, 134, 193, white, '#ffe4bb', '#c57952'), bronze, 7);
    box(46, 294, 420, 178, 70, ruby(291, 472), ink, 12);
    box(46, 261, 420, 137, 55, gold(252, 393), ink, 7);
    box(61, 272, 390, 108, 52, v(266, 380, '#610721', '#9a0e34', '#54001e'));
    oval(256, 343, 128, 14, ink);
    oval(256, 251, 92, 95, null, bronze, 43);
    oval(256, 251, 92, 95, null, gold(160, 352), 32);
    path('M151 106L185 61H325L362 106L256 207Z', v(59, 185, '#fff', '#79f5ff', '#4d8ad6', '#254386'), ink, 9);
    path('M152 105L220 110L256 204L295 110H360L256 204Z', '#4086cb');
    path('M151 106L185 61L215 107L256 61L294 107L324 61L362 106Z', '#fff');
    line('M155 107H357M216 109L256 201L295 109', white, 6);
    shine(331, 70, 60);
    heart(256, 421, 87);
  });
  cell(7, () => {
    path('M19 201L205 63Q256 32 307 63L493 201V455H19Z', ruby(45, 455), ink, 10);
    box(65, 119, 381, 252, 17, silk(107, 370), bronze, 6);
    box(83, 138, 344, 205, 8, white, '#df9d4a', 4);
    for (let j = 0; j < 3; j++) box(128, 175 + j * 26, 256 - 17 * j, 11, 4, '#c47b53');
    path('M19 201L256 366L493 201V455H19Z', gold(192, 469), ink, 8);
    path('M19 455L205 311Q256 270 307 311L493 455Z', v(292, 458, white, honey), bronze, 6);
    heart(256, 308, 157);
  });
  cell(8, () => {
    const d = 'M116 105Q101 331 354 399';
    line(d, ink, 123);
    line(d, ruby(40, 465), 103);
    line('M81 105Q76 292 252 397', '#ff8476', 17);
    for (const [x, y, r] of [
      [152, 112, -0.18],
      [360, 384, -1.22],
    ]) {
      place(x, y, 1, 1, r, () => {
        box(-87, -78, 160, 155, 61, ruby(-81, 81), ink, 9);
        box(18, -94, 69, 185, 22, ruby(-88, 93), ink, 9);
        line('M-65 -24Q-64 -56 -13 -55M37 -73V-19', '#ffbda3', 11);
      });
    }
  });

  // 9 辦桌
  cell(9, () => {
    box(22, 217, 468, 171, 50, ruby(221, 388), ink, 6);
    oval(256, 371, 234, 59, ruby(339, 437), ink, 5);
    for (let i = 0; i < 10; i++) box(28 + 46 * i, 246, 40, 128, 11, i % 2 ? '#fc958b' : '#bd1c33');
    oval(256, 254, 238, 117, '#fff5dc', ink, 8);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(256, 254, 235, 114, 0, 0, PI * 2);
    ctx.clip();
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 6; j++) if ((i + j) % 2) box(16 + i * 40, 133 + j * 40, 40, 40, 0, '#ea6375');
    ctx.restore();
    for (const [x, y, w] of [
      [138, 217, 84],
      [274, 294, 121],
      [396, 216, 69],
    ]) {
      oval(x, y, w, 41, white, ink, 6);
      oval(x, y, w - 15, 30, sea, bronze, 3);
    }
    for (let j = 0; j < 3; j++) line(`M${224 + j * 33} 138q27 -23 0 -54`, white, 10);
    box(164, 141, 183, 88, 36, v(135, 239, '#ff9460', red, ink), ink, 7);
    oval(256, 148, 96, 27, gold(115, 180), ink, 6);
    oval(260, 145, 76, 15, red);
    for (let j = 0; j < 4; j++) oval(211 + j * 33, 145, 14, 10, j % 2 ? white : sea);
    oval(140, 191, 57, 44, gold(150, 240), ink, 6);
    line('M117 206L72 159M167 208L197 176', ink, 19);
    line('M117 206L72 159M167 208L197 176', white, 12);
    oval(111, 204, 27, 24, v(180, 237, honey, '#a53711'), bronze, 4);
    oval(169, 207, 26, 22, v(179, 235, honey, '#bb4d19'), bronze, 4);
    for (const [x, y] of [
      [370, 201],
      [426, 204],
      [398, 168],
    ]) {
      oval(x, y, 29, 25, silk(y - 24, y + 22), bronze, 4);
      line(`M${x - 9} ${y - 14}q12 12 16 0`, bronze, 3);
    }
    path('M345 288L376 262L368 288L376 318Z', sea, ink, 4);
    oval(265, 286, 86, 32, v(250, 321, sea, '#b1ceba', white), ink, 4);
    oval(212, 280, 8, 8, ink);
    for (let j = 0; j < 3; j++) line(`M${257 + j * 26} 268l14 25`, red, 6);
  });
  cell(10, () => {
    line('M26 193H486', ink, 38);
    line('M29 185H483', honey, 14);
    halves(() => {
      path(
        'M19 189Q199 146 227 195Q237 336 131 344Q36 352 19 189Z',
        v(179, 341, '#44335d', '#140e20', '#041935'),
        ink,
        25,
      );
      path('M19 189Q199 146 227 195Q237 336 131 344Q36 352 19 189Z', null, gold(188, 345), 12);
      line('M74 260L138 191M108 276L181 198', '#8a92b4', 14);
    });
  });
  cell(11, () => bow(256, 256, 462));
  cell(12, () => place(-2, 93, 1.07, 1.05, 0, camera));
  cell(13, () => {
    line('M256 333Q364 410 234 475', bronze, 10);
    line('M256 333Q364 410 234 475', white, 5);
    heart(256, 204, 420, 0, true);
    for (let j = -6; j <= 6; j++) pearl(256 + j * 28, 224 + 68 * cos(j * 0.24), 10);
    bow(256, 384, 135);
  });
  cell(14, () => {
    oval(256, 256, 244, 244, rad(256, 256, 244, 'white', '#fff8b3bd', '#ffe28c55', '#ffcc7c00'));
    for (let j = 0; j < 12; j++)
      place(256, 256, 1, j % 2 ? 0.68 : 1, (j * PI) / 6, () => {
        path('M-30 0L0 -240L30 0Z', v(-238, -47, '#fff8dd00', light));
      });
    oval(256, 256, 80, 80, 'white');
    shine(256, 256, 231);
  });
  cell(15, () => heart(256, 256, 454));
  // 觀眾趁中場休息帶來的道具。座椅的紅絨布、滾邊和金腳沿用劇院配色。
  const teal = (a, b) => v(a, b, '#bafdfa', '#38c5c8', '#12838b', '#14365d');
  cell(16, () => {
    halves(() => {
      box(121, 325, 52, 151, 12, gold(321, 483), ink, 13);
      box(101, 450, 90, 32, 14, gold(450, 491), ink, 9);
    });
    box(57, 36, 398, 351, 73, gold(20, 366), ink, 15);
    box(73, 50, 366, 319, 58, ruby(15, 340), ink, 8);
    line('M95 253L96 115Q97 74 137 74H388', pink, 9);
    for (let x = 153; x < 382; x += 102)
      for (let y = 140; y < 321; y += 86) {
        line('M' + (x - 24) + ' ' + (y - 22) + 'l48 44m0 -44l-48 44', '#8a0729', 9);
        pearl(x, y, 10);
      }
    box(47, 315, 418, 109, 44, ruby(301, 418), ink, 12);
    line('M83 397H427', honey, 9);
    halves(() => box(165, 261, 66, 91, 23, gold(233, 327), ink, 10));
  });
  cell(17, () => {
    path(
      'M162 71Q256 13 350 71L393 114L478 387L391 418L351 267L377 449Q268 483 126 449L148 250L114 420L32 381L112 114Z',
      teal(26, 468),
      ink,
      16,
    );
    path('M159 80L189 37L258 201L327 37L360 94L309 234L260 289Z', v(50, 294, light, honey), ink, 11);
    line('M260 286V449', ink, 11);
    for (let y = 301; y < 429; y += 52) pearl(290, y, 13);
    line('M169 354L216 372M345 353L314 372', white, 13);
  });
  // 兩色螢光棒、瞪眼、偷瞄與臉紅。
  for (const i of [18, 19])
    cell(i, () => {
      const color = i === 18 ? '#28ffee' : '#ff428e';
      box(173, 12, 166, 389, 81, rad(256, 186, 196, color + 'bb', color + '22'));
      box(201, 38, 110, 324, 56, color, night, 12);
      box(224, 55, 61, 279, 29, white);
      box(194, 328, 124, 148, 36, v(324, 478, honey, ink), ink, 15);
      box(183, 321, 146, 37, 16, gold(316, 365), ink, 6);
      heart(256, 392, 62);
    });
  for (const i of [20, 21])
    cell(i, () => {
      for (const d of [-1, 1])
        place(256, 0, d, 1, 0, () => {
          oval(101, 259, 99, 106, white, ink, 15);
          oval(i === 20 ? 69 : 101 + 42 * d, 267, 45, 67, night);
          oval(i === 20 ? 61 : 101 + 33 * d, 234, 15, 16, 'white');
          if (i === 20) line('M0 195L190 126', ink, 36);
          else line('M36 155Q92 99 147 139', ink, 22);
        });
      if (i === 20) path('M204 47L249 23L308 213H240L222 88Z', ruby(28, 188), ink, 8);
    });
  cell(22, () => {
    halves(() => {
      oval(139, 257, 103, 89, rad(134, 250, 94, '#ff1255', '#ff3466cc', '#ff568700'));
      for (let i = 101; i <= 164; i += 31) line('M' + i + ' 219l-18 62', '#fff4c1', 11);
    });
  });
  cell(23, () => {
    line('M167 210V67H345V210', ink, 34);
    line('M164 200V65H340V200', white, 16);
    box(146, 42, 220, 50, 19, v(42, 84, honey, bronze), ink, 14);
    halves(() => oval(150, 431, 33, 50, night, ink, 12));
    box(56, 150, 402, 298, 64, teal(148, 446), ink, 17);
    halves(() => {
      box(100, 151, 49, 297, 8, gold(151, 447), bronze, 9);
      box(101, 222, 53, 68, 14, bronze, gold(222, 290), 11);
    });
    place(259, 279, 1, 1, -0.21, () => {
      box(-72, -67, 144, 133, 20, white, ink, 6);
      heart(0, 6, 116);
    });
    line('M204 408H305', white, 12);
  });
  cell(24, () => {
    oval(256, 341, 230, 79, gold(255, 429), ink, 14);
    path(
      'M116 308Q108 87 262 111Q396 101 408 310Q267 395 116 308Z',
      v(101, 337, light, '#ffbc51', bronze),
      ink,
      12,
    );
    for (let x = 174; x < 383; x += 47) line('M' + x + ' 155l-22 115', '#ffe290', 7);
    path('M113 245Q246 300 398 245L408 302Q283 371 112 306Z', ruby(223, 355), ink, 6);
    leaf(376, 300, 143, 1.12);
    rose(368, 280, 69);
  });
  cell(25, () => {
    path('M159 463Q237 246 192 156L230 129Q318 303 217 475Z', u(148, 273, bronze, honey, bronze), ink, 12);
    for (let y = 250; y < 454; y += 55) line('M' + (277 - y * 0.16) + ' ' + y + 'l45 14', bronze, 11);
    for (let j = 0; j < 6; j++)
      place(220, 152, j < 3 ? -0.97 : 1, 1, -0.86 + (j % 3) * 0.61, () => {
        path(
          'M0 0Q119 -119 258 33L175 9L180 39L117 11L121 34Q49 -12 0 0Z',
          v(-46, 39, '#baff95', '#4fba56', sea),
          ink,
          8,
        );
      });
    for (const x of [193, 245]) oval(x, 169, 30, 36, rad(x, 161, 48, honey, bronze, ink), ink, 8);
    oval(186, 462, 160, 26, gold(423, 492), ink, 8);
  });
  // 嬰兒車分前後兩層。小羊坐在遮陽篷下，車輪隨推車移動轉動。
  cell(26, () => {
    path('M42 292L409 281Q382 409 223 406Q66 394 42 292Z', teal(273, 421), ink, 13);
    line('M60 292H408', ink, 38);
    line('M60 291H408', white, 21);
    line('M126 438L296 383M324 438L173 383', ink, 15);
    bow(217, 352, 137, 0.12);
    for (const x of [92, 336]) pearl(x, 336, 15);
  });
  cell(27, () => {
    line('M347 323L432 184H476', ink, 31);
    line('M347 323L432 184H476', honey, 15);
    path('M49 316Q16 82 221 64Q335 46 340 162Q162 188 146 316Z', ruby(45, 262), ink, 14);
    line('M54 278L184 78M79 298L240 74M116 298L299 94', honey, 14);
    path('M173 266Q178 113 291 74Q405 76 395 288Z', v(85, 260, bronze, ink, night), ink, 12);
    line('M135 283Q162 8 339 88Q396 115 394 228', white, 16);
    heart(128, 94, 156, -0.23, true);
  });
  cell(28, () => {
    path('M111 56H401L381 204Q368 301 258 298Q150 299 133 204Z', silk(52, 303), ink, 16);
    path('M140 133H373L360 205Q336 274 256 274Q184 271 154 203Z', ruby(112, 279));
    line('M257 307V425', ink, 38);
    line('M256 281V425', white, 20);
    oval(256, 440, 114, 26, gold(401, 469), ink, 16);
    oval(256, 57, 144, 23, gold(37, 81), ink, 9);
    line('M158 110L177 198', white, 16);
  });
  cell(29, () => {
    box(145, 136, 222, 322, 49, v(121, 453, '#bceffe', '#fffac9', '#fab763'), ink, 14);
    for (let y = 219; y < 424; y += 52) line('M154 ' + y + 'h49', sea, 10);
    path('M167 130Q173 99 218 81Q206 24 256 23Q306 24 291 81Q341 99 345 130Z', gold(36, 111), ink, 13);
    box(133, 107, 244, 74, 24, teal(104, 191), ink, 13);
    heart(276, 294, 111);
  });
  cell(30, () => {
    for (let i = 0; i < 33; i++) {
      const a = i * 2.399,
        r = 45 + 173 * Math.sqrt(i / 33);
      place(256 + cos(a) * r, 256 + sin(a) * r, 1, 1, a * 3, () =>
        box(-19, -8, 38, 17, 4, [honey, '#fb3477', '#5afff9', '#fffddd'][i % 4], ink, 2),
      );
    }
  });
  cell(31, () => {
    oval(256, 235, 177, 97, teal(142, 348), ink, 21);
    oval(256, 331, 88, 89, null, ink, 43);
    oval(256, 331, 88, 89, null, honey, 26);
    oval(256, 237, 94, 83, ruby(138, 319), ink, 12);
    heart(256, 221, 103, 0, true);
  });
  cell(32, () => {
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 5; i++) {
        const x = 89 + i * 81 + 23 * cos(j * 12 + i),
          y = 70 + j * 58 + sin(i * 2 + j) * 15;
        oval(x, y, 44, 49, rad(x, y, 59, white, '#ffdb6b', '#da682b'), bronze, 8);
      }
    path('M42 182H470L408 467H103Z', ruby(162, 472), ink, 17);
    for (let j = -2; j <= 2; j++) line('M' + (256 + j * 74) + ' 209L' + (256 + j * 54) + ' 454', white, 33);
    box(31, 169, 450, 45, 19, gold(122, 215), ink, 9);
    oval(256, 326, 99, 90, gold(232, 417), ink, 7);
    heart(256, 326, 126);
  });
  cell(33, () => {
    for (const s of [-1, 1])
      place(256, 256, s, 1, 0, () => {
        line('M93 112L196 -63M16 96L41 -179', ink, 43);
        line('M93 112L196 -63M16 96L41 -179', gold(-192, 75), 24);
      });
  });
  cell(34, () => {
    oval(256, 256, 221, 221, ink, night, 14);
    oval(256, 256, 176, 176, teal(76, 445), white, 28);
    for (let j = 0; j < 6; j++) place(256, 256, 1, 1, (j * PI) / 3, () => line('M0 -167V0', light, 25));
    pearl(256, 256, 63);
  });
  cell(35, () => oval(256, 256, 247, 247, rad(256, 256, 249, '#240a2bde', '#200620aa', '#320e1d00')));
  // 青帽羊和舅舅從最後一排開始做生意。道具跟其他觀眾共用原圖集。
  function label(t, y, font, width, fill, rim, lw = 9) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + font + 'px Huninn, sans-serif';
    if (rim) {
      ctx.strokeStyle = rim;
      ctx.lineWidth = lw;
      ctx.strokeText(t, 256, y, width);
    }
    ctx.fillStyle = fill;
    ctx.fillText(t, 256, y, width);
    ctx.restore();
  }
  cell(36, () => {
    path('M53 308Q45 102 265 94Q454 111 441 303Z', teal(65, 342), ink, 18);
    line('M107 212Q166 112 269 126M236 111Q158 195 187 271', '#f5fbef', 10);
    path('M61 274Q304 230 453 296Q500 338 450 366Q377 401 264 336L59 341Z', teal(254, 381), ink, 15);
    line('M69 292Q286 247 448 312', honey, 14);
    box(212, 72, 78, 41, 18, gold(66, 111), ink, 13);
    heart(306, 190, 112, 0.07);
  });
  cell(37, () => {
    for (const side of [-1, 1]) {
      place(256, 0, side, 1, 0, () => {
        for (const color of [ink, light]) {
          line('M163 463L50 266M62 433L138 272V83', color, color === ink ? 46 : 23);
        }
        box(132, 441, 69, 37, 15, sea, ink, 9);
        box(23, 416, 70, 36, 15, sea, ink, 9);
        pearl(103, 343, 24);
      });
    }
    box(78, 41, 358, 129, 36, teal(12, 157), ink, 17);
    line('M93 97Q93 68 137 66H395', white, 11);
    path('M108 203H409L474 266Q489 306 451 306H55Q21 295 49 260Z', teal(205, 315), ink, 20);
    line('M60 267H457', honey, 13);
  });
  cell(38, () => {
    box(154, 179, 194, 86, 28, gold(172, 283), ink, 16);
    box(234, 158, 44, 86, 12, night, ink, 8);
    halves(() => {
      path(
        'M110 80Q190 75 192 137L231 319L20 278L44 127Q52 73 110 80Z',
        u(11, 225, night, sea, light, '#215167', ink),
        ink,
        16,
      );
      oval(126, 292, 111, 121, gold(173, 421), ink, 13);
      oval(126, 292, 89, 97, rad(112, 240, 146, '#95ffff', '#3471bd', '#201935', '#652b76'), ink, 15);
      oval(96, 251, 23, 26, white);
      oval(144, 282, 10, 10, white);
      line('M148 351Q174 343 182 313', '#71e4e3', 17);
    });
  });
  cell(39, () => {
    path(
      'M119 273Q61 208 81 151L109 142Q102 95 162 80Q194 32 277 65Q357 33 375 86Q444 92 428 204Q470 240 367 307Z',
      rad(205, 125, 293, '#fff4a1', '#ffd051', '#dd711e', '#9d250d'),
      ink,
      14,
    );
    for (let i = 0; i < 43; i++) {
      const a = i * 2.399,
        r = 153 * Math.sqrt(i / 43);
      oval(
        253 + cos(a) * r,
        161 + 0.54 * sin(a) * r,
        11 + (i % 9),
        9,
        i % 2 ? honey : '#a33317',
        i % 2 ? '#d66a1d' : '#ffdf63',
        4,
      );
    }
    for (let j = 0; j < 4; j++) leaf(291 + j * 31, 218, 84, -0.5 + j * 0.51);
    path('M44 232Q197 281 348 223L460 238L395 463H125Z', v(214, 467, '#fffdf1', '#ffeac8', '#f2ac8d'), ink, 17);
    line('M99 334L40 99M112 281L146 114', bronze, 12);
    line('M100 307Q265 345 422 297M121 409L385 402', red, 16);
    oval(261, 360, 105, 82, red, white, 7);
    label('雞', 366, 114, 168, white);
  });
  cell(40, () => {
    for (const x of [77, 435]) {
      box(x - 18, 43, 36, 416, 13, gold(45, 441), ink, 12);
      box(x - 28, 427, 56, 40, 14, sea, ink, 10);
    }
    for (let i = 0; i < 7; i++) {
      const x = 256 + (i - 3) * 64;
      path('M' + (x - 32) + ' 302h64v69q-26 35 -64 0z', i % 2 ? light : ruby(260, 404), ink, 6);
    }
    box(27, 277, 458, 61, 19, gold(276, 342), ink, 12);
    path('M82 63H430L486 146H26Z', ruby(48, 170), ink, 11);
    for (let i = 0; i < 7; i++) {
      const x = 256 + (i - 3) * 64;
      path('M' + (x - 32) + ' 134h64v31q-29 41 -64 0z', i % 2 ? light : ruby(106, 187), ink, 7);
    }
    label('羊 記 雞 排', 105, 63, 310, light, ink);
  });
  function marquee(bg) {
    box(21, 108, 470, 293, 47, gold(122, 402), ink, 14);
    box(49, 134, 414, 241, 35, bg, ink, 9);
    for (let j = 0; j < 12; j++)
      for (const top of [124, 385]) oval(67 + j * 34, top, 10, 10, j % 3 ? white : '#ffe076', bronze, 2);
    for (const x of [36, 476]) for (let y = 165; y < 378; y += 35) oval(x, y, 10, 10, white, bronze, 2);
  }
  cell(41, () => {
    marquee(ruby(136, 371));
    label('冠  名  贊  助', 198, 77, 366, white, ink, 7);
    label('羊記雞排', 313, 114, 379, honey, ink, 11);
  });
  cell(42, () => {
    path(
      'M92 303Q4 262 46 165Q70 118 139 126Q153 40 248 44Q322 35 369 110Q451 94 476 191Q492 280 412 319L405 447L108 453Z',
      silk(10, 685),
      ink,
      21,
    );
    line('M134 242L179 360M248 355V218M358 356L384 198', '#dca58c', 19);
    box(91, 352, 335, 104, 18, silk(219, 568), ink, 13);
    heart(252, 401, 96);
  });
  cell(43, () => {
    oval(256, 372, 215, 53, teal(344, 443), ink, 18);
    path(
      'M71 331Q89 109 260 127Q423 139 440 331Z',
      u(71, 455, '#5c6882', '#d1d0c3', '#fffde7', '#568d9c', '#975072'),
      ink,
      15,
    );
    pearl(256, 115, 36);
    line('M134 264Q156 183 224 174', white, 17);
    box(23, 312, 466, 61, 27, gold(305, 383), ink, 16);
  });
  cell(44, () => {
    path(
      'M103 267Q-13 162 140 101Q214 6 273 108Q414 53 402 203Q505 285 377 336Q339 472 219 422Q87 485 103 352Q19 316 103 267Z',
      rad(196, 133, 367, white, honey, '#db6a20'),
      bronze,
      23,
    );
    path('M115 216Q219 169 272 241Q341 128 395 189Q332 218 306 301L207 353Q216 223 115 216', gold(137, 366));
    shine(182, 134, 62);
  });
  cell(45, () => {
    path('M84 455V115L256 38L426 115V455Z', u(64, 420, '#3a304e', '#35627a', '#22203c'), ink, 16);
    path('M256 49L426 121V449H256Z', '#132441');
    for (let y = 151; y < 420; y += 57)
      for (let i = 0; i < 5; i++)
        box(107 + 65 * i, y, 39, 33, 4, (i + y) % 4 ? gold(y, y + 37) : '#203247', ink, 7);
    box(51, 422, 410, 41, 10, gold(422, 472), ink, 13);
    line('M234 97H287M261 78V123', white, 15);
  });
  cell(46, () => {
    marquee(v(110, 391, '#15394c', '#186965', '#14314e'));
    label('夢境羊娛樂', 223, 111, 378, white, ink, 8);
    label('股份有限公司', 318, 80, 359, honey, ink, 7);
  });
  cell(47, () => {
    path('M83 381L47 126L173 248L257 61L346 247L465 128L433 379Z', gold(132, 403), ink, 20);
    for (const [x, y] of [
      [51, 125],
      [257, 74],
      [460, 126],
    ])
      pearl(x, y, 33);
    box(61, 351, 391, 85, 33, gold(345, 441), ink, 16);
    heart(257, 294, 140);
  });
  cell(48, () => {
    path(
      'M332 387L120 425Q62 418 99 348Q179 255 176 95Q187 46 250 64Q306 83 319 153L404 302Q464 416 332 387Z',
      v(96, 487, '#fff6b7', '#cf545a', '#962845'),
      ink,
      22,
    );
    label('辣', 302, 183, 241, white, ink);
    line('M268 64L351 27', sea, 29);
  });
  return sheet;
}
