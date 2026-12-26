// A small, responsive pixel landscape. All drawing stays on the integer grid.
const canvas = document.querySelector("#sky");
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
if (canvas?.getContext("2d") && document.querySelector("#time")) {
  const toggle = document.querySelector("#time");
  const ctx = canvas.getContext("2d");
  let night = false;
  function paint() {
    const mobile = matchMedia("(max-width:760px)").matches;
    const w = (canvas.width = mobile ? 224 : Math.round(Math.min(610, canvas.clientWidth / 2.6)));
    const h = (canvas.height = Math.round((w * canvas.clientHeight) / canvas.clientWidth));
    const depth = mobile
      ? Math.max(108, Math.round((200 * 224) / canvas.clientWidth))
      : Math.min(205, h);
    const y0 = h - depth;
    const cx = mobile ? 48 : Math.round(w * 0.65),
      tower = mobile ? 166 : Math.round(w * 0.858);
    let seed = 313;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    function rect(x, y, a, b, color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(a), Math.ceil(b));
    }
    function disk(x, y, r, color) {
      for (let j = -r; j <= r; j++) {
        const d = Math.round(Math.sqrt(r * r - j * j));
        rect(x - d, y + j, 2 * d + 1, 1, color);
      }
    }
    const sky = night ? "#221f42" : "#fff6e6";
    const shades = night
      ? ["#39386b", "#6662a1", "#a381b5", "#e4aeaa"]
      : ["#ffdaab", "#ffb697", "#ef979a", "#cb83a6"];
    const fx = mobile ? 0 : Math.round(w * 0.4);
    const sy = y0 + depth * 0.43,
      sx = Math.round((tower + cx) * 0.5);
    const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, depth * 0.96);
    g.addColorStop(0, shades[1]);
    g.addColorStop(0.45, shades[0]);
    g.addColorStop(1, sky);
    rect(0, 0, w, h, sky);
    rect(0, y0, w, depth, g);
    for (let i = 0; i < 100; i++) {
      let x = fx + random() * (w - fx),
        y = y0 + random() * depth * 0.62;
      rect(x, y, 1, 1, "#fff6dc");
      if (i % 14 === 0) {
        rect(x - 1, y, 3, 1, "#fff6dc");
        rect(x, y - 1, 1, 3, "#fff6dc");
      }
    }
    disk(sx, sy, Math.round(depth * 0.16), night ? "#efe9ff" : "#fff9cc");
    if (night) disk(sx - 7, sy - 6, Math.round(depth * 0.145), "#534e8b");
    function cloud(x, y, n) {
      for (let i = 0; i < n; i++) {
        const rise = Math.round(2 + Math.sin((i / n) * Math.PI) * n * 0.23 + random() * 3);
        rect(x + i * 2, y - rise, 3, rise, night ? "#756b9c" : "#ffead0");
        rect(x + i * 2, y - rise, 3, 2, night ? "#9e94c4" : "#fff8df");
      }
      rect(x - 8, y, n * 2 + 15, 2, night ? "#686092" : "#ffdbb7");
      rect(x + 5, y + 4, n + 11, 1, night ? "#706497" : "#ffeaca");
    }
    for (const [x, y, n] of [
      [0.57, 0.39, 19],
      [0.62, 0.27, 10],
      [0.88, 0.29, 26],
      [0.76, 0.49, 14],
      [0.96, 0.41, 20],
      [0.49, 0.57, 23],
      [0.71, 0.19, 8],
    ]) {
      cloud(mobile ? (x - 0.48) * w * 1.95 : x * w, y0 + depth * y, n);
    }
    function tree(x, y, size, color, light) {
      rect(x, y - size, 2, size, color);
      for (let t = 1; t < size * 0.92; t++) {
        const d = Math.floor(t * 0.16 + (t % (size * 0.24)) * 0.29);
        rect(x - d, y - size + t, d * 2 + 1, 1, color);
        if (light && random() > 0.34) rect(x + d - 1, y - size + t, 2, 1, light);
      }
    }
    const back = night
      ? ["#625487", "#4f497a", "#3a3464", "#2e2852"]
      : ["#db99ab", "#b184ac", "#866fa1", "#5d5083"];
    for (let layer = 0; layer < 4; layer++) {
      let noise = 0;
      for (let x = 0; x < w; x++) {
        noise = noise * 0.89 + random() * 1.9 - 0.95;
        const rel = (x - sx) / depth;
        const y =
          h -
          depth *
            (0.28 -
              0.064 * layer +
              0.15 * Math.min(1, Math.abs(rel) * 2) +
              0.047 * Math.sin(x * 0.066 + layer * 4) +
              0.023 * Math.cos(x * 0.18 + layer)) +
          noise;
        rect(x, y, 1, h, back[layer]);
        if (layer > 1 && random() > 0.65) tree(x, y + 2, 3 + random() * (layer * 3), back[layer]);
      }
    }
    // Distant keep and bridge.
    const stone = night ? "#423965" : "#816084",
      light = night ? "#695584" : "#d78d92";
    const ground = Math.round(h - depth * 0.4);
    const scale = depth / 164;
    function spire(dx, n, r) {
      let x = tower + Math.round(dx * scale),
        y = ground - Math.round(n * scale);
      r = Math.max(2, Math.round(r * scale));
      rect(x - r, y, 2 * r + 1, ground - y + 8, stone);
      rect(x - r, y, r, ground - y + 4, light);
      for (let j = 0; j <= r * 3; j++) {
        const d = Math.floor(j / 3);
        rect(x - d, y - r * 3 + j, 2 * d + 1, 1, back[3]);
        rect(x - d, y - r * 3 + j, 1, 1, "#b6849d");
      }
      rect(x - r - 1, y, 2 * r + 3, 2, back[3]);
      for (let i = 5; i < ground - y; i += 8) rect(x + 1, y + i, 1, 3, "#ffe1a2");
      if (n > 30) {
        rect(x, y - r * 3 - 8, 1, 9, back[3]);
        rect(x - 6, y - r * 3 - 8, 6, 3, "#d24558");
        rect(x - 9, y - r * 3 - 7, 4, 2, "#f4665c");
      }
    }
    spire(-12, 22, 4);
    spire(11, 30, 4);
    spire(0, 42, 5);
    spire(-5, 17, 6);
    spire(8, 11, 5);
    spire(-17, 13, 3);
    for (let x = 0; x < w; x++) {
      let d = Math.abs(x - tower) / scale;
      if (d < 60) {
        const y = ground + Math.max(0, d - 19) * 1.4 * scale + random() * 3;
        rect(x, y, 1, h, back[3]);
        if (d > 19 && random() > 0.58) tree(x, y + 2, 4 + random() * 9, back[3]);
      }
    }
    for (let i = 0; i < 4; i++) {
      const x = sx - 24 + i * 6,
        y = sy - 8 - Math.sin(i) * 4;
      rect(x, y, 1, 1, stone);
      rect(x + 1, y + 1, 1, 1, stone);
      rect(x + 2, y, 2, 1, stone);
    }
    if (!mobile) {
      let haze = ctx.createLinearGradient(w * (canvas.clientWidth < 1100 ? 0.49 : 0.4), 0, w * 0.64, 0);
      haze.addColorStop(0, sky);
      haze.addColorStop(1, sky + "00");
      rect(0, 0, w, h, haze);
    }
    const topFade = ctx.createLinearGradient(0, y0, 0, y0 + depth * 0.25);
    topFade.addColorStop(0, sky);
    topFade.addColorStop(1, sky + "00");
    rect(0, y0, w, depth * 0.25, topFade);
    const ink = "#27213e",
      cliff = "#393058",
      edge = night ? "#877fba" : "#ee936b";
    const floor = Math.round(h - depth * 0.215);
    for (let x = 0; x < w; x++) {
      const dx = x - cx;
      let y =
        floor + Math.max(0, -dx - 15) * 0.24 + Math.max(0, dx - 13) * 0.9 + Math.sin(x * 0.15) * 1.2;
      if (dx > 18) y += 11;
      y = Math.min(
        y,
        h - (6 + 3 * Math.sin(x * 0.09) + Math.cos(x * 0.41)),
        h - (x - w * 0.89) * 0.9 - 7,
      );
      if (Math.abs(dx) < 12) y = floor;
      rect(x, y, 1, h, cliff);
      rect(x, y + 4 + random() * 6, 1, h, ink);
      rect(x, y - 1, 1, 2, edge);
      if (Math.abs(dx) > 9 && random() > 0.5) rect(x, y - random() * 4, 1, 4, cliff);
      if (random() > 0.9) rect(x, y - 3, 1, 1, "#ffd888");
      if (((dx < -22 && dx > -53) || x > w * 0.91) && random() > 0.88)
        tree(x, y + 3, (6 + random() * 27) * scale, ink, cliff);
    }
    // Traveller with scarf, boots and a small pack.
    const hero = [
      "      ######    ",
      "    ##bbbbb##   ",
      "   #bbbbbbbb##  ",
      "   #bbvvvvvvv## ",
      "  #bbvvbbbbbbbb#",
      "  ##vvbbaaaaaa##",
      "   #vvv#ss#ss#  ",
      "   #vvv#ss#ss#  ",
      "    #vv#ssss#   ",
      "   ##rrrrrrro#  ",
      "  #rrroooooor#  ",
      "##rr#vvbbvv#    ",
      "rrr#tt#vvbb#    ",
      "r# #tt#vvba#    ",
      "  #ttt#vvbs#    ",
      "  #ttt#vvv#     ",
      "  #####bbb##    ",
      "    #bb##bb#    ",
      "   #bb#  #bb#   ",
      "   ####  ####   ",
    ];
    const palette = {
      "#": "#201934",
      b: "#453672",
      v: "#8661bd",
      a: "#c19cec",
      s: "#ffd699",
      r: "#e53f49",
      o: "#ff8545",
      t: "#99535b",
    };
    const k = depth > 174 ? 2 : 1;
    hero.forEach((line, i) =>
      [...line].forEach((c, j) => {
        if (palette[c]) rect(cx + (j - 8) * k, floor + (i - 20) * k, k, k, palette[c]);
      }),
    );
    rect(cx - 14 * k, floor - 8 * k, 7 * k, k, "#e53f49");
    rect(cx - 17 * k, floor - 9 * k, 4 * k, k, "#ff8545");
  }
  if ("ResizeObserver" in window) new ResizeObserver(paint).observe(canvas);
  else {
    paint();
    window.addEventListener("resize", paint);
  }
  toggle.hidden = false;
  toggle.onclick = () => {
    night = !night;
    document.body.classList.toggle("night", night);
    toggle.textContent = night ? "☀" : "☾";
    toggle.title = "Switch landscape to " + (night ? "day" : "night");
    toggle.setAttribute("aria-label", toggle.title);
    try {
      localStorage.setItem("folio-night", String(night));
    } catch {}
    paint();
  };
  try {
    if (localStorage.getItem("folio-night") === "true") toggle.click();
  } catch {}
}

