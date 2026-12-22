gsap.registerPlugin(ScrollTrigger);


function SmoothScroll() {
  const scrollContainer = document.querySelector("#main");
  const locoScroll = new LocomotiveScroll({
    el: scrollContainer,
    smooth: true,
    multiplier: 0.9,
    smartphone: { smooth: true },
    tablet: { smooth: true },
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy(scrollContainer, {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: scrollContainer.style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}
SmoothScroll();

function textanimation() {
  const leftElems = document.querySelectorAll("#left-part .elem");
  const rightElems = document.querySelectorAll("#right-part .elem");

  gsap.set([leftElems, rightElems], { opacity: 0, y: 40 });
  gsap.set([leftElems[0], rightElems[0]], { opacity: 1, y: 0 });

  const tl = gsap.timeline({ repeat: -1 });

  leftElems.forEach((_, index) => {
    const nextIndex = (index + 1) % leftElems.length;
    const currentPair = [leftElems[index], rightElems[index]];
    const nextPair = [leftElems[nextIndex], rightElems[nextIndex]];

    tl.to({}, { duration: 2.4 });

    tl.to(currentPair, {
      y: -40,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
    });

    tl.fromTo(
      nextPair,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      }
    );
  });
}
textanimation();

function ScrollAnimations() {
  const scroller = "#main";


  gsap.from("#left-content > *", {
    y: 35,
    opacity: 0,
    duration: 0.8,
    stagger: 0.14,
    ease: "power3.out",
  });


  gsap.from("#left-con, #right-con", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".image-section",
      scroller,
      start: "top 80%",
    },
  });


  gsap.from(".news-item", {
    x: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.12,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#container",
      scroller,
      start: "top 85%",
    },
  });


  gsap.from(".game-card", {
    y: 45,
    opacity: 0,
    duration: 0.65,
    stagger: 0.12,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#get-game",
      scroller,
      start: "top 82%",
    },
  });
}
ScrollAnimations();

// 4. Mobile hamburger menu toggle
function initMobileMenu() {
  const menuBtn = document.querySelector("#nav-left .fa-bars");
  const mobileMenu = document.querySelector("#mobile-menu");
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    menuBtn.classList.toggle("fa-bars");
    menuBtn.classList.toggle("fa-xmark");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuBtn.classList.add("fa-bars");
      menuBtn.classList.remove("fa-xmark");
    });
  });
}

function MobileMenu() {
  const menuBtn = document.querySelector("#nav-left .fa-bars");
  const mobileMenu = document.querySelector("#mobile-menu");
  if (!menuBtn || !mobileMenu) return;
  initMobileMenu();

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    menuBtn.classList.toggle("fa-bars");
    menuBtn.classList.toggle("fa-xmark");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuBtn.classList.add("fa-bars");
      menuBtn.classList.remove("fa-xmark");
    });
  });
}
MobileMenu();
