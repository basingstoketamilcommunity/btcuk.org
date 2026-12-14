const dialog = document.getElementById("testimonialModal");
const openDialogButton = document.getElementById("openModal");
const closeDialogButton = document.getElementById("closeTestimonialModal");
const testimonialContainer = document.getElementById("testimonial-carousel");

openDialogButton.addEventListener("click", () => dialog.showModal());
closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

async function loadTestimonials() {
  try {
    const response = await fetch("data/testimonials.json");
    if (!response.ok) throw new Error(`Testimonials request failed: ${response.status}`);
    const testimonials = await response.json();

    testimonials.filter(item => !item.isSample).forEach(item => {
      const card = document.createElement("article");
      card.className = "carousel-slide";
      card.setAttribute("role", "listitem");

      const message = document.createElement("p");
      message.textContent = item.message;
      const name = document.createElement("p");
      name.className = "font-bold mt-3";
      name.textContent = `— ${item.name}`;

      card.append(message, name);
      testimonialContainer.appendChild(card);
    });

    if (!testimonialContainer.childElementCount) {
      document.getElementById("testimonials-section").hidden = true;
    }
  } catch (error) {
    console.error("Could not load approved testimonials.", error);
    document.getElementById("testimonials-section").hidden = true;
  }
}

loadTestimonials();
