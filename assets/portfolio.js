function createPortfolioCard(item) {
    const card = document.createElement("figure");

    card.classList.add(
        item.layout || "grid-span-1",
        "portfolio-card",
        "border-[#2554bb]",
        "border-2",
        "border-dashed",
        "rounded"
    );

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.alt;
    image.loading = "lazy";

    image.addEventListener("click", () => {

    if(document.fullscreenElement === image){
        document.exitFullscreen();
    } else {
        image.requestFullscreen();
    }
})

    card.append(image);

    const caption = document.createElement("figcaption");

    if (item.title) {
        const title = document.createElement("h3");
        title.textContent = item.title;
        caption.append(title);
    }

    if (item.description) {
        const description = document.createElement("p");
        description.textContent = item.description;
        caption.append(description);
    }

    if (item.link) {
        const link = document.createElement("a");
        link.href = item.link;
        link.textContent = "Переглянути роботу";
        link.classList.add("portfolio-link");
        link.classList.add("hoveranim");
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        caption.append(link);
    }

    if (caption.hasChildNodes()) {
        card.append(caption);
    }

    return card;
}

const gallery = document.querySelector("[data-gallery]");

if (gallery) {
    const cards = portfolioItems.map(createPortfolioCard);
    gallery.append(...cards);
}

