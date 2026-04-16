const revealEls = document.querySelectorAll(".reveal");
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".category-btn");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -10% 0px",
  }
);

revealEls.forEach((el) => revealObserver.observe(el));

function updateGallery(filter) {
  galleryItems.forEach((item) => {
    const category = item.dataset.category;
    const shouldShow = filter === "all" || category === filter;
    item.classList.toggle("is-hidden", !shouldShow);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    updateGallery(button.dataset.filter);
  });
});

const heroImage = document.querySelector(".hero-media img");
const contactImage = document.querySelector(".contact-media img");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (heroImage) {
    heroImage.style.transform = `scale(1.05) translateY(${y * 0.015}px)`;
  }
  if (contactImage) {
    const offset = Math.max(0, y - document.body.clientHeight * 0.45);
    contactImage.style.transform = `scale(1.05) translateY(${offset * 0.01}px)`;
  }
});
