// Fungsi membuka popup
function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

// Fungsi menutup popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Contoh: otomatis load popup dari file terpisah
function loadPopup() {
  fetch("popup.html")
    .then(res => res.text())
    .then(data => {
      document.body.insertAdjacentHTML("beforeend", data);
    });
}

window.onload = loadPopup;
