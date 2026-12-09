# PATHEEL — Travel enquiry website

A responsive, static travel enquiry website for PATHEEL.

## Current enquiry flow
- Visitors submit trip details on the website.
- The form opens WhatsApp to **+91 86238 93909** with the enquiry pre-filled.
- The customer must tap Send in WhatsApp.
- PATHEEL reviews the enquiry, proposes an itinerary and price, and confirms only after customer approval.
- No payment is collected by this website.

## Publish free with GitHub Pages
1. Open **Settings** in this repository.
2. Open **Pages** under the Code and automation section.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then Save.
5. Wait for GitHub Pages to finish publishing. The URL will be:
   https://mapariajit.github.io/patheel-travel/

## Important integrations not yet connected
- Google Sheets: this version does not write leads to your spreadsheet. Enquiries arrive through WhatsApp.
- Cashfree: not connected. Add payment only after itinerary and price approval, using Cashfree's hosted checkout and secure server-side verification. Never put Cashfree secret keys in browser code or this repository.

## Files
- `index.html`: complete static website.
