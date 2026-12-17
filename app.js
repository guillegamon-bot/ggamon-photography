(() => {
  const data = window.PORTFOLIO;
  const main = document.getElementById("mainContent");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let currentPhotos = [];
  let currentPhotoIndex = 0;

  const categoryNames = {
    travel: "TRAVEL",
    architecture: "ARCHITECTURE",
    portraits: "PORTRAITS",
    street: "STREET"
  };

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
  }

  function imageCard(photo, index, label = "") {
    const alt = escapeHtml(photo.alt || label || "Photograph");
    const image = escapeHtml(photo.image);
    return `<button class="photo-card" type="button" data-photo-index="${index}" aria-label="Open ${alt}">
      <img src="${image}" alt="${alt}" loading="lazy">
      ${label ? `<span class="photo-overlay">${escapeHtml(label)}</span>` : ""}
    </button>`;
  }

  function gridMarkup(photos, labels = []) {
    if (!photos || !photos.length) {
      return `<p class="empty-note">No photographs have been added to this collection yet.</p>`;
    }
    return `<div class="photo-grid">${photos.map((photo, index) =>
      imageCard(photo, index, labels[index] || "")
    ).join("")}</div>`;
  }

  function allDestinations() {
    return data.work.travel.destinations || [];
  }

  function destinationCover(destination) {
    const photos = destination.photos || [];
    const numberedCover = photos.find(photo =>
      /(?:^|[-_])01(?=\\.[^./]+$)/i.test(photo.image || "")
    );
    return numberedCover || photos[0] || (destination.cover ? { image: destination.cover } : null);
  }

  function setActive(page) {
    main.classList.toggle("is-about-page", page === "about");
    document.querySelectorAll(".primary-nav [data-page]").forEach(link => {
      link.classList.toggle("is-active", link.dataset.page === page);
    });
  }

  function bindGrid(photos) {
    currentPhotos = photos || [];
    main.querySelectorAll(".photo-card").forEach(card => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.photoIndex)));
    });
  }

  function renderHome() {
    setActive("home");
    const photos = data.home.photos || [];
    const featured = photos.length ? [photos[0]] : [];
    main.innerHTML = featured.length
      ? `<div class="home-feature">${imageCard(featured[0], 0)}</div>`
      : `<p class="empty-note">Add a featured photograph in content.js.</p>`;
 
  }

  function renderWork() {
    setActive("work");
    const destinations = allDestinations();
    const categoryCards = [
      {
        category: "travel",
        label: "TRAVEL",
        photo: destinations.length && destinationCover(destinations[0])
          ? { ...destinationCover(destinations[0]), alt: "Travel photography" }
          : null
      },
      ...["architecture", "portraits", "street"].map(category => {
        const photos = (data.work[category] && data.work[category].photos) || [];
        return {
          category,
          label: categoryNames[category],
          photo: photos.length ? photos[0] : null
        };
      })
    ].filter(item => item.photo && item.photo.image);

    main.innerHTML = `<div class="photo-grid work-category-grid">${categoryCards.map((item, index) =>
      imageCard({ ...item.photo, alt: `${item.label} collection` }, index, item.label)
    ).join("")}</div>`;

    main.querySelectorAll(".photo-card").forEach((card, index) => {
      card.addEventListener("click", () => navigate(categoryCards[index].category));
    });
  }

  function renderCategory(category) {
    setActive("work");
    if (category === "travel") {
      const destinations = allDestinations();
      const photos = destinations.map(destination => {
        const cover = destinationCover(destination);
        return cover ? {
          image: cover.image,
          alt: `${destination.name} collection`
        } : null;
      }).filter(Boolean);
      main.innerHTML = gridMarkup(photos, destinations.map(destination => destination.name));
      main.querySelectorAll(".photo-card").forEach((card, index) => {
        card.addEventListener("click", () => navigate(`destination/${destinations[index].slug}`));
      });
      return;
    }
    const photos = (data.work[category] && data.work[category].photos) || [];
    main.innerHTML = `<h1 class="page-heading">${categoryNames[category] || category.toUpperCase()}</h1>${gridMarkup(photos)}`;
    bindGrid(photos);
  }

  function renderDestination(slug) {
    const destination = allDestinations().find(item => item.slug === slug);
    if (!destination) return renderWork();
    setActive("work");
    const photos = destination.photos || [];
    main.innerHTML = `
      <a class="back-link" href="#travel">← BACK TO TRAVEL</a>
      <div class="collection-heading">
        <h1>${escapeHtml(destination.name.toUpperCase())}</h1>
        <span>${photos.length} PHOTOGRAPHS</span>
      </div>
      ${gridMarkup(photos)}
    `;
    bindGrid(photos);
  }

  function renderTextPage(page) {
    setActive(page);
    if (page === "about") {
      const about = data.about || {};
      const portrait = about.image
        ? `<img class="about-portrait" src="${escapeHtml(about.image)}" alt="${escapeHtml(about.imageAlt || "Portrait")}" loading="lazy">`
        : "";
      main.innerHTML = `
        <section class="about-layout">
          <div class="about-copy"><p>${escapeHtml(about.text || "")}</p></div>
          ${portrait}
        </section>`;
    } else if (page === "journal") {
      main.innerHTML = `<section class="text-page"><h1 class="page-heading">JOURNAL</h1><p>${escapeHtml(data.journal.text || "")}</p></section>`;
    } else {
      const email = escapeHtml(data.contact.email || "");
      const instagram = escapeHtml(data.contact.instagram || "");
      main.innerHTML = `<section class="text-page"><h1 class="page-heading">CONTACT</h1><p><a href="mailto:${email}">${email}</a></p><p><a href="${instagram}" target="_blank" rel="noreferrer">INSTAGRAM</a></p></section>`;
    }
  }

  function navigate(path) {
    location.hash = path;
    route();
  }

  function route() {
    closeLightbox();
    
    const raw = decodeURIComponent(location.hash.replace(/^#/, "") || "home");
    const parts = raw.split("/");
    const page = parts[0];
    if (page === "home") return renderHome();
    if (page === "work") return renderWork();
    if (page === "travel") return renderCategory("travel");
    if (page === "destination") return renderDestination(parts[1]);
    if (categoryNames[page]) return renderCategory(page);
    if (["about", "journal", "contact"].includes(page)) return renderTextPage(page);
    renderHome();
  }

  function openLightbox(index) {
    if (!currentPhotos.length) return;
    currentPhotoIndex = index;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const photo = currentPhotos[currentPhotoIndex];
    if (!photo) return;
    lightboxImage.src = photo.image;
    lightboxImage.alt = photo.alt || "";
    lightboxCaption.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(currentPhotos.length).padStart(2, "0")}${photo.caption ? " — " + photo.caption : ""}`;
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }
  function moveLightbox(direction) {
    if (!currentPhotos.length) return;
    currentPhotoIndex = (currentPhotoIndex + direction + currentPhotos.length) % currentPhotos.length;
    updateLightbox();
  }

  document.querySelectorAll(".primary-nav [data-page]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      navigate(link.dataset.page);
    });
  });
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrevious").addEventListener("click", () => moveLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });

  window.addEventListener("hashchange", route);
  route();
})();
