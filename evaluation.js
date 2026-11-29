"use strict";
const assessment = window.MG_EVALUATION;
const form = document.querySelector("#evaluation-form");
const pending = document.querySelector("#evaluation-pending");
const status = document.querySelector("#evaluation-status");
const field = document.querySelector("#password");
const button = form.querySelector("button");
const fromBase64 = value => Uint8Array.from(atob(value), char => char.charCodeAt(0));
if (assessment && window.crypto?.subtle) {
  pending.hidden = true;
  form.hidden = false;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = "Vérification…";
    try {
      const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(field.value), "PBKDF2", false, ["deriveKey"]);
      const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: fromBase64(assessment.salt), iterations: assessment.iterations, hash: "SHA-256" },
        material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]
      );
      const plain = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: fromBase64(assessment.iv) }, key, fromBase64(assessment.data)
      );
      const url = new URL(new TextDecoder().decode(plain));
      if (url.protocol !== "https:") throw new Error("Invalid evaluation URL");
      field.value = "";
      status.textContent = "Ouverture de l’évaluation…";
      location.assign(url.href);
    } catch {
      status.textContent = "Mot de passe incorrect. Réessaie avec le code donné par le formateur.";
      field.select();
    } finally {
      button.disabled = false;
    }
  });
} else if (assessment) {
  pending.textContent = "Ouvre ce site en HTTPS pour accéder à l’évaluation.";
}
