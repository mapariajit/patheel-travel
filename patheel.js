"use strict";
(function () {
  const whatsappNumber = "918623893909";
  function openWhatsApp(message) {
    const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
    window.location.assign(url);
  }
  const leadForm = document.getElementById("leadForm");
  if (leadForm) {
    const requestedItinerary = new URLSearchParams(window.location.search).get("itinerary");
    const notesField = leadForm.elements.namedItem("notes");
    if (requestedItinerary && notesField) {
      const safeItinerary = requestedItinerary.replace(/[<>\r\n]/g, "").slice(0, 120);
      notesField.value = "Requested sample itinerary: " + safeItinerary + (notesField.value ? "\n" + notesField.value : "");
    }
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!leadForm.reportValidity()) return;
      const values = new FormData(leadForm);
      const lines = Array.from(values.entries()).map(function (entry) {
        return entry[0] + ": " + String(entry[1]).slice(0, 1000);
      });
      openWhatsApp("PATHEEL TRAVEL ENQUIRY\n" + lines.join("\n"));
    });
  }
  const partnerForm = document.getElementById("partnerForm");
  if (partnerForm) {
    partnerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!partnerForm.reportValidity()) return;
      const values = new FormData(partnerForm);
      const lines = Array.from(values.entries()).map(function (entry) {
        return entry[0].replace(/_/g, " ") + ": " + String(entry[1]).slice(0, 1000);
      });
      openWhatsApp("PATHEEL PARTNER APPLICATION\n" + lines.join("\n"));
    });
  }
})();