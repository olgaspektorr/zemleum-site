// Вставьте полную ссылку на видео RuTube между кавычками.
const RUTUBE_URL = "https://rutube.ru/video/private/fca8ae1a14901ec4cf685993e289bfa1/?r=wd&p=OoIQVqrTSwGyp_XU0mWmzg";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfBB5Wcsl2P25hMRNLXgcoRzLLyPSATfSWKoFMpNfQ-cy-W3w/formResponse";
const GOOGLE_FORM_FIELDS = {
  name: "entry.2103170480",
  phone: "entry.529032416",
  telegram: "entry.1550954391",
};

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

const leadDialog = document.querySelector("#lead-dialog");
document.querySelectorAll("[data-open-lead]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    leadDialog.showModal();
  });
});
document.querySelector("[data-close-lead]").addEventListener("click", () => leadDialog.close());

document.querySelectorAll("[data-lead-form]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = form.querySelector(".mobile-form-status, .lead-form-status");
    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = "Заполните все поля и подтвердите согласие.";
      return;
    }

    const submit = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    const payload = new URLSearchParams({
      [GOOGLE_FORM_FIELDS.name]: data.get("name").trim(),
      [GOOGLE_FORM_FIELDS.phone]: data.get("phone").trim(),
      [GOOGLE_FORM_FIELDS.telegram]: data.get("telegram").trim(),
    });

    submit.disabled = true;
    status.textContent = "Отправляем…";
    try {
      await fetch(GOOGLE_FORM_URL, { method: "POST", mode: "no-cors", body: payload });
      form.reset();
      status.textContent = "Заявка отправлена. Мы свяжемся с вами.";
    } catch (error) {
      status.textContent = "Не удалось отправить. Попробуйте ещё раз.";
    } finally {
      submit.disabled = false;
    }
  });
});
