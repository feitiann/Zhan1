function openImage(src) {
  document.getElementById("imgModal").style.display = "block";
  document.getElementById("modalImage").src = src;
}
function closeImage() {
  document.getElementById("imgModal").style.display = "none";
}