// Preserve inbound links from the earlier homepage gallery.
if (canvas && location.hash === "#unit-gallery") location.replace("cases/ffbe-global.html#unit-gallery");

const attack = document.querySelector("#attack");
if (attack) {
  function showHits() {
    const amount = Number(attack.value),
      hits = Math.ceil(1000 / amount);
    document.querySelector("#damage").textContent = amount;
    const bar = document.querySelector(".health");
    bar.replaceChildren();
    for (let i = 0; i < hits; i++) {
      const tick = document.createElement("i");
      tick.style.flex = String(Math.min(amount, 1000 - i * amount));
      bar.append(tick);
    }
    document.querySelector("#hitsResult").textContent =
      hits + " turns to win. " + Math.max(0, 1000 - amount * 4) + " HP left after four hits.";
  }
  attack.oninput = showHits;
  showHits();
}

const slope = document.querySelector("#slope");
if (slope) {
  let rate = 10;
  const rates = document.querySelectorAll("[data-rate]");
  function curve() {
    rates.forEach((el) => el.setAttribute("aria-pressed", Number(el.dataset.rate) === rate));
    const gain = Number(slope.value);
    document.querySelector("#gain").textContent = gain;
    const x = (s) => 40 + (s - 1) * 15,
      y = (n) => 178 - n * 0.17;
    let art = "",
      line = "",
      low = [],
      upgrades = [],
      power = 100;
    for (let a = 0; a <= 800; a += 200) {
      art +=
        '<path stroke="#d7cfe5" d="M40 ' +
        y(a) +
        'h435"/><text x="31" y="' +
        (y(a) + 4) +
        '" text-anchor="end">' +
        a +
        "</text>";
    }
    for (let s = 1; s <= 30; s++) {
      const next = 100 * 2 ** [50, 140, 260].filter((n) => s * rate >= n).length;
      if (next > power) upgrades.push(s);
      power = next;
      if (60 + (s - 1) * gain > power) low.push(s);
      line += s === 1 ? "M40 " + y(power) : " H" + x(s) + " V" + y(power);
      if (s === 1 || s % 5 === 0)
        art += '<text x="' + x(s) + '" y="198" text-anchor="middle">' + s + "</text>";
    }
    document.querySelector("#plot").innerHTML =
      '<g font-size="13" fill="#49395e">' +
      art +
      '</g><path stroke="#6036b5" fill="none" stroke-width="3" d="' +
      line +
      '"/><path stroke="#aa4517" stroke-dasharray="6 3" stroke-width="3" d="M40 ' +
      y(60) +
      "L475 " +
      y(60 + 29 * gain) +
      '"/>';
    document.querySelector("#curveResult").textContent =
      "Upgrade stages " +
      upgrades.join(", ") +
      ". " +
      (low.length
        ? "Enemies first pull ahead at stage " +
          low[0] +
          " and are stronger on " +
          low.length +
          " of 30 stages."
        : "Troops match or exceed enemy strength on all 30 stages.");
  }
  rates.forEach(
    (el) =>
      (el.onclick = () => {
        rate = Number(el.dataset.rate);
        curve();
      }),
  );
  slope.oninput = curve;
  curve();
}

