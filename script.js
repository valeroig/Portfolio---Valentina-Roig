gsap.registerPlugin(ScrollTrigger);


/* ================= CURSOR ================= */

document.addEventListener("mousemove", (e) => {
  const cursor = document.querySelector(".cursor");
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});


/* ================= INTRO ================= */

const introTL = gsap.timeline();

introTL
  .to(".amp", {
    scale: 25,
    duration: 1.8,
    ease: "power4.inOut"
  })
  .to(".intro", {
    backgroundColor: "#ffffff",
    duration: 0.4
  })
  .to(".amp", {
    opacity: 0,
    duration: 0.2
  })
  .to(".hero-content", {
    opacity: 1,
    y: -20,
    duration: 1,
    ease: "power3.out"
  });


/* ================= TEXTO X SCROLL ================= */

gsap.from(".intense-text", {
    scrollTrigger: {
    trigger: ".text-section",
    start: "top 70%"
    },
    y: 80,
    opacity: 0,
    duration: 1
});


/* ================= GALERÍA AUTOMÁTICA ================= */

const images = document.querySelectorAll(".gallery-container img");

let galleryTL = gsap.timeline({
    scrollTrigger: {
    trigger: ".gallery-wrapper",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    pin: true
  }
});

/* Entrada fullscreen */
galleryTL.fromTo(".gallery-container",
  {
    scale: 0.8,
    borderRadius: 300,
    y: 150
  },
  {
    scale: 1,
    borderRadius: 0,
    y: 0,
    duration: 1
  }
);

/* Cambios sin blanco */
images.forEach((img, i) => {
  if (i === 0) return;

    galleryTL.to(images[i - 1], {
    opacity: 0,
    duration: 3
  });

  galleryTL.fromTo(img,
    { opacity: 0 },
    { opacity: 1},
    "<"
  );
});

/* FINAL: última imagen se achica y sube */
galleryTL.to(images[images.length - 1], {
  scale: 0.8,
  borderRadius: 300,
  y: -300,
  duration: 2,
  ease: "power2.inOut"
});


/* ================= GALERÍA VERTICAL ================= */

const vSection = document.querySelector(".vertical-gallery");
const vTrack = document.querySelector(".gallery-track-vertical");
const vItems = document.querySelectorAll(".gallery-item");

/* Cuánto tiene que moverse */
const totalWidth = vTrack.scrollWidth;
const screenWidth = window.innerWidth;
const scrollDistance = totalWidth - screenWidth;

let horizontalScroll = gsap.timeline({
  scrollTrigger: {
    trigger: vSection,
    start: "top top",
    end: () => `+=${scrollDistance}`,
    scrub: true,
    pin: true,
    anticipatePin: 1
  }
});

/* Movimiento exacto */
horizontalScroll.to(vTrack, {
  x: -scrollDistance,
  ease: "none"
});

/* Imagen central activa */
ScrollTrigger.create({
  trigger: vSection,
  start: "top top",
  end: () => `+=${scrollDistance}`,
  scrub: true,
  onUpdate: self => {
    let progress = self.progress;
    let index = Math.floor(progress * vItems.length);

    vItems.forEach(item => item.classList.remove("active"));

    if (vItems[index]) {
      vItems[index].classList.add("active");
    }
  }
});


/* ================= FOOTER - LOOP SECTION ================= */

ScrollTrigger.create({
  trigger: ".loop-section",
  start: "bottom bottom",
  onEnter: () => {

    let loopAnim = gsap.timeline();

    loopAnim

      // 1️⃣ Se agranda vertical + horizontal
      .to(".loop-black", {
        width: "100%",
        height: "100vh",

        borderTopLeftRadius: "0px",
        borderTopRightRadius: "0px",

        duration: 0.6,
        ease: "power3.inOut"
      })

      // 2️⃣ Pantalla completamente negra unos segundos
      .to({}, { duration: 0.4 })

      // 3️⃣ Vuelta arriba
      .call(() => {
        window.scrollTo(0, 0);
        introTL.restart();
      })

      // 4️⃣ Reseteo para la próx
      .set(".loop-black", {
        width: "90%",
        height: "180px"
      });

  }
});
