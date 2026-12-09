# PATHEEL Website Security

## Current architecture
PATHEEL is a static website hosted on GitHub Pages. Enquiries are handed to WhatsApp by the visitor's browser. The site currently has no server-side customer database, login system, payment processing, or private API integration.

## Security measures in the repository
- Browser Content Security Policy restricts scripts to same-origin files and blocks plugins, frames and object embeds.
- Referrer policy limits cross-site referrer disclosure.
- Permissions Policy disables browser capabilities the site does not need.
- Form handlers are served as a same-origin JavaScript file; form values are length-limited before creating the WhatsApp message.
- A GitHub Actions static audit checks local references and rejects inline scripts and javascript: URLs.
- No third-party JavaScript libraries or runtime dependencies are currently required.

## Important hosting limitations
Meta policies are not a replacement for HTTP response headers. GitHub Pages does not provide arbitrary custom response headers for this static site. In particular, `X-Content-Type-Options`, `Strict-Transport-Security`, and a response-header `Content-Security-Policy` must be enforced by a hosting/CDN layer that supports them. The current meta CSP still allows inline styles because the pages use embedded CSS and style attributes.

## Operational guidance
- Never commit passwords, access tokens, Google credentials, Cashfree keys, private keys or customer exports.
- Keep GitHub account two-factor authentication enabled and grant repository access only to trusted collaborators.
- Review dependency and security alerts in GitHub. Avoid adding third-party scripts unless necessary and reviewed.
- Use Cashfree hosted checkout with server-side signature verification if payments are integrated later. Never put Cashfree secret keys in browser code.
- Do not collect identity documents, bank credentials or payment card details through the WhatsApp enquiry forms.
- Review partner applications and verify business registrations, permits, insurance and safety procedures before onboarding.

## Reporting
Please report suspected vulnerabilities privately using the GitHub Security Advisories link in `.well-known/security.txt`. Do not post sensitive vulnerability details in public issues.
