/**
 * Optional delivery settings for the static mentorship form.
 * Leave both values empty to keep the copy-and-send confirmation flow.
 * Documented in README.md — do not hardcode a personal email here.
 */
const FORM_CONFIG = {
  formspreeEndpoint: "",
  teamEmail: "",
};

(function () {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const form = document.getElementById("mentorship-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmLead = document.getElementById("confirm-lead");
  const confirmSummary = document.getElementById("confirm-summary");
  const copyButton = document.getElementById("copy-summary");
  const resetButton = document.getElementById("reset-form");
  const copyStatus = document.getElementById("copy-status");
  const formStatus = document.getElementById("form-status");

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0) - 8;
      window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });

  document.querySelectorAll("[data-accordion] .accordion-trigger").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  function setError(id, message) {
    const error = document.getElementById(id);
    if (!error) return;
    if (message) {
      error.hidden = false;
      error.textContent = message;
    } else {
      error.hidden = true;
      error.textContent = "";
    }
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function selectedTopics() {
    return Array.from(form.querySelectorAll('input[name="topics"]:checked')).map(function (input) {
      return input.value;
    });
  }

  function validate() {
    const team = form.team.value.trim();
    const school = form.school.value.trim();
    const contactName = form.contactName.value.trim();
    const contactEmail = form.contactEmail.value.trim();
    const topics = selectedTopics();
    let valid = true;

    form.team.setAttribute("aria-invalid", team ? "false" : "true");
    setError("team-error", team ? "" : "Enter a team number or team name.");
    if (!team) valid = false;

    form.school.setAttribute("aria-invalid", school ? "false" : "true");
    setError("school-error", school ? "" : "Enter a school and city.");
    if (!school) valid = false;

    form.contactName.setAttribute("aria-invalid", contactName ? "false" : "true");
    setError("contact-name-error", contactName ? "" : "Enter a contact name.");
    if (!contactName) valid = false;

    const emailOk = isEmail(contactEmail);
    form.contactEmail.setAttribute("aria-invalid", emailOk ? "false" : "true");
    setError("contact-email-error", emailOk ? "" : "Enter a valid contact email.");
    if (!emailOk) valid = false;

    const topicsField = form.querySelector(".topics");
    if (topics.length === 0) {
      topicsField.classList.add("is-invalid");
      setError("topics-error", "Select at least one help topic.");
      valid = false;
    } else {
      topicsField.classList.remove("is-invalid");
      setError("topics-error", "");
    }

    return valid;
  }

  function buildSummary(data) {
    return [
      "FRC Team 5160 — Rookie Mentorship Request",
      "Team: " + data.team,
      "School / city: " + data.school,
      "Contact name: " + data.contactName,
      "Contact email: " + data.contactEmail,
      "Help topics: " + data.topics.join(", "),
      "Message / notes: " + (data.message || "(none)"),
    ].join("\n");
  }

  function showConfirmation(summary, deliveryNote) {
    confirmSummary.textContent = summary;
    confirmLead.textContent = deliveryNote;
    form.hidden = true;
    confirmCard.hidden = false;
    copyStatus.textContent = "";
    const top = confirmCard.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0) - 16;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  }

  async function deliver(data, summary) {
    if (FORM_CONFIG.formspreeEndpoint) {
      const response = await fetch(FORM_CONFIG.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          team: data.team,
          school: data.school,
          name: data.contactName,
          email: data.contactEmail,
          topics: data.topics.join(", "),
          message: data.message,
          summary: summary,
        }),
      });
      if (!response.ok) {
        throw new Error("Formspree request failed");
      }
      return "Your request was sent through the configured Formspree endpoint. Keep this summary for your records.";
    }

    if (FORM_CONFIG.teamEmail) {
      const mailto =
        "mailto:" +
        encodeURIComponent(FORM_CONFIG.teamEmail) +
        "?subject=" +
        encodeURIComponent("Rookie mentorship request from " + data.team) +
        "&body=" +
        encodeURIComponent(summary);
      window.location.href = mailto;
      return "Your email app should open with this summary. If it does not, copy the summary and send it to the team contact listed by your maintainer.";
    }

    return "This GitHub Pages site does not send email by itself. Copy the summary below and share it with Team 5160 on Instagram @5160chargers or another public channel you already use.";
  }

  if (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      formStatus.textContent = "";
      if (!validate()) {
        formStatus.textContent = "Please fix the highlighted fields and try again.";
        return;
      }

      const data = {
        team: form.team.value.trim(),
        school: form.school.value.trim(),
        contactName: form.contactName.value.trim(),
        contactEmail: form.contactEmail.value.trim(),
        topics: selectedTopics(),
        message: form.message.value.trim(),
      };
      const summary = buildSummary(data);

      try {
        formStatus.textContent = "Preparing your confirmation…";
        const note = await deliver(data, summary);
        showConfirmation(summary, note);
      } catch (error) {
        formStatus.textContent =
          "The optional Formspree delivery did not succeed. You can still copy a summary after a local confirmation, or try again later.";
        showConfirmation(
          summary,
          "Delivery through Formspree failed, but your request summary is ready to copy."
        );
      }
    });
  }

  if (copyButton) {
    copyButton.addEventListener("click", async function () {
      const text = confirmSummary.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyStatus.textContent = "Request summary copied to the clipboard.";
      } catch (error) {
        const range = document.createRange();
        range.selectNodeContents(confirmSummary);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copyStatus.textContent = "Clipboard access was blocked. The summary is selected so you can copy it manually.";
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      confirmCard.hidden = true;
      formStatus.textContent = "";
      copyStatus.textContent = "";
      form.querySelectorAll("[aria-invalid]").forEach(function (el) {
        el.setAttribute("aria-invalid", "false");
      });
      form.querySelector(".topics").classList.remove("is-invalid");
      ["team-error", "school-error", "contact-name-error", "contact-email-error", "topics-error"].forEach(function (id) {
        setError(id, "");
      });
    });
  }
})();
