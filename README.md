# Sehat Family Clinic

A responsive, mobile-friendly clinic website for Sehat Family Clinic in Gujranwala, built with plain HTML, CSS, and vanilla JavaScript. Patients can explore general, dental, and skin care services, view fees and clinic timings, and request an appointment on WhatsApp.

![Sehat Family Clinic — desktop view](screenshots/screenshots/desktop-1440px.png)

## Features

- Mobile-first responsive layout, from small phones to desktop
- General, Dental, and Skin service filters with accessible result announcements
- Services, fees, clinic information, and timings in clear, readable HTML text
- WhatsApp appointment booking links
- Lightweight by design: no frameworks, web fonts, icon libraries, or third-party scripts, so the page loads well on older phones and slow connections
- Accessibility touches: skip link, large touch areas, visible keyboard focus, and no hover-only information
- Optimized local WebP hero image, preloaded for the first screen

## Screenshots

| Mobile (360px) | Desktop (1440px) |
| --- | --- |
| ![Mobile view](screenshots/screenshots/mobile-360px.png) | ![Desktop view](screenshots/screenshots/desktop-1440px.png) |

## Technologies Used

- HTML5
- CSS3 (mobile-first, responsive)
- Vanilla JavaScript

## Project Structure

```text
sehat-family-clinic/
├── index.html        # Page structure and content
├── style.css         # Mobile-first responsive styling
├── script.js         # Accessible service category filters
├── assets/           # Optimized hero image (WebP)
├── screenshots/      # Mobile and desktop screenshots
├── README.txt        # Submission package notes
└── decision-note.txt # Performance and accessibility decisions
```

## How to Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/Aqsa-sohail-dev/sehat-family-clinic.git
   ```

2. Keep the folder structure intact.
3. Open `index.html` in your browser.

## Design Decisions

This page was kept deliberately lightweight because many patients may open it on an older phone or a slow mobile connection. The full reasoning is in [`decision-note.txt`](decision-note.txt).

> Note: Clinic contact details, fees, timings, and address should be confirmed by the clinic before public launch.

## Author

**Aqsa Sohail** — [github.com/Aqsa-sohail-dev](https://github.com/Aqsa-sohail-dev)
