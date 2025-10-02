// Scroll ke section tertentu
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Simulasi kirim form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Pesan berhasil dikirim! Terima kasih sudah menghubungi saya.");
  this.reset();
});
