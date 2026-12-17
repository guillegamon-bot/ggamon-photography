/*
  EDIT THIS FILE TO ADD OR CHANGE PORTFOLIO CONTENT.

  1. Put your photographs inside assets/images/.
  2. Use the image path in the "image" field.
  3. For Travel, add a destination object to the destinations array.
  4. For other categories, add photos to that category's photos array.

  A destination appears in the Travel hover menu automatically.
  A destination gallery is generated automatically from its photos.
*/
window.PORTFOLIO = {
  home: {
    // These photographs appear on the homepage. Replace with your own.
    photos: [
      { image: "assets/images/home-01.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-02.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-03.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-04.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-05.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-06.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-07.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-08.jpg", alt: "Featured photograph", label: "Featured" },
      { image: "assets/images/home-09.jpg", alt: "Featured photograph", label: "Featured" }
    ]
  },
  work: {
    travel: {
      destinations: [
        {
          name: "Albania",
          slug: "albania",
          cover: "assets/images/albania-cover.jpg",
          photos: [
            { image: "assets/images/albania-01.jpg", alt: "Albania photograph", caption: "Albania" },
            { image: "assets/images/albania-02.jpg", alt: "Albania photograph", caption: "Albania" }
          ]
        },
        {
          name: "Greece",
          slug: "greece",
          cover: "assets/images/greece-cover.jpg",
          photos: [
            { image: "assets/images/greece-01.jpg", alt: "Greece photograph", caption: "Greece" },
            { image: "assets/images/greece-02.jpg", alt: "Greece photograph", caption: "Greece" }
          ]
        },
        {
          name: "Morocco",
          slug: "morocco",
          cover: "assets/images/morocco-cover.jpg",
          photos: [
            { image: "assets/images/morocco-01.jpg", alt: "Morocco photograph", caption: "Morocco" },
            { image: "assets/images/morocco-02.jpg", alt: "Morocco photograph", caption: "Morocco" },
            { image: "assets/images/morocco-03.jpg", alt: "Morocco photograph", caption: "Morocco" }
          ]
        },
        {
          name: "Spain",
          slug: "spain",
          cover: "assets/images/spain-cover.jpg",
          photos: [
            { image: "assets/images/spain-01.jpg", alt: "Spain photograph", caption: "Spain" },
            { image: "assets/images/spain-02.jpg", alt: "Spain photograph", caption: "Spain" }
          ]
        },
        {
          name: "Egypt",
          slug: "egypt",
          cover: "assets/images/egypt-cover.jpg",
          photos: [
            { image: "assets/images/egypt-01.jpg", alt: "Egypt photograph", caption: "Egypt" },
            { image: "assets/images/egypt-02.jpg", alt: "Egypt photograph", caption: "Egypt" }
          ]
        },
        {
          name: "Luxembourg",
          slug: "luxembourg",
          cover: "assets/images/luxembourg-cover.jpg",
          photos: [
            { image: "assets/images/luxembourg-01.jpg", alt: "Luxembourg photograph", caption: "Luxembourg" },
            { image: "assets/images/luxembourg-02.jpg", alt: "Luxembourg photograph", caption: "Luxembourg" }
          ]
        },
        {
          name: "Italy",
          slug: "italy",
          cover: "assets/images/italy-cover.jpg",
          photos: [
            { image: "assets/images/italy-01.jpg", alt: "Italy photograph", caption: "Italy" },
            { image: "assets/images/italy-02.jpg", alt: "Italy photograph", caption: "Italy" }
          ]
        },
        {
          name: "Brazil",
          slug: "brazil",
          cover: "assets/images/brazil-cover.jpg",
          photos: [
            { image: "assets/images/brazil-01.jpg", alt: "Brazil photograph", caption: "Brazil" },
            { image: "assets/images/brazil-02.jpg", alt: "Brazil photograph", caption: "Brazil" }
          ]
        },
        {
          name: "UK",
          slug: "uk",
          cover: "assets/images/uk-cover.jpg",
          photos: [
            { image: "assets/images/uk-01.jpg", alt: "UK photograph", caption: "UK" },
            { image: "assets/images/uk-02.jpg", alt: "UK photograph", caption: "UK" }
          ]
        },
        {
          name: "Norway",
          slug: "norway",
          cover: "assets/images/norway-cover.jpg",
          photos: [
            { image: "assets/images/norway-01.jpg", alt: "Norway photograph", caption: "Norway" },
            { image: "assets/images/norway-02.jpg", alt: "Norway photograph", caption: "Norway" }
          ]
        }
      ]
    },
    architecture: {
      photos: [
        { image: "assets/images/architecture-01.jpg", alt: "Architecture photograph" },
        { image: "assets/images/architecture-02.jpg", alt: "Architecture photograph" }
      ]
    },
    portraits: {
      photos: [
        { image: "assets/images/portraits-01.jpg", alt: "Portrait photograph" },
        { image: "assets/images/portraits-02.jpg", alt: "Portrait photograph" }
      ]
    },
    street: {
      photos: [
        { image: "assets/images/street-01.jpg", alt: "Street photograph" },
        { image: "assets/images/street-02.jpg", alt: "Street photograph" }
      ]
    }
  },
  about: {
    // Add your portrait at this path (or change it to your chosen filename).
    image: "assets/images/about.jpg",
    imageAlt: "Portrait of Guillermo Gamón",
    text: "I’m Guillermo Gamón, a photographer based between Frankfurt and Asunción. I enjoy documenting the places I visit, the people I meet and the everyday moments that catch my attention. My photography ranges from travel and street photography to portraits and architecture. This website is a collection of my work and the things I come across along the way."
  },
  journal: {
    text: "Stories, notes and photographs from along the way. Journal entries can be added here as the portfolio grows."
  },
  contact: {
    email: "guillegamon@gmail.com",
    instagram: "https://www.instagram.com/"


    All photographs on this website are protected by copyright. Reproduction or use without prior permission is prohibited.
  }
};
