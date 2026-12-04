# LiveAuction – Premium Real-Time Auction Marketplace

### *The Art of Winning.*

---

## 1. Project Overview

**LiveAuction** is a luxury, responsive Single Page Application (SPA) real-time auction marketplace built with **HTML5, CSS3, and Vanilla JavaScript**. Designed with a **Luxury Crimson × Obsidian** aesthetic, it delivers an international auction house experience featuring live bidding floors, real-time countdown timers, interactive analytics, simulated multi-bidder activity, live chat, notifications, and an administrative control panel.

> **Important Note on Architecture:** LiveAuction is a **frontend-only application** that uses **simulated real-time activity and browser `localStorage`** for persistence. It does not connect to a backend database or provide production-grade authentication or genuine multi-user WebSocket synchronization.

---

## 2. Internship Details

- **Company:** Data Alcott Systems
- **Internship Domain:** Web Development
- **Internship Type:** Free Online Web Development Internship
- **Task ID:** `WD-AUC-004`
- **Student Code:** `DAS-AUC-004`
- **Internship Task Submission Link:** [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

---

## 3. Project Objectives

1. Design and build a commercial-grade luxury auction marketplace UI using pure HTML5, CSS3, and Vanilla JavaScript.
2. Implement a responsive 13-view Single Page Application (SPA) with Dark Mode (default) and Light Mode.
3. Build an interactive **Live Auction Room** with bid validation, quick-bid increments, live countdown timers, automatic winner declaration, and persistent bid history.
4. Provide simulated Bidder & Admin workflows, live event chat, notifications, and Chart.js analytics with CSV export and print support.

---

## 4. Technologies Used

- **Core:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (ES6+)
- **Typography:** Google Fonts (`Playfair Display`, `Inter`, `Space Grotesk`)
- **Icons:** Lucide Icons
- **Data Visualization:** Chart.js 4
- **Persistence:** Browser `localStorage`

---

## 5. Main Features

- **Dashboard Overview:** Personalized hero banner, featured live lot, 4 key KPI cards, Chart.js performance chart, recent bidding feed, popular categories, and trending/upcoming lots.
- **Explore Auctions:** Global search, 8 luxury categories, status filters (Live, Ending Soon, Upcoming, Completed), and price/bid sorting.
- **Live Auction Room (Flagship):** Product gallery & specs, animated LIVE indicator, D/H/M/S countdown timer, custom & quick-bid buttons (`+₹100`, `+₹500`, `+₹1,000`, `+₹5,000`), bid validation, instant highest-bidder updates, audience reactions, embedded live chat, and auto-completion at zero.
- **Auction Schedule:** Filterable timeline of ongoing, upcoming, and completed auctions by status and date.
- **Bidder Dashboard & Won Items:** Track active bids, winning/outbid positions, participation stats, and acquired items.
- **Simulated Auth:** Bidder Registration with full validation & duplicate email prevention, plus Login with one-click **Demo Bidder** and **Demo Admin** access.
- **Live Chat & Notification Center:** Persistent community chat with emoji reactions, unread notification badges, and toast alerts.
- **Admin Panel:** Create, edit, delete (with confirmation), pause/start, extend (`+1h`), and finish lots, plus view registered bidders.
- **Reports & Analytics:** Revenue, completion rate, Chart.js visualizations, CSV export, and browser print support.

---

## 6. Project Folder Structure

```text
live-auction-portal/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── assets/
    ├── images/
    │   ├── rolex-watch.jpg
    │   ├── luxury-car.jpg
    │   ├── artwork.jpg
    │   ├── smartphone.jpg
    │   ├── laptop.jpg
    │   ├── antique-vase.jpg
    │   ├── furniture.jpg
    │   └── collectibles.jpg
    └── icons/
        └── logo.svg
```

---

## 7. Installation & Running Locally

No build tools, Node.js, or backend servers are required.

1. Clone or download the repository:
   ```bash
   git clone <GITHUB_REPOSITORY_URL>
   cd live-auction-portal
   ```
2. Run locally using any static server (recommended) or open `index.html` directly:
   ```bash
   # Using Python
   python -m http.server 8080
   ```
   Then open `http://localhost:8080` in your browser.

---

## 8. GitHub Pages Deployment Instructions

1. Push the `live-auction-portal` contents to a GitHub repository.
2. Go to **Repository Settings → Pages**.
3. Under **Source**, select `Deploy from a branch`, choose `main` (root `/`), and click **Save**.
4. Your live site will be published at `https://<username>.github.io/<repo-name>/`.

---

## 9. Screenshots & Project Links

- **Screenshots:** *(Add screenshots of Dashboard, Live Auction Room, Explore, and Reports here)*
- **GitHub Repository:** [https://github.com/deytiyas01-td/live-auction-portal](https://github.com/deytiyas01-td/live-auction-portal)
- **Live Website:** [https://live-auction-portal.vercel.app](https://live-auction-portal.vercel.app)
- **Internship Submission Portal:** [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)
