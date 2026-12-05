// Вставьте полную ссылку на видео RuTube между кавычками.
const RUTUBE_URL = "https://rutube.ru/video/private/fca8ae1a14901ec4cf685993e289bfa1/?r=wd&p=OoIQVqrTSwGyp_XU0mWmzg";

// Вставьте телефон и ссылку на Telegram, когда они будут готовы.
const PHONE_URL = "";    // пример: "tel:+79990000000"
const TELEGRAM_URL = ""; // пример: "https://t.me/username"

document.querySelectorAll("[data-rutube]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!RUTUBE_URL) event.preventDefault();
    else {
      link.href = RUTUBE_URL;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
});

document.querySelectorAll(".contact-phone").forEach((phone) => {
  phone.addEventListener("click", (event) => {
    if (!PHONE_URL) event.preventDefault();
    else phone.href = PHONE_URL;
  });
});
document.querySelectorAll(".contact-telegram, [data-telegram]").forEach((telegram) => {
  telegram.addEventListener("click", (event) => {
    if (!TELEGRAM_URL) event.preventDefault();
    else {
      telegram.href = TELEGRAM_URL;
      telegram.target = "_blank";
      telegram.rel = "noopener noreferrer";
    }
  });
});
