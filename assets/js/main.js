document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".badge-filter");
  const events = document.querySelectorAll(".event-card-item");

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      filters.forEach((f) => f.classList.remove("active"));
      filter.classList.add("active");

      const category = filter.getAttribute("data-category");

      events.forEach((event) => {
        const eventCategory = event.getAttribute("data-category");

        if (category === "all" || eventCategory === category) {
          event.style.display = "block";
        } else {
          event.style.display = "none";
        }
      });
    });
  });
});

