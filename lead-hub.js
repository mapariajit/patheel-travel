"use strict";
(function () {
  const form = document.getElementById("hubLead");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const lines = Array.from(values.entries()).map(function (entry) {
      return entry[0] + ": " + String(entry[1]).slice(0, 700);
    });
    const message = "PATHEEL TRAVEL LEAD / ENQUIRY\n" + lines.join("\n");
    window.location.href = "https://wa.me/918623893909?text=" + encodeURIComponent(message);
  });
})();
