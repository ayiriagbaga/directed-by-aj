// Mobile navigation
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Open gallery photos
const lightbox = document.querySelector("#lightbox");
const largePhoto = document.querySelector("#large-photo");

document.querySelectorAll(".photo").forEach(button => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    largePhoto.src = image.src;
    largePhoto.alt = image.alt;
    lightbox.showModal();
  });
});

document.querySelector("#close-lightbox").addEventListener("click", () => {
  lightbox.close();
});

// Add AJ's business details when available
const email = "directedbyaj0@gmail.com";
const whatsapp = "447443010513";
 // Country code and digits only

if (email) {
  const emailLink = document.querySelector("#email-link");
  emailLink.href = `mailto:${email}`;
  emailLink.hidden = false;
}

if (whatsapp) {
  const whatsappLink = document.querySelector("#whatsapp-link");
  whatsappLink.href = `https://wa.me/${whatsapp}`;
  whatsappLink.hidden = false;
}

if (email || whatsapp) {
  document.querySelector("#contact-note").hidden = true;
}

// Copyright year
document.querySelector("#year").textContent = new Date().getFullYear();