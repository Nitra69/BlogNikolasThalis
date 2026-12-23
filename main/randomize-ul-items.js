const items = document.querySelectorAll("#randomize-pos-list li");
const placedRects = [];
const padding = 10; // minimum gap in pixels between items
const maxAttempts = 500; // prevents an infinite loop if the screen is too full

function isOverlapping(rectA, rectB) {
  return !(
    rectA.right + padding < rectB.left ||
    rectA.left - padding > rectB.right ||
    rectA.bottom + padding < rectB.top ||
    rectA.top - padding > rectB.bottom
  );
}

items.forEach((item) => {
  const maxX = window.innerWidth - item.offsetWidth;
  const maxY = window.innerHeight - item.offsetHeight;

  let attempts = 0;
  let overlaps = true;
  let randomX = 0;
  let randomY = 0;

  while (overlaps && attempts < maxAttempts) {
    randomX = Math.floor(Math.random() * maxX);
    randomY = Math.floor(Math.random() * maxY);

    const candidateRect = {
      left: randomX,
      top: randomY,
      right: randomX + item.offsetWidth,
      bottom: randomY + item.offsetHeight,
    };

    overlaps = placedRects.some((rect) => isOverlapping(candidateRect, rect));
    attempts++;
  }

  item.style.left = randomX + "px";
  item.style.top = randomY + "px";

  // Save the final position so the next item avoids it
  placedRects.push(item.getBoundingClientRect());
});
