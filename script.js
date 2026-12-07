/*
  EDIT THIS FILE to add your real research papers and contact email.
  For each paper, place its PDF in the papers folder and set pdf to that path.
*/
const authorEmail = "aniketvishwasrao7@gmail.com";

const papers = [
  {
    title: "Explainable Machine Learning-Based Student Academic Performance Prediction",
    topic: "Explainable AI / Educational Data Mining",
    year: "2026",
    description: "A conceptual research framework combining supervised machine learning with SHAP and LIME explanations to support understandable student-performance analysis. This draft proposes a workflow and evaluation plan; it does not claim completed model training or experimental accuracy results.",
    status: "Research paper draft",
    pdf: "student-performance-prediction.pdf"
  }
];

const paperList = document.getElementById("paperList");
papers.forEach((paper) => {
  const card = document.createElement("article");
  card.className = "paper-card";

  const meta = document.createElement("div");
  meta.className = "paper-meta";
  meta.textContent = `${paper.topic} · ${paper.year} · ${paper.status}`;

  const title = document.createElement("h3");
  title.textContent = paper.title;

  const description = document.createElement("p");
  description.textContent = paper.description;

  const links = document.createElement("div");
  links.className = "paper-links";

  if (paper.pdf) {
    const pdfLink = document.createElement("a");
    pdfLink.href = paper.pdf;
    pdfLink.target = "_blank";
    pdfLink.rel = "noopener";
    pdfLink.textContent = "View / download PDF ↗";
    links.appendChild(pdfLink);
  } else {
    const pending = document.createElement("span");
    pending.className = "disabled";
    pending.textContent = "PDF not added yet";
    links.appendChild(pending);
  }

  card.append(meta, title, description, links);
  paperList.appendChild(card);
});

const emailLink = document.getElementById("emailLink");
emailLink.textContent = authorEmail;
emailLink.href = `mailto:${authorEmail}`;
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
