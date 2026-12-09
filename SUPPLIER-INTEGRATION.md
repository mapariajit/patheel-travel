# PATHEEL supplier integration status

Last updated: 2026-12-09

## Integration decision

### Viator — first priority (tours and activities)
- Start with Viator's Affiliate API Basic Access.
- Affiliate customers complete the transaction on Viator; PATHEEL can earn commission on qualifying referred bookings.
- Basic access is self-service after affiliate registration, subject to Viator's current partner qualification and terms.
- Full access / Full + Booking require approval and certification. Do not advertise real-time pricing as live until the approved API tier supports it and the integration has passed required checks.
- Official resources:
  - Affiliate API: https://partnerresources.viator.com/travel-commerce/affiliate/
  - Access levels: https://partnerresources.viator.com/travel-commerce/levels-of-access/
  - API technical documentation: https://docs.viator.com/partner-api/

### Tripgic — second priority (flights, hotels and other travel inventory)
- Request a written proposal and sandbox access before accepting fees or terms.
- Tripgic issues the API key, secret code and environment/base URL during onboarding.
- Keep all credentials on a private server; never put them in GitHub Pages JavaScript, HTML, or a public repository.
- Follow search -> validate -> booking flow. Do not retry booking/issue/cancel calls blindly.
- Official resources:
  - API access request: https://www.tripgic.com/apply.html
  - Developer documentation: https://developer.tripgic.com/docs
  - Getting started: https://developer.tripgic.com/docs/guides/getting-started
  - Support: support@tripgic.com

## Current implementation
- PATHEEL's public GitHub Pages website is static and has no server-side runtime.
- The itinerary catalogue is a planning showcase, not live inventory.
- Each sample itinerary now carries its selection into the PATHEEL WhatsApp enquiry.
- No supplier credentials have been issued or configured.
- No live supplier price, availability, booking or payment call is active.
- No supplier signup, contract, or paid activation has been submitted or accepted.

## Required before live supplier pricing
1. PATHEEL owner completes supplier registration and accepts applicable terms.
2. Supplier approves the account and issues API credentials/sandbox access.
3. Deploy a private backend (for example, a separately configured serverless service) with secrets stored as encrypted environment variables.
4. Implement provider-specific search, normalization, price revalidation, attribution/affiliate links and error handling.
5. Restrict CORS to the PATHEEL domain, rate-limit requests, validate inputs, redact secrets and personal data from logs.
6. Test with supplier sandbox; complete any required certification; only then enable production pricing.
7. Display supplier, currency, inclusions/exclusions, taxes/fees, availability and quote timestamp. Revalidate before the customer approves the final itinerary.

## Commercial safeguards
- Do not pay Tripgic activation or wallet fees without a written quote, refund policy, contract and explicit owner approval.
- Do not promise commission, inventory, or live pricing before supplier confirmation.
- Do not collect passport, card, or other sensitive traveller data in the public enquiry form or WhatsApp.
- PATHEEL's enquiry-first flow remains: enquiry -> supplier check -> owner-approved itinerary and price -> payment.
