function openPopupFromUrl() {
  const wallPopup = document.getElementById("wall-popup");

  if (
    wallPopup &&
    window.location.hash === "#wall-popup" &&
    !wallPopup.open
  ) {
    wallPopup.showModal();
  }
}

openPopupFromUrl();

window.addEventListener("hashchange", openPopupFromUrl);