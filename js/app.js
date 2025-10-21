function loadHeroes() {
    fetch('https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json')
        .then(response => response.json())
        .then(data => displayHeroes(data))
        .catch(error => console.error("Erro ao carregar os heróis:", error));
}

function displayHeroes(heroes) {
    const listDiv = document.getElementById("heroes-list");

    heroes.forEach(hero => {
        const heroCard = document.createElement("div");
        heroCard.classList.add("hero-card");

        const img = document.createElement("img");
        img.src = hero.images.md;
        img.alt = hero.name;

        const name = document.createElement("p");
        name.textContent = hero.name;

        heroCard.appendChild(img);
        heroCard.appendChild(name);
        listDiv.appendChild(heroCard);
    });
}