// edit this list: project name (for grouping only) + file path + title
const slides = [
  { project: "Demo Day", src: "videos/demo.mp4", title: "Motion graphic for Parsons MPS Communication Design Demo Day event, in person." },
  { project: "Demo Day", src: "videos/demo-2.mp4", title: "Motion graphic for Parsons MPS Communication Design Demo Day event, on social media." },
  { project: "Film Screening", src: "videos/machine.mp4", title: "Motion graphic for a film screening of Ghost in the Machine, a film discussing the buried histories behind artificial intelligence." },
  { project: "Film Screening", src: "images/machine-2.jpg", title: "Poster for a film screening of Ghost in the Machine, a film discussing the buried histories behind artificial intelligence." },
  { project: "Book Discussion", src: "videos/ghosting.mp4", title: "Motion graphic for a book discussion on Ghosting: On Disappearance, a book analyzing the modern phenomenon of ghosting." },
  { project: "Book Discussion", src: "images/ghosting.jpg", title: "Poster for a book discussion on Ghosting: On Disappearance, a book analyzing the modern phenomenon of ghosting." },
  { project: "Loading Plain Paper", src: "videos/loading-plain-paper.gif", title: "A manual on how to load plain paper on a Canon PIXMA TR4700 Series Printer. <a href='https://www.printedmatter.org/catalog/72562/' target='_blank'>(Link)</a>" },
  { project: "A Retrospective", src: "videos/retrospective-cover.gif", title: "A book documenting an end of year presentation of my design work produced over the course of the academic year." },
  { project: "A Retrospective", src: "videos/retrospective.gif", title: "Each spread features a screencap from a video recording, an automatically generated transcript, and the works mentioned." },
  { project: "Border Index", src: "videos/border-index.gif", title: "Book documenting each block along Atlantic Avenue, scaled according to data from the NYT Extremely Detailed Map of New York City Neighborhoods. <a href='nytimes.com/interactive/2023/upshot/extremely-detailed-nyc-neighborhood-map.html' target='_blank'>(Link)</a>" },
  { project: "Border Index", src: "videos/border-index.mp4", title: "Book documenting each block along Atlantic Avenue, scaled according to data from the NYT Extremely Detailed Map of New York City Neighborhoods. <a href='nytimes.com/interactive/2023/upshot/extremely-detailed-nyc-neighborhood-map.html' target='_blank'>(Link)</a>" },
  { project: "Direction", src: "images/direction.png", title: "Typeface based on Japanese street signs." },
  { project: "Thesis", src: "images/34.png", title: "Fourteen accordion books documenting streetscapes along 34th Street using Google Maps busniess categories." },
  { project: "Thesis", src: "images/34-1.png", title: "Box." },
  { project: "Thesis", src: "images/34-2.png", title: "Books." },
  { project: "Thesis", src: "videos/34-3.mp4", title: "Flip-through." },
  { project: "Thesis", src: "images/256.png", title: "Ten staple bound booklets categorizing personal photographic explorations into general metadata tags." },
  { project: "Thesis", src: "images/256-2.png", title: "Fence, Grass, Object, Opening, Pavement, Pole, Sign, Structure, Tree, Vehicle." },
  { project: "Thesis", src: "videos/256-3.gif", title: "Flip-through." },
  { project: "Thesis", src: "videos/thesis.mp4", title: "An online tool that generates legible signs from existing signs. <a href='https://legible-sign-generator.hsuworks.com/' target='_blank'>(Link)</a>" },
];

// background and text color for each project (names must match the list above)
const themes = {
  "Thesis": { bg: "#ffffff", fg: "#000000" },
  "Demo Day": { bg: "#FFD700", fg: "#000000" },
  "Film Screening": { bg: "#FFFF00", fg: "#000000" },
  "Book Discussion": { bg: "#000000", fg: "#ffffff" },
  "Loading Plain Paper": { bg: "#ffffff", fg: "#000000" },
  "A Retrospective": { bg: "#DCDCDC", fg: "#000000" },
  "Border Index": { bg: "#808080", fg: "#ffffff" },
  "Direction": { bg: "#ff0000", fg: "#ffffff" }
};

const stage = document.getElementById("stage");
const title = document.getElementById("title");
const name = document.getElementById("name");
const label = document.getElementById("label");
const project = document.getElementById("project");
let i = 0;

function show() {
  const s = slides[i];
  const isVideo = /\.(mp4|webm|mov)$/i.test(s.src);
  stage.innerHTML = isVideo
    ? `<video src="${s.src}" autoplay muted loop playsinline></video>`
    : `<img src="${s.src}" alt="${s.title.replace(/<[^>]+>/g, "")}">`; title.innerHTML = s.title; project.textContent = s.project;

  // apply this project's colors
  const t = themes[s.project] || { bg: "#ffffff", fg: "#000000" };
  document.documentElement.style.setProperty("--bg", t.bg);
  document.documentElement.style.setProperty("--fg", t.fg);
}

// one image forward or back
function go(n) {
  i = (i + n + slides.length) % slides.length;
  show();
}

document.getElementById("prev").onclick = () => go(-1);
document.getElementById("next").onclick = () => go(1);
document.getElementById("toggle").onclick = () => name.classList.toggle("open");

// cursor label
const labels = ["Prev Image", "Next Image"];

document.addEventListener("mousemove", e => {
  if (e.target.closest("#toggle, #title a")) {
    label.classList.remove("on");
    return;
  }
  label.textContent = labels[e.clientX < window.innerWidth / 2 ? 0 : 1];
  label.style.left = e.clientX + "px";
  label.style.top = e.clientY + "px";
  label.classList.add("on");
});

document.addEventListener("mouseleave", () => label.classList.remove("on"));

// click anywhere outside the menu text to close it
document.addEventListener("click", e => {
  if (!e.target.closest("#toggle, #menu")) name.classList.remove("open");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") name.classList.remove("open");
  if (name.classList.contains("open")) return;
  if (e.key === "ArrowLeft") go(-1);
  if (e.key === "ArrowRight") go(1);
});

show();

// preload every image so navigating feels instant
slides.forEach(s => {
  if (!/\.(mp4|webm|mov)$/i.test(s.src)) {
    const img = new Image();
    img.src = s.src;
  }
});