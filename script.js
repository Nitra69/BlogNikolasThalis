function getCursorPosition(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const mouseX = event.clientX - rect.left;
  const mouseY = event.clientY - rect.top;
  rectOverlap(mouseX, mouseY, rectList);
}

function convertToSpherical(pos) {
  x = pos[0];
  y = pos[1];
  z = pos[2];
  return [
    Math.acos(z / Math.sqrt(x * x + y * y + z * z)),
    Math.sign(y) * Math.acos(x / Math.sqrt(x * x + y * y)),
  ];
}

function rectOverlap(mouseX, mouseY, rectList) {
  for (i = rectList.length - 1; i >= 0; i--) {
    cur = rectList[i];
    if (
      cur.x <= mouseX &&
      mouseX <= cur.x + cur.w &&
      cur.y <= mouseY &&
      mouseY <= cur.y + cur.h
    ) {
      rectList.splice(i, 1);
      rectList.push(cur);
      break;
    }
  }
}

function makeRect(x, y, w, h, colour) {
  rect = {
    x: x,
    y: y,
    w: w,
    h: h,
    colour: colour,
  };

  return rect;
}

function drawRect(rect) {
  ctx.fillStyle = rect.colour;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
}

function drawLine(pos1, pos2, colour) {
  ctx.beginPath();
  ctx.moveTo(pos1[0], pos1[1]);
  ctx.lineTo(pos2[0], pos2[1]);
  ctx.strokeStyle = colour;
  ctx.stroke();
}

function drawRects(rectList) {
  for (rect of rectList) {
    drawRect(rect);
  }
}

w = screen.width;
h = screen.height;

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

canvas.width = w;
canvas.height = h;

canvas.addEventListener("mousedown", function (e) {
  getCursorPosition(canvas, e);
});

rectList = [
  // makeRect(w / 2 - 8, h / 2 - 8, 16, 16, "blue"),
  // makeRect(100, 100, 500, 400, "blue"),
  // makeRect(30, 190, 140, 240, "green"),
  // makeRect(500, 320, 180, 140, "red"),
];

draw = true;

dx = 0;
dy = 0;
dz = 0;
setInterval(function () {
  drawRect(makeRect(0, 0, w, h, "white"));
  b = 10 + 9 * Math.cos(dx);
  b2 = 10 + 9 * Math.cos(dx + Math.PI);
  c = 500;
  d = -2.5 - 3*Math.cos(dy);
  d2 = 2.5 - 3*Math.sin(dy);
  e = -0.5 + 2*Math.sin(dz);

  l1 = [
    [b, d, e],
    [b, d + 1, e],
    [b, d + 1, e + 1],
    [b, d, e + 1],

    [b + 1, d, e],
    [b + 1, d + 1, e],
    [b + 1, d + 1, e + 1],
    [b + 1, d, e + 1],
    // [b, d, e],
    // [b, d + 1, e],
    // [b, d + 1, e + 1],
    // [b, d, e + 1],

    // [b + 1, d, e],
    // [b + 1, d + 1, e],
    // [b + 1, d + 1, e + 1],
    // [b + 1, d, e + 1],
  ];

  l2 = [
    [b2, d2, e],
    [b2, d2 + 1, e],
    [b2, d2 + 1, e + 1],
    [b2, d2, e + 1],

    [b2 + 1, d2, e],
    [b2 + 1, d2 + 1, e],
    [b2 + 1, d2 + 1, e + 1],
    [b2 + 1, d2, e + 1],
  ];

  lista = [l1, l2];

  fi = 0;
  r = [Math.PI / 2, fi];

  for (l of lista) {
    lp = [];

    for (el of l) {
      a = convertToSpherical(el);
      console.log(a);
      lp.push([(a[1] - r[1]) * Math.sin(r[0]), a[0] - r[0]]);
    }

    for (i = 0; i < lp.length; i++) {
      // console.log(w / 2 - el[0], h / 2 - el[1]);
      rectList[i] = makeRect(
        w / 2 + c * lp[i][0],
        h / 2 + c * lp[i][1],
        5,
        5,
        "red",
      );
    }

    drawRect(makeRect(w / 2, h / 2, 15, 15, "blue"));
    drawRects(rectList);
    for (i = 0; i <= 3; i++) {
      drawLine(
        [rectList[i].x, rectList[i].y],
        [rectList[(i + 1) % 4].x, rectList[(i + 1) % 4].y],
        "blue",
      );
      drawLine(
        [rectList[i + 4].x, rectList[i + 4].y],
        [rectList[((i + 1) % 4) + 4].x, rectList[((i + 1) % 4) + 4].y],
        "red",
      );
      drawLine(
        [rectList[i].x, rectList[i].y],
        [rectList[i + 4].x, rectList[i + 4].y],
      );
    }
  }
  dx += 0.1;
    dz += 0.3
    dy += 0.03


}, 100);

canvas;
