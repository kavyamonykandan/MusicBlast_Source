"use strict";

const storageKey = "musicblast.registration";
const availablePasses = ["General admission", "Front stage"];

function startCountdown(clock) {
  const start = Date.parse(clock.dataset.start);
  const units = ["days", "hours", "minutes", "seconds"].map((unit) =>
    clock.querySelector(`[data-unit="${unit}"]`)
  );

  function update() {
    const remaining = Math.max(0, Math.ceil((start - Date.now()) / 1000));
    const values = [
      Math.floor(remaining / 86400),
      Math.floor(remaining / 3600) % 24,
      Math.floor(remaining / 60) % 60,
      remaining % 60
    ];

    units.forEach((unit, index) => {
      const value = String(values[index]).padStart(2, "0");
      if (unit.textContent !== value) unit.textContent = value;
    });

    if (remaining === 0) {
      document.querySelector(".countdown-end").hidden = false;
    }
    return remaining;
  }

  if (update() > 0) {
    const timer = window.setInterval(() => {
      if (update() === 0) window.clearInterval(timer);
    }, 250);
  }
}

function setupRegistration(form) {
  const { name, email, pass } = form.elements;
  const fields = [name, email, pass];

  function validate(field) {
    const value = field.value.trim();
    let message = "";

    if (field === name && (value.length < 2 || !/\p{L}/u.test(value))) {
      message = "Enter a name with at least two characters and a letter.";
    }
    if (field === email && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(value))) {
      message = "Enter a valid email address, such as alex@example.com.";
    }
    if (field === pass && !availablePasses.includes(value)) {
      message = "Choose a pass type.";
    }
    if (field.validity.tooLong) {
      message = `Use at most ${field.maxLength} characters.`;
    }

    document.getElementById(`${field.id}-error`).textContent = message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    return !message;
  }

  form.noValidate = true;
  form.querySelector("button").disabled = false;
  fields.forEach((field) => {
    const event = field === pass ? "change" : "input";
    field.addEventListener(event, () => {
      if (field.hasAttribute("aria-invalid")) validate(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const code = crypto.getRandomValues(new Uint8Array(6));
    const reference = Array.from(code, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
    const registration = { name: name.value.trim(), pass: pass.value, reference: `MB-${reference}` };

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(registration));
    } catch {
      const status = form.querySelector(".form-status");
      status.textContent = "Enable browser storage and try again to create your demo pass.";
      status.hidden = false;
      return;
    }
    window.location.assign("confirmation.html");
  });
}

function showConfirmation() {
  let registration;
  try {
    registration = JSON.parse(sessionStorage.getItem(storageKey));
  } catch {
    return;
  }
  if (!registration || typeof registration.name !== "string" ||
      !availablePasses.includes(registration.pass) || !/^MB-[0-9A-F]{12}$/.test(registration.reference)) return;

  document.getElementById("guest-name").textContent = registration.name;
  document.getElementById("guest-pass").textContent = registration.pass;
  document.getElementById("guest-reference").textContent = registration.reference;
  document.getElementById("missing-content").hidden = true;
  document.getElementById("success-content").hidden = false;
  document.title = "Registration confirmed — MusicBlast";
}

const clock = document.querySelector(".clock");
const form = document.getElementById("registration-form");
if (clock) startCountdown(clock);
if (form) setupRegistration(form);
if (document.getElementById("ticket")) showConfirmation();
