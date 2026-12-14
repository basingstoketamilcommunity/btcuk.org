document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("data/content.json");
    if (!response.ok) throw new Error(`Content request failed: ${response.status}`);
    const data = await response.json();

    const trusteesPreview = document.getElementById("trusteesPreview");
    if (trusteesPreview) {
      data.trustees.forEach(trustee => {
        const card = document.createElement("article");
        card.className = "min-w-[250px] rounded-3xl bg-gradient-to-br from-amber-200 via-amber-100 to-yellow-50 p-6 text-center shadow-lg transition hover:scale-105";
        card.append(
          createTrusteeImage(trustee, "w-32 h-32 mx-auto rounded-full mb-4 object-cover border-4 border-amber-300"),
          createTextElement("h3", trustee.name, "text-xl font-bold text-red-800"),
          createTextElement("p", trustee.role, "text-sm text-gray-700")
        );
        trusteesPreview.appendChild(card);
      });
    }

    const trusteesGrid = document.getElementById("trusteesGrid");
    if (trusteesGrid) {
      data.trustees.forEach(trustee => {
        const card = document.createElement("article");
        card.className = "bg-white p-4 rounded shadow text-center";
        const imageFrame = document.createElement("div");
        imageFrame.className = "h-40 w-full bg-gray-100 flex items-center justify-center rounded mb-2 overflow-hidden";
        imageFrame.appendChild(createTrusteeImage(trustee, "max-h-full max-w-full object-contain"));
        card.append(
          imageFrame,
          createTextElement("h2", trustee.name, "font-bold"),
          createTextElement("p", trustee.role, "text-sm")
        );
        trusteesGrid.appendChild(card);
      });
    }

    const eventContainers = [
      document.getElementById("eventsScroll"),
      document.getElementById("eventsGrid")
    ].filter(Boolean);

    eventContainers.forEach(container => {
      data.events.forEach(event => container.appendChild(createEventCard(event)));
    });
  } catch (error) {
    console.error("Community content could not be loaded.", error);
  }

  const preview = document.getElementById("trusteesPreview");
  document.getElementById("scrollLeft")?.addEventListener("click", () => {
    preview?.scrollBy({ left: -300, behavior: "smooth" });
  });
  document.getElementById("scrollRight")?.addEventListener("click", () => {
    preview?.scrollBy({ left: 300, behavior: "smooth" });
  });
});

function createTextElement(tag, value, className = "") {
  const element = document.createElement(tag);
  element.textContent = value;
  element.className = className;
  return element;
}

function createTrusteeImage(trustee, className) {
  const image = document.createElement("img");
  image.src = safeLocalPath(trustee.photo);
  image.alt = `${trustee.name}, ${trustee.role}`;
  image.className = className;
  image.width = 128;
  image.height = 128;
  image.loading = "lazy";
  image.decoding = "async";
  return image;
}

function createEventCard(event) {
  const card = document.createElement("article");
  card.className = "bg-white p-4 rounded shadow";

  const image = document.createElement("img");
  image.src = safeLocalPath(event.poster);
  image.alt = `${event.title} poster`;
  image.className = "h-40 w-full object-cover rounded mb-2 cursor-zoom-in";
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("click", () => openModal(image.src));

  card.append(
    image,
    createTextElement("h2", event.title, "font-bold"),
    createTextElement("p", event.date)
  );

  if (event.registration) {
    const url = new URL(event.registration);
    if (url.protocol !== "https:") throw new Error("Registration links must use HTTPS.");
    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "mt-2 inline-block bg-red-900 text-amber-100 px-4 py-2 rounded hover:bg-red-800";
    link.textContent = "Register (opens in a new tab)";
    card.appendChild(link);
  }

  return card;
}

function safeLocalPath(value) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error("A local image path is required.");
  }
  const url = new URL(value, window.location.href);
  if (url.origin !== window.location.origin) {
    throw new Error("Content images must be hosted on the community website.");
  }
  return url.href;
}