const factory = document.querySelector("#factory");
if (factory) {
  const boxes = factory.querySelectorAll("i"),
    pause = factory.querySelector("#pause");
  let late = true,
    running = !matchMedia("(prefers-reduced-motion: reduce)").matches,
    frame,
    offset = 0.42;
  function draw() {
    const count = late ? 8 : 3;
    boxes.forEach((box, i) => {
      box.hidden = i >= count;
      box.style.left = (((i + offset) % count) / count) * 108 - 7 + "%";
    });
  }
  function update() {
    factory
      .querySelectorAll("[data-shipping]")
      .forEach((el) => el.setAttribute("aria-pressed", (el.dataset.shipping === "late") === late));
    factory.querySelector(".gate").style.left = late ? "90%" : "1%";
    factory.querySelector("#flow").textContent = late
      ? "Shipping is the bottleneck. Eight packages move through the line at once."
      : "Production is the bottleneck. Three packages move through the line at once.";
    pause.textContent = running ? "Pause" : "Play";
    draw();
  }
  function tick(time) {
    if (frame !== undefined) offset = (offset + Math.min(time - frame, 100) / 2000) % 1;
    frame = time;
    draw();
    if (running) request = requestAnimationFrame(tick);
  }
  factory.querySelectorAll("[data-shipping]").forEach(
    (el) =>
      (el.onclick = () => {
        late = el.dataset.shipping === "late";
        update();
      }),
  );
  let request;
  function play() {
    cancelAnimationFrame(request);
    frame = undefined;
    if (running) request = requestAnimationFrame(tick);
    update();
  }
  pause.onclick = () => {
    running = !running;
    play();
  };
  play();
}

const searchNotes = document.querySelector("#find");
if (searchNotes) {
  const rows = [...document.querySelectorAll("#notes > div")];
  function filterUnits() {
    const terms = searchNotes.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const row of rows) {
      const text = row.textContent;
      const content = text.toLowerCase();
      row.hidden = !terms.every((word) => content.includes(word));
      if (!row.hidden) count++;
    }
    document.querySelector("#found").textContent = count
      ? count + " of " + rows.length + " units shown"
      : "No matches. Try a unit name or clear the search.";
  }
  searchNotes.addEventListener("input", filterUnits);
  filterUnits();
}

const trial = document.querySelector("#trial");
if (trial) {
  const buttons = trial.querySelectorAll("button");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      buttons.forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
      document.querySelector("#diagnosis").textContent =
        button.dataset.test === "cue"
          ? "I’d start here. The wrong dish suggests the player may have missed the cue. Keep the timer fixed and see whether they start the right dish sooner."
          : "More time could let the player recover from a wrong start. I’d test this first if they consistently picked the right dish straight away but still ran out of time.";
    });
  }
}
