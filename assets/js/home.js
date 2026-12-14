const imageDialog = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");

window.openModal = source => {
  const imageUrl = new URL(source, window.location.href);
  if (imageUrl.origin !== window.location.origin) {
    throw new Error("Image previews must use a local site image.");
  }
  modalImage.src = imageUrl.href;
  modalImage.alt = "Enlarged event poster";
  imageDialog.showModal();
};

document.getElementById("closeImageModal").addEventListener("click", () => imageDialog.close());
