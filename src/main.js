import { siteConfig } from "../site.config.js";

const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const townList = document.querySelector("[data-town-list]");
const form = document.querySelector("[data-quote-form]");
const formError = document.querySelector("[data-form-error]");
const formNote = document.querySelector("[data-form-note]");
const successPanel = document.querySelector("[data-quote-success]");
const successCopy = document.querySelector("[data-success-copy]");
const successSummary = document.querySelector("[data-success-summary]");
const mailtoLink = document.querySelector("[data-mailto-link]");
const resetButton = document.querySelector("[data-reset-form]");
const dateInput = form?.querySelector('input[name="preferredDate"]');

function setNavOpen(open) {
  if (!navToggle || !nav) return;
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle?.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") !== "true";
  setNavOpen(open);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

if (townList) {
  townList.innerHTML = siteConfig.nearbyTowns
    .map((town) => `<li>${town}</li>`)
    .join("");
}

if (dateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

if (formNote && siteConfig.form.endpoint) {
  formNote.textContent =
    "We’ll use these details to follow up about your quote request.";
}

function digits(value) {
  return value.replace(/\D/g, "");
}

function readForm(formEl) {
  const data = new FormData(formEl);
  return {
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    email: String(data.get("email") || "").trim(),
    zip: String(data.get("zip") || "").trim(),
    description: String(data.get("description") || "").trim(),
    preferredDate: String(data.get("preferredDate") || "").trim(),
    company: String(data.get("company") || "").trim(),
  };
}

function validate(values) {
  if (values.company) return "Unable to send this request.";
  if (values.name.length < 2) return "Please enter your name.";
  if (digits(values.phone).length < 10) {
    return "Please enter a phone number with at least 10 digits.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return "Please enter a valid email address.";
  }
  if (!/^\d{5}(-\d{4})?$/.test(values.zip)) {
    return "Please enter a 5-digit ZIP code.";
  }
  if (values.description.length < 10) {
    return "Please describe the items you need hauled.";
  }
  if (values.preferredDate && dateInput?.min && values.preferredDate < dateInput.min) {
    return "Please choose today or a future date.";
  }
  return "";
}

function summaryHtml(values) {
  const rows = [
    ["Name", values.name],
    ["Phone", values.phone],
    ["Email", values.email],
    ["ZIP", values.zip],
    ["Items", values.description],
    ["Preferred date", values.preferredDate || "No date selected"],
  ];
  return rows
    .map(
      ([label, value]) =>
        `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`
    )
    .join("");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildMailto(values) {
  const subject = `Quote request from ${values.name} (${values.zip})`;
  const body = [
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `ZIP: ${values.zip}`,
    `Preferred date: ${values.preferredDate || "No date selected"}`,
    "",
    "Items:",
    values.description,
  ].join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function showError(message) {
  if (!formError) return;
  formError.hidden = !message;
  formError.textContent = message;
}

function showSuccess(values, delivered) {
  if (!form || !successPanel) return;
  form.hidden = true;
  successPanel.hidden = false;
  if (successSummary) successSummary.innerHTML = summaryHtml(values);
  if (mailtoLink) mailtoLink.href = buildMailto(values);

  if (delivered) {
    if (successCopy) {
      successCopy.textContent =
        "Thanks — your quote request was sent. We’ll follow up using the contact details you shared.";
    }
    if (mailtoLink) mailtoLink.hidden = true;
  } else {
    if (successCopy) {
      successCopy.textContent =
        "Your details are ready, but this website is not connected to an email or form service yet. Nothing was delivered automatically. Email the request or call so the business can receive it.";
    }
    if (mailtoLink) mailtoLink.hidden = false;
  }

  successPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = readForm(form);
  const error = validate(values);
  showError(error);
  if (error) return;

  const endpoint = siteConfig.form.endpoint.trim();
  if (!endpoint) {
    showSuccess(values, false);
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        phone: values.phone,
        email: values.email,
        zip: values.zip,
        description: values.description,
        preferredDate: values.preferredDate,
      }),
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    showSuccess(values, true);
  } catch {
    showError(
      "The form could not send automatically. Please call or email instead, or try again."
    );
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Send quote request";
    }
  }
});

resetButton?.addEventListener("click", () => {
  form?.reset();
  if (form) form.hidden = false;
  if (successPanel) successPanel.hidden = true;
  showError("");
  form?.scrollIntoView({ behavior: "smooth", block: "start" });
});
