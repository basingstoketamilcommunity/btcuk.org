const posterDialog = document.getElementById("pongalPosterDialog");
const posterImage = document.getElementById("pongalPosterZoomImage");
const posterZoomReset = document.getElementById("posterZoomReset");
let posterZoom = 1;

function setPosterZoom(zoom) {
  posterZoom = Math.min(3, Math.max(0.5, zoom));
  posterImage.style.transform = `scale(${posterZoom})`;
  posterZoomReset.textContent = `${Math.round(posterZoom * 100)}%`;
}

document.getElementById("openPongalPoster").addEventListener("click", () => {
  setPosterZoom(1);
  posterDialog.showModal();
});
document.getElementById("posterZoomIn").addEventListener("click", () => setPosterZoom(posterZoom + 0.25));
document.getElementById("posterZoomOut").addEventListener("click", () => setPosterZoom(posterZoom - 0.25));
posterZoomReset.addEventListener("click", () => setPosterZoom(1));
document.getElementById("closePongalPoster").addEventListener("click", () => posterDialog.close());
posterDialog.addEventListener("click", event => {
  if (event.target === posterDialog) posterDialog.close();
});
