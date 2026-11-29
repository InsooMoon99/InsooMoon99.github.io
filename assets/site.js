// 스크롤 진행 막대, 등장 효과, 메인 히어로 화면 전환
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bar = document.querySelector(".progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!still && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  }

  const slides = document.querySelectorAll(".hero .slide");
  const tabs = document.querySelectorAll(".index a[data-slide]");
  if (!slides.length) return;
  let cur = 0, timer;
  const show = n => {
    cur = n;
    slides.forEach((s, i) => s.classList.toggle("on", i === n));
    tabs.forEach((t, i) => t.classList.toggle("on", i === n));
  };
  const play = () => { clearInterval(timer); if (!still) timer = setInterval(() => show((cur + 1) % slides.length), 5000); };
  tabs.forEach((t, i) => {
    t.addEventListener("mouseenter", () => { clearInterval(timer); show(i); });
    t.addEventListener("focus", () => { clearInterval(timer); show(i); });
    t.addEventListener("mouseleave", play);
    t.addEventListener("blur", play);
  });
  show(0);
  play();
})();
