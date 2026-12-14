const galleryItems = [
  { type: "image", src: "assets/images/gallery/1.jpg", alt: "Basingstoke Tamil Community event" },
  { type: "video", src: "assets/videos/gallery/1.mp4", alt: "Video from a Basingstoke Tamil Community event" },
  { type: "image", src: "assets/images/gallery/2.jpg", alt: "Community gathering in Basingstoke" },
  { type: "video", src: "assets/videos/gallery/2.mp4", alt: "Video from a Basingstoke Tamil Community event" },
  { type: "image", src: "assets/images/gallery/3.jpg", alt: "Basingstoke Tamil Community celebration" },
  { type: "video", src: "assets/videos/gallery/3.mp4", alt: "Video from a Basingstoke Tamil Community event" },
  { type: "image", src: "assets/images/gallery/5.jpg", alt: "Tamil cultural celebration" },
  { type: "image", src: "assets/images/gallery/6.jpg", alt: "Community celebration in Basingstoke" },
  { type: "image", src: "assets/images/gallery/deepavali-2026.jpg", alt: "Basingstoke Tamil Community Deepavali 2026" }
];

const image = document.getElementById("galleryImage");
const video = document.getElementById("galleryVideo");
const status = document.getElementById("galleryStatus");
const emptyMessage = document.getElementById("galleryEmpty");
let currentIndex = 0;

function showItem(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  video.pause();
  video.removeAttribute("src");
  video.load();
  image.hidden = true;
  video.hidden = true;
  emptyMessage.hidden = true;

  if (item.type === "image") {
    image.src = item.src;
    image.alt = item.alt;
    image.hidden = false;
  } else {
    video.src = item.src;
    video.setAttribute("aria-label", item.alt);
    video.hidden = false;
  }

  status.textContent = `${currentIndex + 1} of ${galleryItems.length}`;
}

document.getElementById("galleryPrevious").addEventListener("click", () => showItem(currentIndex - 1));
document.getElementById("galleryNext").addEventListener("click", () => showItem(currentIndex + 1));
image.addEventListener("error", () => {
  image.hidden = true;
  emptyMessage.textContent = "This gallery image is temporarily unavailable.";
  emptyMessage.hidden = false;
});
video.addEventListener("error", () => {
  video.hidden = true;
  emptyMessage.textContent = "This gallery video is temporarily unavailable.";
  emptyMessage.hidden = false;
});

showItem(currentIndex);
