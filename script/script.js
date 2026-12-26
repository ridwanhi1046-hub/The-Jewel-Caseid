/* ==========================================================
   THE JEWEL CASE ID - Landing Page
   Ganti nomor berikut dengan nomor WhatsApp bisnis Anda.
   Format: kode negara + nomor, tanpa tanda +, spasi, atau 0 awal.
   Contoh format Indonesia: 62812XXXXXXXX
   ========================================================== */
const WHATSAPP_NUMBER = "6287720826583";
const WHATSAPP_GREETING = "Halo The Jewel Case ID, saya ingin bertanya mengenai produk box dan display perhiasan.";

// Ganti nilai berikut dengan URL resmi toko jika tersedia.
// Tautan default adalah pencarian nama usaha, bukan profil resmi yang terverifikasi.
const STORE_LINKS = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`,
  maps: "https://www.google.com/maps/search/?api=1&query=The%20Jewel%20Case%20ID",
  shopee: "https://shopee.co.id/search?keyword=The%20Jewel%20Case%20ID",
  tokopedia: "https://www.tokopedia.com/search?st=product&q=The%20Jewel%20Case%20ID",
  tiktok: "https://www.tiktok.com/search/user?q=The%20Jewel%20Case%20ID",
};
document.querySelectorAll("[data-channel]").forEach((link) => {
  const destination = STORE_LINKS[link.dataset.channel];
  if (destination) link.href = destination;
});

// Tahun otomatis pada footer.
const yearElement = document.getElementById("currentYear");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Animasi masuk yang ringan dan tetap ramah untuk pengguna reduced motion.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Tutup menu mobile setelah pengunjung memilih tautan navigasi.
const navigation = document.getElementById("mainNavigation");
if (navigation && window.bootstrap) {
  navigation.querySelectorAll("a.nav-link, a.btn").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992) {
        const collapse = bootstrap.Collapse.getInstance(navigation) || new bootstrap.Collapse(navigation, { toggle: false });
        collapse.hide();
      }
    });
  });
}

// Tombol kategori mengisi pilihan produk pada formulir kontak.
document.querySelectorAll("[data-product]").forEach((link) => {
  link.addEventListener("click", () => {
    const productSelect = document.getElementById("productType");
    if (!productSelect) return;
    const requestedProduct = link.getAttribute("data-product");
    const matchingOption = Array.from(productSelect.options).find((option) => option.value === requestedProduct || option.textContent.trim() === requestedProduct);
    if (matchingOption) productSelect.value = matchingOption.value;
  });
});

// Formulir disusun menjadi pesan WhatsApp. Tidak menggunakan database.
const inquiryForm = document.getElementById("inquiryForm");
const formFeedback = document.getElementById("formFeedback");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!inquiryForm.checkValidity()) {
      inquiryForm.classList.add("was-validated");
      if (formFeedback) formFeedback.textContent = "Periksa kembali kolom yang wajib diisi.";
      return;
    }

    if (!/^62[0-9]{8,15}$/.test(WHATSAPP_NUMBER)) {
      if (formFeedback) {
        formFeedback.textContent = "Formulir siap digunakan. Pemilik website perlu mengisi WHATSAPP_NUMBER di assets/js/script.js agar pesan dapat diteruskan.";
      }
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const product = document.getElementById("productType").value;
    const message = document.getElementById("message").value.trim();
    const whatsappMessage = [
      WHATSAPP_GREETING,
      "",
      `Nama: ${name}`,
      `Nomor WhatsApp: ${phone}`,
      `Produk yang diminati: ${product}`,
      `Kebutuhan: ${message || "Belum ada catatan tambahan."}`
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (formFeedback) formFeedback.textContent = "Pesan telah disiapkan. Silakan lanjutkan pengiriman melalui WhatsApp.";
    inquiryForm.reset();
    inquiryForm.classList.remove("was-validated");
  });
}

