const categoryData = [
  ["DJs", "dj", "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=85"],
  ["Bands", "band", "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85"],
  ["Singers", "singer", "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85"],
  ["Comedians", "comedian", "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=900&q=85"],
  ["Magicians", "magician", "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85"],
  ["Speakers", "speaker", "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85"],
  ["Children's Entertainers", "children-entertainer", "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85"],
  ["Circus Performers", "circus-performer", "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85"]
];

const talentData = [
  ["Calvin Harris", "DJs", "Scotland, United Kingdom", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"],
  ["David Guetta", "DJs", "Paris, France", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85"],
  ["Tiësto", "DJs", "Breda, Netherlands", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"],
  ["Marshmello", "DJs", "Pennsylvania, United States", "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85"],
  ["Deadmau5", "DJs", "Ontario, Canada", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85"],
  ["Coldplay", "Bands", "London, United Kingdom", "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85"],
  ["Maroon 5", "Bands", "California, United States", "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85"],
  ["Popovich Comedy Pet Theater", "Circus Performers", "Nevada, United States", "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85"],
  ["Spiegelworld", "Circus Performers", "Nevada, United States", "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85"]
];

const heroImages = [
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=2000&q=90"
];

const testimonials = [
  {
    text: "Sample 6 made it incredibly easy to find and book a DJ for our wedding. The whole process was smooth, and our DJ was absolutely amazing. Highly recommend!",
    name: "Emily R.",
    event: "Wedding Reception",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=85"
  },
  {
    text: "From the first quote to the last song, everything felt effortless. We found the perfect band and our guests are still talking about the night.",
    name: "Marcus T.",
    event: "Company Celebration",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=85"
  },
  {
    text: "A brilliant experience from start to finish. The comedian was a huge hit and the booking team made everything so easy.",
    name: "Sophie L.",
    event: "Milestone Birthday",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=85"
  }
];

let heroIndex = 0;
let testimonialIndex = 0;
let previousFocus = null;
let toastTimer;

const heroImage = document.querySelector("#hero-image");
const heroDots = document.querySelector("#hero-dots");
const categoryGrid = document.querySelector("#category-grid");
const talentGrid = document.querySelector("#talent-grid");
const quoteModal = document.querySelector("#quote-modal");

function showHeroSlide(index) {
  heroIndex = (index + heroImages.length) % heroImages.length;
  heroImage.style.opacity = "0";

  window.setTimeout(() => {
    heroImage.src = heroImages[heroIndex];
    heroImage.style.opacity = "1";
  }, 180);

  heroDots.querySelectorAll("button").forEach((dot, dotIndex) => {
    dot.setAttribute("aria-current", String(dotIndex === heroIndex));
  });
}

function renderHeroDots() {
  heroDots.innerHTML = heroImages.map((_, index) => `
    <button
      type="button"
      aria-label="Show hero slide ${index + 1}"
      aria-current="${index === heroIndex}"
      data-hero-slide="${index}"
    ></button>
  `).join("");
}

function renderCategories() {
  categoryGrid.innerHTML = categoryData.map(([name, slug, image]) => `
    <a class="category-card" href="#featured" data-search="${name}" data-slug="${slug}">
      <div class="category-image" style="background-image:url('${image}')"></div>
      <div class="category-info">
        <h3>${name}</h3>
        <p>Browse &amp; book</p>
      </div>
    </a>
  `).join("");
}

function renderTalent() {
  talentGrid.innerHTML = talentData.map(([name, category, location, image]) => `
    <a class="talent-card" href="#quote-modal" data-talent-category="${category}">
      <img class="talent-photo" src="${image}" alt="Generic profile placeholder for ${name}" loading="lazy">
      <div class="talent-info">
        <h3>${name}</h3>
        <p class="talent-category">${category}</p>
        <span class="talent-location">⌖ ${location}</span>
        <span class="talent-price">Price on request <span class="view-profile">View profile</span></span>
      </div>
    </a>
  `).join("");
}

function renderTestimonial() {
  const item = testimonials[testimonialIndex];
  const photo = document.querySelector("#testimonial-image");

  photo.style.opacity = "0.3";
  photo.onload = () => { photo.style.opacity = "1"; };
  photo.onerror = () => { photo.style.opacity = "1"; };
  photo.src = item.image;
  photo.alt = `Client portrait for ${item.name}`;

  document.querySelector("#testimonial-text").textContent = `“${item.text}”`;
  document.querySelector("#testimonial-name").textContent = item.name;
  document.querySelector("#testimonial-event").textContent = item.event;

  document.querySelector("#testimonial-dots").innerHTML =
    testimonials.map((_, index) => `
      <button
        type="button"
        aria-label="Show testimonial ${index + 1}"
        aria-current="${index === testimonialIndex}"
        data-testimonial="${index}"
      ></button>
    `).join("");
}

function openQuote() {
  previousFocus = document.activeElement;
  quoteModal.classList.add("is-open");
  quoteModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  quoteModal.querySelector("select").focus();
}

function closeQuote() {
  quoteModal.classList.remove("is-open");
  quoteModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

renderHeroDots();
renderCategories();
renderTalent();
renderTestimonial();
showHeroSlide(0);

document.addEventListener("click", event => {
  const heroDot = event.target.closest("[data-hero-slide]");
  if (heroDot) showHeroSlide(Number(heroDot.dataset.heroSlide));

  const testimonialDot = event.target.closest("[data-testimonial]");
  if (testimonialDot) {
    testimonialIndex = Number(testimonialDot.dataset.testimonial);
    renderTestimonial();
  }

  const searchLink = event.target.closest("[data-search]");
  if (searchLink) {
    document.querySelector("#search-input").value = searchLink.dataset.search;
  }

  const menuToggle = event.target.closest(".menu-toggle");
  if (menuToggle) {
    const menu = document.querySelector(".mobile-menu");
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (event.target.closest(".mobile-menu a")) {
    document.querySelector(".mobile-menu").classList.remove("is-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }

  const dropdownToggle = event.target.closest(".nav-dropdown-toggle");
  if (dropdownToggle) {
    const menu = document.querySelector(".nav-dropdown-menu");
    menu.hidden = !menu.hidden;
    dropdownToggle.setAttribute("aria-expanded", String(!menu.hidden));
  }

  const languageToggle = event.target.closest(".language-toggle");
  if (languageToggle) {
    const menu = document.querySelector(".language-menu");
    menu.hidden = !menu.hidden;
    languageToggle.setAttribute("aria-expanded", String(!menu.hidden));
  }

  const languageChoice = event.target.closest("[data-language]");
  if (languageChoice) {
    document.querySelector(".language-toggle").innerHTML =
      `${languageChoice.textContent.slice(0, 4)} <b>${languageChoice.dataset.language}</b>⌃`;
    document.querySelector(".language-menu").hidden = true;
    document.querySelector(".language-toggle").setAttribute("aria-expanded", "false");
  }

  if (event.target.closest("[data-open-quote]")) openQuote();
  if (event.target.closest("[data-close-quote]")) closeQuote();

  const talentCard = event.target.closest("[data-talent-category]");
  if (talentCard) {
    event.preventDefault();
    openQuote();
    quoteModal.querySelector("select").value = talentCard.dataset.talentCategory;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && quoteModal.classList.contains("is-open")) closeQuote();
});

document.querySelector("#talent-search").addEventListener("submit", event => {
  event.preventDefault();

  const query = document.querySelector("#search-input").value.trim().toLowerCase();
  if (!query) {
    document.querySelector("#search-input").focus();
    return;
  }

  const match = categoryData.find(([name]) => name.toLowerCase().includes(query));
  if (match) {
    document.querySelector("#categories").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const toast = document.querySelector("#toast");
  toast.textContent = `Tell us about your event and we’ll help find ${query}.`;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3500);
});

document.querySelector("#quote-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#form-success").hidden = false;
  event.currentTarget.hidden = true;
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => showHeroSlide(heroIndex + 1), 6500);
  window.setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonial();
  }, 6500);
}