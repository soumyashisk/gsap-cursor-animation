const container = document.querySelector(".container");
const images = [];
for (let i = 0; i < 24; i++) {
  if (i === 13 || i === 14) continue;
  container.innerHTML += `<img class="flair-anim flair-${i}" src="https://gsap.com/img/Flair-${i}.png" />`;
  images.push(i);
}

let lastPos = { x: 0, y: 0, needsUpdate: true };
let currentPos = { x: 0, y: 0 };
let flairAnimIndex = 0;
container.addEventListener("mousemove", (e) => {
  if (lastPos.needsUpdate) {
    lastPos.x = e.clientX;
    lastPos.y = e.clientY;
    lastPos.needsUpdate = false;
  }
  const distance = Math.sqrt(
    (lastPos.x - e.clientX) ** 2 + (lastPos.y - e.clientY) ** 2,
  );
  if (distance > 50 && distance < 55) {
    currentPos = { x: e.clientX, y: e.clientY };
  }
  if (distance > 100) {
    lastPos.needsUpdate = true;
    flairAnimIndex = (flairAnimIndex + 1) % 22;
    const imageEl = document.querySelector(
      `.flair-anim.flair-${images[flairAnimIndex]}`,
    );
    const tl = gsap.timeline({ autoRemoveChildren: true });
    tl.set(imageEl, {
      x: currentPos.x,
      y: currentPos.y,
      scale: 0.5,
    });
    tl.to(imageEl, {
      opacity: 1,
      scale: 1,
      x: e.clientX,
      y: e.clientY,
      ease: "sine.inOut",
      duration: 0.2,
    });
    tl.to(imageEl, {
      opacity: 0,
      y: "+=100px",
      duration: 1,
      delay: 0.7,
    });
  }
});
