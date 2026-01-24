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
container.addEventListener("pointermove", (e) => {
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
    const majorMovementDirection =
      (lastPos.x - e.clientX) ** 2 >= (lastPos.y - e.clientY) ** 2
        ? e.clientX - lastPos.x > 0
          ? "left"
          : "right"
        : e.clientY - lastPos.y > 0
          ? "up"
          : "down";

    let rotation = 0;

    switch (majorMovementDirection) {
      case "up":
        rotation = -300;
        break;
      case "down":
        rotation = 300;
        break;
      case "left":
        rotation = -600;
        break;
      case "right":
        rotation = 600;
        break;
    }

    lastPos.needsUpdate = true;
    flairAnimIndex = (flairAnimIndex + 1) % 22;
    const imageEl = document.querySelector(
      `.flair-anim.flair-${images[flairAnimIndex]}`,
    );
    const tl = gsap.timeline({ autoRemoveChildren: true });
    imageEl.style.transition = "none";
    imageEl.style.translate = currentPos.x + "px " + currentPos.y + "px";
    imageEl.style.scale = 0.5;
    tl.to(imageEl, {
      opacity: 1,
      x: e.clientX,
      y: e.clientY,
      duration: 0.5,
    });
    tl.to(
      imageEl,
      {
        scale: 1,
        ease: "power4.out",
        rotation: rotation / 2,
        duration: 0.5,
      },
      "<",
    );
    tl.to(
      imageEl,
      {
        y: "+=300",
        duration: 1.5,
        rotation,
        ease: "power4.in",
      },
      "-=0.5",
    );
    tl.to(
      imageEl,
      {
        opacity: 0,
        ease: "power4.in",
        duration: 0.5,
      },
      "-=0.4",
    );
    // tl.to(imageEl, { opacity: 0,
    //   y: "+=100px",
    //   duration: 2,
    // });
  }
});
