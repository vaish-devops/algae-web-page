// Welcome popup
window.onload = function () {
  alert("🌿 Welcome to Algae Explorer!\nExplore the secrets of water plants.");
};

// Show or hide more info
function showMoreInfo() {
  const moreText = document.getElementById("more");
  moreText.classList.toggle("hidden");
}
