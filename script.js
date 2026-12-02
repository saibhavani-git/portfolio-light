const header = document.querySelector("[data-header]");

const links = [...document.querySelectorAll(".nav a")];
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const markNav = () => {
  const line = window.scrollY + 140;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = null;
  for (const section of sections) {
    if (section.offsetTop <= line) current = section;
  }
  if (atEnd) current = sections[sections.length - 1];
  links.forEach((link) => {
    const on = current && link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
};

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
  markNav();
}, { passive: true });
markNav();

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    io.unobserve(entry.target);
  });
}, { threshold: 0.16 });

document.querySelectorAll(".xp, .piece, .bring, .hello-close").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
