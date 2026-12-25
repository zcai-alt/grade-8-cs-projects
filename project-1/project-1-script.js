const container = document.getElementsByClassName("gallery-content")[0];

projectsInfo.forEach((project) => {
  const card = document.createElement("a");
  card.classList.add("gallery-card");
  card.href = project.link;
  card.target = "_blank";
  card.rel = "noreferrer";

  card.innerHTML = `
    <img src="${project.image}" class="gallery-card-img" />
    <div class="gallery-card-text">
      <h3>${project.name}</h3>
      <p>${project.description}</p>
    </div>

  `;

  container.appendChild(card);
});