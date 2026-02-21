const projects = [
  {
    title: "React Expense Tracker",
    description: "Looking for a frontend developer to build UI",
    skills: ["React", "CSS"],
  },
  {
    title: "Portfolio Website",
    description: "Need HTML/CSS developer",
    skills: ["HTML", "CSS"],
  },
  {
    title: "Blog Platform",
    description: "JavaScript developer required",
    skills: ["JavaScript"],
  },
  {
    title: "Blog Platform",
    description: "JavaScript developer required",
    skills: ["JavaScript"],
  }
];

const projectList = document.getElementById("projectList");
const searchInput = document.getElementById("searchInput");

function renderProjects(list) {
  projectList.innerHTML = "";

  list.forEach((project) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div>
        ${project.skills.map(skill => `<span class="skill">${skill}</span>`).join("")}
      </div>
      <button onclick="apply(this)">Apply</button>
    `;

    projectList.appendChild(card);
  });
}

function apply(button) {
  button.innerText = "Applied";
  button.disabled = true;
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = projects.filter(project =>
    project.skills.some(skill => skill.toLowerCase().includes(value))
  );
  renderProjects(filtered);
});

renderProjects(projects);