/*
  EDIT THIS FILE to add your real research papers and contact email.
  For each paper, place its PDF in the papers folder and set pdf to that path.
*/
const authorEmail = "your-email@example.com";

const papers = [
  {
    title: "Explainable Machine Learning-Based Student Academic Performance Prediction",
    topic: "Machine Learning",
    year: "2026",
    description: "A research project exploring explainable machine learning methods for predicting student academic performance. Replace this summary with the abstract from your final paper.",
    status: "Project / manuscript",
    pdf: "" // Example: "papers/student-performance-prediction.pdf"
  },
  {
    title: "Add your next research paper title",
    topic: "Cybersecurity",
    year: "2026",
    description: "Add a short, accurate summary of your research, including the problem, approach and key contribution.",
    status: "In progress",
    pdf: ""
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
