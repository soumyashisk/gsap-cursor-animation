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
  if (distance > 100 && distance < 135) { //what its work ?
    currentPos = { x: e.clientX, y: e.clientY };
  }
  if (distance > 150) { // i change here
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
    flairAnimIndex = (flairAnimIndex + 1) % images.length;
    const imageEl = document.querySelector(
      `.flair-anim.flair-${images[flairAnimIndex]}`,
    );
    const tl = gsap.timeline({ autoRemoveChildren: true });
    //Start
    tl.set(
      imageEl,
      {
        x: currentPos.x,
        y: currentPos.y,
        scale: 1,
        opacity: 1,
        rotation: -45,
      });

    //move with zoom in to zoom out
    tl.to(
      imageEl,
      {
        x: e.clientX, //obj come to this point , i cant under stand the slide movement  with line no 21
        y: e.clientY,
        rotation: 0,
        duration: 0.2,
        ease: "power2.out",
        keyframes: [
          { scale: 1.15, duration: 0.15, ease: "power2.out" }, // you should try to random scaling with limitation
          { scale: 1, duration: 0.05, ease: "power2.in" }
        ]
      },
      "<"
    );

    //Falls
    tl.to(
      imageEl,
      {
        y: "+=400",
        duration: 0.8,
        rotation: rotation,
        ease: "circ.in", // exploring gsap
      },
    );

    //Fade Out
    tl.to(
      imageEl,
      {
        opacity: 0,
        duration: 0.4,
      },
      "-=0.4",
    );
  }
});
// i think its done only need to set correct time adjustment