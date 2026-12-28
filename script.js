document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");

  if (orderForm) {
    orderForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const button = orderForm.querySelector("button");
      button.disabled = true;
      button.textContent = "Yuborilmoqda...";

      const formData = new FormData(orderForm);
      const data = Object.fromEntries(formData.entries());

      try {
        const response = await fetch("/api/order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Xatolik yuz berdi");
        }

        formStatus.textContent = "Buyurtmangiz muvaffaqiyatli yuborildi!";
        formStatus.style.color = "#5bd49a";
        orderForm.reset();

      } catch (error) {
        formStatus.textContent = error.message || "Yuborishda xatolik!";
        formStatus.style.color = "#ff6470";

      } finally {
        button.disabled = false;
        button.textContent = "Buyurtma yuborish";
      }
    });
  }

});