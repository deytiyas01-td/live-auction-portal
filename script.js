/* ==========================================================================
   LiveAuction — Application Logic & State Management
   Tagline: The Art of Winning.
   Company: Data Alcott Systems | Task ID: WD-AUC-004
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STORAGE KEYS & APPLICATION STATE
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    AUCTIONS: 'la_auctions_v2',
    BIDS: 'la_bids_v2',
    USERS: 'la_users_v2',
    SESSION: 'la_session_v2',
    CHAT: 'la_chat_v2',
    NOTIFS: 'la_notifs_v2',
    THEME: 'la_theme_v1',
    SIM: 'la_sim_enabled_v1'
  };

  const state = {
    auctions: [],
    bids: [],
    users: [],
    session: null,
    chatMessages: [],
    notifications: [],
    currentView: 'dashboard',
    activeRoomId: null,
    simEnabled: true,
    charts: {
      dashPerf: null,
      repDaily: null,
      repRevenue: null
    },
    confirmCallback: null
  };

  /* ------------------------------------------------------------------------
     2. INITIAL SAMPLE DATA
     ------------------------------------------------------------------------ */
  function createDefaultData() {
    const now = Date.now();
    const hour = 3600 * 1000;

    const auctions = [
      {
        id: 'AUC-101',
        title: 'Rolex Cosmograph Daytona 18k Rose Gold',
        category: 'Luxury Watches',
        description: 'An unworn 2024 Rolex Cosmograph Daytona in 18k Everose gold featuring a black Cerachrom bezel, Oysterflex bracelet, and complete box & papers.',
        image: 'assets/images/rolex-watch.jpg',
        gallery: ['assets/images/rolex-watch.jpg'],
        startingPrice: 2450000,
        currentBid: 2890000,
        minimumIncrement: 5000,
        startTime: now - 4 * hour,
        endTime: now + 2.5 * hour,
        status: 'live',
        bidCount: 3,
        participants: 3,
        highestBidder: 'vikram_horology',
        specs: { Reference: '126515LN', Movement: 'Calibre 4131 Automatic', Case: '40mm 18k Everose Gold', Condition: 'Mint / Unworn' }
      },
      {
        id: 'AUC-102',
        title: 'Porsche 911 GT3 Touring (992) Collector Spec',
        category: 'Automobiles',
        description: 'Track-bred naturally aspirated 4.0L flat-six paired with a 6-speed GT Sport manual transmission. Finished in Agate Grey Metallic with PCCB ceramic brakes.',
        image: 'assets/images/luxury-car.jpg',
        gallery: ['assets/images/luxury-car.jpg'],
        startingPrice: 18500000,
        currentBid: 21400000,
        minimumIncrement: 5000,
        startTime: now - 6 * hour,
        endTime: now + 5.2 * hour,
        status: 'live',
        bidCount: 2,
        participants: 2,
        highestBidder: 'rohan_motorsport',
        specs: { Engine: '4.0L Flat-6 NA (502 hp)', Mileage: '1,420 km', Transmission: '6-Speed Manual', Year: '2024' }
      },
      {
        id: 'AUC-103',
        title: 'Abstract Crimson Horizon — Original Oil on Canvas',
        category: 'Fine Art',
        description: 'Large-format museum-grade impasto oil painting by contemporary artist Elena Vance. Signed, dated, and accompanied by a gallery certificate of authenticity.',
        image: 'assets/images/artwork.jpg',
        gallery: ['assets/images/artwork.jpg'],
        startingPrice: 320000,
        currentBid: 415000,
        minimumIncrement: 1000,
        startTime: now - 2 * hour,
        endTime: now + 0.8 * hour,
        status: 'live',
        bidCount: 2,
        participants: 2,
        highestBidder: 'meera_curator',
        specs: { Medium: 'Oil on Belgian Linen', Dimensions: '150 x 120 cm', Provenance: 'Gallery Vance Zurich', Framed: 'Obsidian Floating Frame' }
      },
      {
        id: 'AUC-104',
        title: 'Ming-Style Imperial Cobalt Porcelain Vase',
        category: 'Antiques',
        description: 'Exquisitely hand-painted cobalt blue and white dragon motif porcelain baluster vase with kiln provenance documentation and custom silk presentation box.',
        image: 'assets/images/antique-vase.jpg',
        gallery: ['assets/images/antique-vase.jpg'],
        startingPrice: 480000,
        currentBid: 560000,
        minimumIncrement: 1000,
        startTime: now - 10 * hour,
        endTime: now + 18 * hour,
        status: 'live',
        bidCount: 1,
        participants: 1,
        highestBidder: 'aarav_collector',
        specs: { Era: 'Late 19th Century Revival', Height: '44 cm', Material: 'High-Fired Kaolin Porcelain', Condition: 'Museum Grade' }
      },
      {
        id: 'AUC-105',
        title: 'Custom Titanium Flagship Smartphone — Founder Edition',
        category: 'Technology',
        description: 'Limited numbered 1 of 50 aerospace-grade brushed titanium smartphone with sapphire glass back and 1TB encrypted storage.',
        image: 'assets/images/smartphone.jpg',
        gallery: ['assets/images/smartphone.jpg'],
        startingPrice: 145000,
        currentBid: 168000,
        minimumIncrement: 500,
        startTime: now + 6 * hour,
        endTime: now + 30 * hour,
        status: 'upcoming',
        bidCount: 0,
        participants: 0,
        highestBidder: 'No bids yet',
        specs: { Edition: 'No. 07 / 50', Chassis: 'Grade 5 Titanium', Storage: '1TB NVMe', Warranty: '3-Year Concierge' }
      },
      {
        id: 'AUC-106',
        title: 'Studio Workstation Pro M3 Max — Obsidian Bespoke',
        category: 'Technology',
        description: 'Factory-sealed bespoke anodized obsidian workstation configured with 128GB unified memory and 4TB SSD for creative directors.',
        image: 'assets/images/laptop.jpg',
        gallery: ['assets/images/laptop.jpg'],
        startingPrice: 280000,
        currentBid: 280000,
        minimumIncrement: 1000,
        startTime: now + 12 * hour,
        endTime: now + 48 * hour,
        status: 'upcoming',
        bidCount: 0,
        participants: 0,
        highestBidder: 'No bids yet',
        specs: { Processor: '16-Core Neural Pro', Memory: '128GB Unified', Display: '16.2" Liquid XDR', Status: 'Sealed' }
      },
      {
        id: 'AUC-107',
        title: 'Mid-Century Emerald Velvet Chesterfield Sofa',
        category: 'Furniture',
        description: 'Hand-tufted Italian velvet salon sofa crafted on solid kiln-dried walnut legs with brass ferrules. Ideal centerpiece for a luxury penthouse.',
        image: 'assets/images/furniture.jpg',
        gallery: ['assets/images/furniture.jpg'],
        startingPrice: 190000,
        currentBid: 245000,
        minimumIncrement: 1000,
        startTime: now - 48 * hour,
        endTime: now - 2 * hour,
        status: 'completed',
        bidCount: 1,
        participants: 1,
        highestBidder: 'ananya_interiors',
        specs: { Upholstery: 'Milanese Silk Velvet', Frame: 'Solid American Walnut', Width: '228 cm', Origin: 'Milan, Italy' }
      },
      {
        id: 'AUC-108',
        title: 'Rare Heritage Fountain Pen & Wax Seal Collector Set',
        category: 'Collectibles',
        description: 'Numbered archival collector set featuring an 18k solid gold nib fountain pen, hand-carved obsidian seal, and signed monograph.',
        image: 'assets/images/collectibles.jpg',
        gallery: ['assets/images/collectibles.jpg'],
        startingPrice: 75000,
        currentBid: 98500,
        minimumIncrement: 500,
        startTime: now - 5 * hour,
        endTime: now + 9 * hour,
        status: 'live',
        bidCount: 1,
        participants: 1,
        highestBidder: 'kabir_archive',
        specs: { Nib: '18k Solid Gold Medium', Material: 'Ebonite & Vermeil', Edition: 'Limited 100 pcs', Packaging: 'Mahogany Chest' }
      }
    ];

    const bids = [
      { id: 'BID-901', auctionId: 'AUC-101', auctionTitle: auctions[0].title, bidder: 'vikram_horology', amount: 2890000, time: now - 12 * 60000 },
      { id: 'BID-901b', auctionId: 'AUC-101', auctionTitle: auctions[0].title, bidder: 'aarav_collector', amount: 2780000, time: now - 28 * 60000 },
      { id: 'BID-901c', auctionId: 'AUC-101', auctionTitle: auctions[0].title, bidder: 'meera_curator', amount: 2620000, time: now - 44 * 60000 },
      { id: 'BID-902', auctionId: 'AUC-102', auctionTitle: auctions[1].title, bidder: 'rohan_motorsport', amount: 21400000, time: now - 24 * 60000 },
      { id: 'BID-902b', auctionId: 'AUC-102', auctionTitle: auctions[1].title, bidder: 'vikram_horology', amount: 20500000, time: now - 48 * 60000 },
      { id: 'BID-903', auctionId: 'AUC-103', auctionTitle: auctions[2].title, bidder: 'meera_curator', amount: 415000, time: now - 35 * 60000 },
      { id: 'BID-903b', auctionId: 'AUC-103', auctionTitle: auctions[2].title, bidder: 'kabir_archive', amount: 390000, time: now - 52 * 60000 },
      { id: 'BID-904', auctionId: 'AUC-104', auctionTitle: auctions[3].title, bidder: 'aarav_collector', amount: 560000, time: now - 50 * 60000 },
      { id: 'BID-905', auctionId: 'AUC-108', auctionTitle: auctions[7].title, bidder: 'kabir_archive', amount: 98500, time: now - 65 * 60000 },
      { id: 'BID-906', auctionId: 'AUC-107', auctionTitle: auctions[6].title, bidder: 'ananya_interiors', amount: 245000, time: now - 180 * 60000 }
    ];

    const users = [
      {
        id: 'USR-1',
        fullName: 'Aarav Sharma',
        username: 'aarav_collector',
        email: 'bidder@liveauction.demo',
        phone: '+91 98765 43210',
        password: 'password123',
        address: '42 Marine Drive, Mumbai 400020',
        role: 'bidder'
      },
      {
        id: 'USR-2',
        fullName: 'Elena Vance (Admin)',
        username: 'admin_elena',
        email: 'admin@liveauction.demo',
        phone: '+91 98111 22334',
        password: 'admin123',
        address: 'Data Alcott Systems HQ, Bengaluru',
        role: 'admin'
      },
      {
        id: 'USR-3',
        fullName: 'Vikram Mehta',
        username: 'vikram_horology',
        email: 'vikram@collector.demo',
        phone: '+91 98220 11445',
        password: 'password123',
        address: '14 Banjara Hills, Hyderabad',
        role: 'bidder'
      },
      {
        id: 'USR-4',
        fullName: 'Meera Kapoor',
        username: 'meera_curator',
        email: 'meera@gallery.demo',
        phone: '+91 98330 55667',
        password: 'password123',
        address: '88 Lutyens Estate, New Delhi',
        role: 'bidder'
      },
      {
        id: 'USR-5',
        fullName: 'Rohan Malhotra',
        username: 'rohan_motorsport',
        email: 'rohan@motorsport.demo',
        phone: '+91 98440 77889',
        password: 'password123',
        address: '12 Koregaon Park, Pune',
        role: 'bidder'
      }
    ];

    const chatMessages = [
      { id: 'MSG-1', sender: 'vikram_horology', text: 'That Rose Gold Daytona dial condition is extraordinary.', time: now - 18 * 60000 },
      { id: 'MSG-2', sender: 'meera_curator', text: 'Watching the Crimson Horizon oil canvas closely—under 1 hour left! 🔥', time: now - 9 * 60000 },
      { id: 'MSG-3', sender: 'rohan_motorsport', text: 'Best 992 GT3 spec I have seen on LiveAuction this quarter. 💎', time: now - 4 * 60000 }
    ];

    const notifications = [
      { id: 'NTF-1', type: 'starting', title: 'Auction Starting Soon', message: 'Custom Titanium Flagship Smartphone opens for bidding in 6 hours.', time: now - 30 * 60000, read: false },
      { id: 'NTF-2', type: 'ending', title: 'Auction Ending Soon', message: 'Abstract Crimson Horizon closes in less than 1 hour!', time: now - 15 * 60000, read: false },
      { id: 'NTF-3', type: 'completed', title: 'Auction Completed', message: 'Mid-Century Emerald Velvet Chesterfield Sofa sold to ananya_interiors.', time: now - 120 * 60000, read: true }
    ];

    return { auctions, bids, users, chatMessages, notifications };
  }

  /* ------------------------------------------------------------------------
     3. LOCALSTORAGE MANAGEMENT
     ------------------------------------------------------------------------ */
  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (err) {
      console.warn(`Recovered corrupted localStorage for ${key}:`, err);
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Failed saving ${key}:`, err);
    }
  }

  function loadAllData() {
    const defaults = createDefaultData();
    const storedAuctions = safeReadStorage(STORAGE_KEYS.AUCTIONS, null);
    if (!Array.isArray(storedAuctions) || storedAuctions.length === 0) {
      state.auctions = defaults.auctions;
      state.bids = defaults.bids;
      state.users = defaults.users;
      state.chatMessages = defaults.chatMessages;
      state.notifications = defaults.notifications;
      persistAllData();
    } else {
      state.auctions = storedAuctions;
      state.bids = safeReadStorage(STORAGE_KEYS.BIDS, defaults.bids);
      state.users = safeReadStorage(STORAGE_KEYS.USERS, defaults.users);
      state.chatMessages = safeReadStorage(STORAGE_KEYS.CHAT, defaults.chatMessages);
      state.notifications = safeReadStorage(STORAGE_KEYS.NOTIFS, defaults.notifications);
    }
    state.session = safeReadStorage(STORAGE_KEYS.SESSION, null);
    state.simEnabled = safeReadStorage(STORAGE_KEYS.SIM, true);
    const firstLive = state.auctions.find(a => a.status === 'live') || state.auctions[0];
    state.activeRoomId = firstLive ? firstLive.id : null;
  }

  function persistAllData() {
    safeWriteStorage(STORAGE_KEYS.AUCTIONS, state.auctions);
    safeWriteStorage(STORAGE_KEYS.BIDS, state.bids);
    safeWriteStorage(STORAGE_KEYS.USERS, state.users);
    safeWriteStorage(STORAGE_KEYS.CHAT, state.chatMessages);
    safeWriteStorage(STORAGE_KEYS.NOTIFS, state.notifications);
  }

  /* ------------------------------------------------------------------------
     4. FORMATTING & HELPERS
     ------------------------------------------------------------------------ */
  function formatCurrency(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function formatTimeAgo(ts) {
    const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function formatShortCountdown(endTime) {
    const diff = endTime - Date.now();
    if (diff <= 0) return 'Ended';
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (d > 0) return `${d}d ${h}h ${m}m`;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function getActiveUserHandle() {
    return state.session ? state.session.username : 'Guest_Bidder';
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     5. TOAST & NOTIFICATION SYSTEM
     ------------------------------------------------------------------------ */
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      setTimeout(() => toast.remove(), 250);
    }, 3600);
  }

  function addNotification(type, title, message) {
    const item = {
      id: 'NTF-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      type,
      title,
      message,
      time: Date.now(),
      read: false
    };
    state.notifications.unshift(item);
    if (state.notifications.length > 50) state.notifications.pop();
    safeWriteStorage(STORAGE_KEYS.NOTIFS, state.notifications);
    updateUnreadBadges();
    if (state.currentView === 'notifications') renderNotifications();
  }

  function updateUnreadBadges() {
    const unread = state.notifications.filter(n => !n.read).length;
    const sideBadge = document.getElementById('sidebar-unread-badge');
    const topBadge = document.getElementById('topbar-unread-badge');
    [sideBadge, topBadge].forEach(el => {
      if (!el) return;
      el.textContent = unread;
      el.classList.toggle('hidden', unread === 0);
    });
  }

  /* ------------------------------------------------------------------------
     6. THEME SWITCHING
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    const icon = document.getElementById('theme-icon');
    const label = document.getElementById('settings-theme-label');
    if (icon) icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    if (label) label.textContent = theme === 'dark' ? 'Dark Mode (Default)' : 'Light Mode';
    refreshIcons();
    if (state.currentView === 'dashboard') renderDashboardChart();
    if (state.currentView === 'reports') renderReportsCharts();
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  /* ------------------------------------------------------------------------
     7. NAVIGATION & VIEW ROUTING
     ------------------------------------------------------------------------ */
  function navigateTo(viewName, options = {}) {
    const section = document.getElementById(`view-${viewName}`);
    if (!section) return;

    document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
    section.classList.add('active');

    document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    state.currentView = viewName;
    closeMobileSidebar();
    document.getElementById('profile-dropdown-menu')?.classList.add('hidden');

    if (options.auctionId) {
      state.activeRoomId = options.auctionId;
    }

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCurrentView() {
    updateTopbarStatus();
    switch (state.currentView) {
      case 'dashboard': renderDashboard(); break;
      case 'explore': renderExplore(); break;
      case 'live-room': renderLiveRoom(); break;
      case 'schedule': renderSchedule(); break;
      case 'my-bids': renderMyBids(); break;
      case 'won-items': renderWonItems(); break;
      case 'live-chat': renderGlobalChat(); break;
      case 'notifications': renderNotifications(); break;
      case 'admin': renderAdminPanel(); break;
      case 'reports': renderReports(); break;
      case 'settings': renderSettings(); break;
      default: break;
    }
    refreshIcons();
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('open');
  }

  function updateTopbarStatus() {
    const liveCount = state.auctions.filter(a => a.status === 'live').length;
    const pillText = document.getElementById('live-count-text');
    if (pillText) pillText.textContent = `${liveCount} Live Now`;
  }

  /* ------------------------------------------------------------------------
     8. AUCTION CARD TEMPLATE & DETAIL MODAL
     ------------------------------------------------------------------------ */
  function buildAuctionCardHTML(auction) {
    const statusLabel = auction.status === 'live' ? 'LIVE' : auction.status.toUpperCase();
    const timerText = auction.status === 'completed'
      ? 'Closed'
      : auction.status === 'upcoming'
        ? `Starts ${formatShortCountdown(auction.startTime)}`
        : formatShortCountdown(auction.endTime);

    return `
      <article class="auction-card" data-auction-id="${auction.id}">
        <div class="card-media">
          <img src="${escapeHTML(auction.image)}" alt="${escapeHTML(auction.title)}" loading="lazy" />
          <span class="status-pill ${auction.status}">
            ${auction.status === 'live' ? '<span class="pulse-dot"></span>' : ''} ${statusLabel}
          </span>
          <span class="card-bid-count">${auction.bidCount} bids</span>
        </div>
        <div class="card-body">
          <span class="card-category">${escapeHTML(auction.category)}</span>
          <h3 class="card-title">${escapeHTML(auction.title)}</h3>
          <div class="card-pricing">
            <div>
              <span class="card-price-label">${auction.bidCount > 0 ? 'Current Highest Bid' : 'Starting Price'}</span>
              <strong class="card-price-val">${formatCurrency(auction.currentBid)}</strong>
            </div>
            <div style="text-align:right">
              <span class="card-price-label">Start</span>
              <span class="card-start-val">${formatCurrency(auction.startingPrice)}</span>
            </div>
          </div>
          <div class="card-footer-row">
            <span class="card-timer" data-countdown-id="${auction.id}">
              <i data-lucide="clock"></i> ${timerText}
            </span>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-sm btn-outline" data-action="view-details" data-id="${auction.id}">Details</button>
              <button class="btn btn-sm btn-primary" data-action="enter-room" data-id="${auction.id}">
                ${auction.status === 'live' ? 'Bid Now' : 'View Room'}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function openAuctionDetailModal(auctionId) {
    const a = state.auctions.find(x => x.id === auctionId);
    if (!a) return;
    const body = document.getElementById('detail-modal-body');
    const specsHTML = Object.entries(a.specs || {}).map(([k, v]) => `
      <div class="spec-item"><span>${escapeHTML(k)}</span><strong>${escapeHTML(v)}</strong></div>
    `).join('');

    body.innerHTML = `
      <div style="display:grid; grid-template-columns: 1fr 1.1fr; gap:20px; align-items:start;">
        <img src="${escapeHTML(a.image)}" alt="${escapeHTML(a.title)}" style="width:100%; height:260px; object-fit:cover; border-radius:12px;" />
        <div>
          <span class="badge badge-gold">${escapeHTML(a.category)}</span>
          <h2 style="margin:8px 0;">${escapeHTML(a.title)}</h2>
          <p class="text-muted" style="font-size:0.9rem; margin-bottom:14px;">${escapeHTML(a.description)}</p>
          <div style="display:flex; gap:20px; margin-bottom:14px;">
            <div><small class="text-muted">Current Bid</small><div style="font-size:1.35rem; font-weight:700; color:var(--gold); font-family:var(--font-num);">${formatCurrency(a.currentBid)}</div></div>
            <div><small class="text-muted">Leading Bidder</small><div style="font-weight:600;">${escapeHTML(a.highestBidder)}</div></div>
          </div>
          <div class="specs-grid" style="margin-bottom:16px;">${specsHTML}</div>
          <button class="btn btn-primary btn-block" data-action="enter-room" data-id="${a.id}">Enter Live Auction Room</button>
        </div>
      </div>
    `;
    document.getElementById('detail-modal').classList.remove('hidden');
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     9. DASHBOARD RENDERING
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const userDisplay = state.session ? state.session.fullName.split(' ')[0] : 'Collector';
    const heroNameEl = document.getElementById('hero-user-name');
    if (heroNameEl) heroNameEl.textContent = userDisplay;

    const liveAuctions = state.auctions.filter(a => a.status === 'live');
    const featured = liveAuctions[0] || state.auctions[0];

    const heroLotEl = document.getElementById('hero-featured-lot');
    if (heroLotEl && featured) {
      heroLotEl.innerHTML = `
        <img src="${escapeHTML(featured.image)}" alt="${escapeHTML(featured.title)}" />
        <div class="hero-lot-meta">
          <span class="badge badge-crimson">Featured Live Lot</span>
          <h4>${escapeHTML(featured.title)}</h4>
          <div class="hero-lot-price">${formatCurrency(featured.currentBid)}</div>
          <button class="btn btn-sm btn-primary" data-action="enter-room" data-id="${featured.id}">Join Floor</button>
        </div>
      `;
    }

    const totalBids = state.auctions.reduce((s, a) => s + a.bidCount, 0);
    const totalValue = state.auctions.reduce((s, a) => s + a.currentBid, 0);

    document.getElementById('stat-active-auctions').textContent = liveAuctions.length;
    document.getElementById('stat-registered-bidders').textContent = state.users.length;
    document.getElementById('stat-total-bids').textContent = totalBids;
    document.getElementById('stat-total-value').textContent = formatCurrency(totalValue);

    document.getElementById('dash-featured-grid').innerHTML = liveAuctions.slice(0, 4).map(buildAuctionCardHTML).join('') ||
      '<div class="empty-state"><h3>No Live Auctions</h3><p>Check the schedule for upcoming lots.</p></div>';

    const upcoming = state.auctions.filter(a => a.status === 'upcoming');
    document.getElementById('dash-upcoming-grid').innerHTML = upcoming.slice(0, 4).map(buildAuctionCardHTML).join('') ||
      '<div class="empty-state"><h3>No Upcoming Auctions</h3><p>All scheduled lots are currently active.</p></div>';

    // Recent Activity
    const actEl = document.getElementById('dash-recent-activity');
    actEl.innerHTML = state.bids.slice(0, 6).map(b => `
      <div class="activity-item">
        <div>
          <strong>${escapeHTML(b.bidder)}</strong>
          <div class="text-muted" style="font-size:0.75rem;">${escapeHTML(b.auctionTitle)} · ${formatTimeAgo(b.time)}</div>
        </div>
        <span class="activity-amount">${formatCurrency(b.amount)}</span>
      </div>
    `).join('');

    // Categories
    const categories = [
      { name: 'Luxury Watches', icon: 'watch' },
      { name: 'Automobiles', icon: 'car' },
      { name: 'Technology', icon: 'cpu' },
      { name: 'Fine Art', icon: 'palette' },
      { name: 'Antiques', icon: 'landmark' },
      { name: 'Collectibles', icon: 'gem' },
      { name: 'Furniture', icon: 'armchair' },
      { name: 'Luxury Accessories', icon: 'sparkles' }
    ];
    document.getElementById('dash-categories-grid').innerHTML = categories.map(c => {
      const count = state.auctions.filter(a => a.category === c.name).length;
      return `
        <div class="category-tile" data-cat-jump="${c.name}">
          <i data-lucide="${c.icon}"></i>
          <div>
            <strong style="display:block; font-size:0.9rem;">${c.name}</strong>
            <span class="text-muted" style="font-size:0.76rem;">${count} Lots</span>
          </div>
        </div>
      `;
    }).join('');

    // Trending, Recently Added, Top Value
    const byBids = [...state.auctions].sort((a, b) => b.bidCount - a.bidCount).slice(0, 3);
    const byRecent = [...state.auctions].slice(-3).reverse();
    const byValue = [...state.auctions].sort((a, b) => b.currentBid - a.currentBid).slice(0, 3);

    const renderCompact = list => list.map(a => `
      <div class="compact-lot-item" data-action="enter-room" data-id="${a.id}">
        <img src="${escapeHTML(a.image)}" alt="${escapeHTML(a.title)}" />
        <div class="compact-lot-info">
          <strong>${escapeHTML(a.title)}</strong>
          <span>${formatCurrency(a.currentBid)} · ${a.bidCount} bids</span>
        </div>
      </div>
    `).join('');

    document.getElementById('dash-trending-list').innerHTML = renderCompact(byBids);
    document.getElementById('dash-recent-added-list').innerHTML = renderCompact(byRecent);
    document.getElementById('dash-top-products-list').innerHTML = renderCompact(byValue);

    renderDashboardChart();
  }

  function renderDashboardChart() {
    const canvas = document.getElementById('dashPerformanceChart');
    if (!canvas || !window.Chart) return;
    if (state.charts.dashPerf) state.charts.dashPerf.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const textColor = isDark ? '#A1A1AA' : '#52525B';
    const gridColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';

    state.charts.dashPerf = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Daily Bids',
          data: [18, 26, 22, 35, 42, 58, state.bids.length + 45],
          borderColor: '#DC2626',
          backgroundColor: 'rgba(220, 38, 38, 0.16)',
          fill: true,
          tension: 0.35,
          pointBackgroundColor: '#D6B36A',
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { color: gridColor }, beginAtZero: true }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. EXPLORE AUCTIONS & FILTERING
     ------------------------------------------------------------------------ */
  function renderExplore() {
    const search = (document.getElementById('explore-search')?.value || '').trim().toLowerCase();
    const category = document.getElementById('explore-category')?.value || 'all';
    const status = document.getElementById('explore-status')?.value || 'all';
    const sort = document.getElementById('explore-sort')?.value || 'ending-soon';

    let list = state.auctions.filter(a => {
      const matchSearch = !search || a.title.toLowerCase().includes(search) || a.category.toLowerCase().includes(search) || a.description.toLowerCase().includes(search);
      const matchCat = category === 'all' || a.category === category;
      let matchStatus = true;
      if (status === 'ending-soon') {
        matchStatus = a.status === 'live' && (a.endTime - Date.now()) < 24 * 3600 * 1000;
      } else if (status !== 'all') {
        matchStatus = a.status === status;
      }
      return matchSearch && matchCat && matchStatus;
    });

    list.sort((a, b) => {
      if (sort === 'price-desc') return b.currentBid - a.currentBid;
      if (sort === 'price-asc') return a.currentBid - b.currentBid;
      if (sort === 'bids-desc') return b.bidCount - a.bidCount;
      return a.endTime - b.endTime;
    });

    document.getElementById('explore-results-count').textContent = `${list.length} Lot${list.length === 1 ? '' : 's'}`;
    const grid = document.getElementById('explore-grid');
    grid.innerHTML = list.length
      ? list.map(buildAuctionCardHTML).join('')
      : `<div class="empty-state"><i data-lucide="search-x"></i><h3>No Matching Auctions</h3><p>Try clearing your filters or searching another luxury category.</p></div>`;
  }

  /* ------------------------------------------------------------------------
     11. LIVE AUCTION ROOM (HIGHEST PRIORITY)
     ------------------------------------------------------------------------ */
  function renderLiveRoom() {
    const selector = document.getElementById('live-lot-selector');
    if (selector) {
      selector.innerHTML = state.auctions.map(a =>
        `<option value="${a.id}" ${a.id === state.activeRoomId ? 'selected' : ''}>${escapeHTML(a.title)} (${a.status.toUpperCase()})</option>`
      ).join('');
    }

    const auction = state.auctions.find(a => a.id === state.activeRoomId) || state.auctions[0];
    if (!auction) return;
    state.activeRoomId = auction.id;

    document.getElementById('live-main-img').src = auction.image;
    document.getElementById('live-main-img').alt = auction.title;
    document.getElementById('live-category-badge').textContent = auction.category;
    document.getElementById('live-lot-id').textContent = `LOT #${auction.id}`;
    document.getElementById('live-title').textContent = auction.title;
    document.getElementById('live-description').textContent = auction.description;

    // Gallery thumbnails
    const gallery = auction.gallery && auction.gallery.length ? auction.gallery : [auction.image];
    document.getElementById('live-gallery-thumbs').innerHTML = gallery.map((img, i) => `
      <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-gallery-src="${escapeHTML(img)}">
        <img src="${escapeHTML(img)}" alt="Thumbnail ${i + 1}" />
      </div>
    `).join('');

    // Specs
    document.getElementById('live-specs-grid').innerHTML = Object.entries(auction.specs || {}).map(([k, v]) => `
      <div class="spec-item"><span>${escapeHTML(k)}</span><strong>${escapeHTML(v)}</strong></div>
    `).join('');

    // Status & Pricing
    const statusBadge = document.getElementById('live-room-status-badge');
    statusBadge.className = `status-pill ${auction.status}`;
    statusBadge.innerHTML = auction.status === 'live'
      ? '<span class="pulse-dot"></span> LIVE'
      : auction.status.toUpperCase();

    document.getElementById('live-participants').textContent = auction.participants;
    document.getElementById('live-current-bid').textContent = formatCurrency(auction.currentBid);
    document.getElementById('live-starting-price').textContent = formatCurrency(auction.startingPrice);
    document.getElementById('live-min-increment').textContent = formatCurrency(auction.minimumIncrement);
    document.getElementById('live-bid-count').textContent = auction.bidCount;
    document.getElementById('live-highest-bidder').textContent = auction.highestBidder;

    const minAcceptable = auction.bidCount === 0
      ? auction.startingPrice
      : auction.currentBid + auction.minimumIncrement;

    document.getElementById('live-min-acceptable').textContent = formatCurrency(minAcceptable);
    const bidInput = document.getElementById('bid-amount-input');
    if (bidInput) {
      bidInput.value = minAcceptable;
      bidInput.min = minAcceptable;
    }

    const isLeading = auction.highestBidder === getActiveUserHandle();
    document.getElementById('live-you-leading-badge').classList.toggle('hidden', !isLeading);

    const winnerBanner = document.getElementById('live-winner-banner');
    const controlsArea = document.getElementById('bid-controls-area');
    if (auction.status === 'completed') {
      winnerBanner.classList.remove('hidden');
      document.getElementById('live-winner-text').textContent =
        auction.bidCount > 0
          ? `Winner: ${auction.highestBidder} at ${formatCurrency(auction.currentBid)}`
          : 'Closed with no bids.';
      controlsArea.classList.add('hidden');
    } else if (auction.status !== 'live') {
      winnerBanner.classList.add('hidden');
      controlsArea.classList.add('hidden');
    } else {
      winnerBanner.classList.add('hidden');
      controlsArea.classList.remove('hidden');
    }

    updateLiveRoomCountdown();
    renderRoomBidHistory(auction.id);
    renderRoomChat();
  }

  function renderRoomBidHistory(auctionId) {
    const lotBids = state.bids.filter(b => b.auctionId === auctionId);
    document.getElementById('room-history-count').textContent = `${lotBids.length} Bids`;
    const listEl = document.getElementById('live-bid-history');
    if (!lotBids.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:24px;"><p>No bids placed yet. Be the first to open this lot!</p></div>';
      return;
    }
    listEl.innerHTML = lotBids.map((b, idx) => `
      <div class="bid-history-row ${idx === 0 ? 'top-bid' : ''}">
        <div>
          <strong>${escapeHTML(b.bidder)}</strong>
          <div class="text-muted" style="font-size:0.75rem;">${formatTimeAgo(b.time)}</div>
        </div>
        <span class="activity-amount">${formatCurrency(b.amount)}</span>
      </div>
    `).join('');
  }

  function placeBid(rawAmount) {
    const auction = state.auctions.find(a => a.id === state.activeRoomId);
    if (!auction) return;

    if (auction.status !== 'live') {
      showToast('Bidding is closed for this lot.', 'error');
      return;
    }

    const amount = Number(rawAmount);
    const minAcceptable = auction.bidCount === 0
      ? auction.startingPrice
      : auction.currentBid + auction.minimumIncrement;

    if (!Number.isFinite(amount) || amount <= 0) {
      showToast('Please enter a valid positive bid amount.', 'error');
      return;
    }

    if (amount < minAcceptable) {
      showToast(`Bid must be at least ${formatCurrency(minAcceptable)}.`, 'error');
      return;
    }

    const prevLeader = auction.highestBidder;
    const bidderHandle = getActiveUserHandle();

    // Update auction
    const userHasBidBefore = state.bids.some(b => b.auctionId === auction.id && b.bidder === bidderHandle);
    if (!userHasBidBefore) auction.participants += 1;

    auction.currentBid = amount;
    auction.highestBidder = bidderHandle;
    auction.bidCount += 1;

    state.bids.unshift({
      id: 'BID-' + Date.now(),
      auctionId: auction.id,
      auctionTitle: auction.title,
      bidder: bidderHandle,
      amount,
      time: Date.now()
    });

    persistAllData();
    showToast(`Bid of ${formatCurrency(amount)} placed successfully!`, 'success');
    addNotification('bid', 'Successful Bid Placed', `You placed ${formatCurrency(amount)} on ${auction.title}.`);

    if (prevLeader && prevLeader !== 'No bids yet' && prevLeader !== bidderHandle) {
      // Simulated outbid event logged
      console.info(`Previous leader ${prevLeader} was outbid on ${auction.id}`);
    }

    renderLiveRoom();
  }

  /* ------------------------------------------------------------------------
     12. COUNTDOWN TIMER & LIVE SIMULATION ENGINE
     ------------------------------------------------------------------------ */
  function updateLiveRoomCountdown() {
    const auction = state.auctions.find(a => a.id === state.activeRoomId);
    if (!auction) return;
    const diff = Math.max(0, auction.endTime - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, '0');
    };
    set('cd-days', d);
    set('cd-hours', h);
    set('cd-mins', m);
    set('cd-secs', s);
  }

  function tickCountdowns() {
    const now = Date.now();
    let changed = false;

    state.auctions.forEach(a => {
      if (a.status === 'upcoming' && now >= a.startTime) {
        a.status = 'live';
        changed = true;
        addNotification('starting', 'Auction Now Live!', `${a.title} has opened for live bidding.`);
      }
      if (a.status === 'live' && now >= a.endTime) {
        a.status = 'completed';
        changed = true;
        const winMsg = a.bidCount > 0
          ? `${a.highestBidder} won ${a.title} at ${formatCurrency(a.currentBid)}!`
          : `${a.title} closed with no bids.`;
        addNotification(
          a.highestBidder === getActiveUserHandle() ? 'won' : 'completed',
          a.highestBidder === getActiveUserHandle() ? 'Congratulations, You Won!' : 'Auction Completed',
          winMsg
        );
        showToast(winMsg, 'info');
      }
    });

    if (changed) {
      persistAllData();
      renderCurrentView();
    }

    // Update visible card countdowns
    document.querySelectorAll('[data-countdown-id]').forEach(el => {
      const a = state.auctions.find(x => x.id === el.dataset.countdownId);
      if (!a) return;
      if (a.status === 'completed') el.innerHTML = '<i data-lucide="clock"></i> Closed';
      else if (a.status === 'upcoming') el.innerHTML = `<i data-lucide="clock"></i> Starts ${formatShortCountdown(a.startTime)}`;
      else el.innerHTML = `<i data-lucide="clock"></i> ${formatShortCountdown(a.endTime)}`;
    });

    if (state.currentView === 'live-room') {
      updateLiveRoomCountdown();
    }
  }

  function runSimulatedActivity() {
    if (!state.simEnabled) return;
    const liveLots = state.auctions.filter(a => a.status === 'live');
    if (!liveLots.length) return;

    // 45% chance to simulate a competing bid
    if (Math.random() < 0.45) {
      const lot = liveLots[Math.floor(Math.random() * liveLots.length)];
      const bots = ['vikram_horology', 'meera_curator', 'rohan_motorsport', 'kabir_archive', 'zoya_luxe'];
      const bot = bots[Math.floor(Math.random() * bots.length)];
      const myHandle = getActiveUserHandle();

      if (lot.highestBidder !== bot) {
        const wasMeLeading = lot.highestBidder === myHandle;
        const newBid = lot.currentBid + lot.minimumIncrement;
        lot.currentBid = newBid;
        lot.highestBidder = bot;
        lot.bidCount += 1;

        state.bids.unshift({
          id: 'BID-' + Date.now(),
          auctionId: lot.id,
          auctionTitle: lot.title,
          bidder: bot,
          amount: newBid,
          time: Date.now()
        });

        persistAllData();

        if (wasMeLeading) {
          showToast(`You've been outbid on ${lot.title}!`, 'error');
          addNotification('outbid', "You've Been Outbid!", `${bot} bid ${formatCurrency(newBid)} on ${lot.title}.`);
        }

        if (state.currentView === 'live-room' && state.activeRoomId === lot.id) {
          renderLiveRoom();
        } else if (state.currentView === 'dashboard') {
          renderDashboard();
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     13. AUCTION SCHEDULE
     ------------------------------------------------------------------------ */
  let activeScheduleStatus = 'all';

  function renderSchedule() {
    const dateFilter = document.getElementById('schedule-date-filter')?.value || '';
    const list = state.auctions.filter(a => {
      const matchStatus = activeScheduleStatus === 'all' || a.status === activeScheduleStatus;
      let matchDate = true;
      if (dateFilter) {
        const startStr = new Date(a.startTime).toISOString().slice(0, 10);
        const endStr = new Date(a.endTime).toISOString().slice(0, 10);
        matchDate = startStr === dateFilter || endStr === dateFilter;
      }
      return matchStatus && matchDate;
    });

    const container = document.getElementById('schedule-list');
    if (!list.length) {
      container.innerHTML = '<div class="empty-state"><h3>No Scheduled Lots</h3><p>No auctions match the selected date or status.</p></div>';
      return;
    }

    container.innerHTML = list.map(a => `
      <div class="schedule-card">
        <img src="${escapeHTML(a.image)}" alt="${escapeHTML(a.title)}" />
        <div>
          <span class="badge ${a.status === 'live' ? 'badge-crimson' : a.status === 'upcoming' ? 'badge-gold' : 'badge-neutral'}">${a.status.toUpperCase()}</span>
          <h3 style="margin:6px 0 4px;">${escapeHTML(a.title)}</h3>
          <p class="text-muted" style="font-size:0.84rem;">
            Start: ${new Date(a.startTime).toLocaleString('en-IN')} · End: ${new Date(a.endTime).toLocaleString('en-IN')}
          </p>
          <p style="font-size:0.86rem; margin-top:4px;">Starting Price: <strong class="text-gold">${formatCurrency(a.startingPrice)}</strong></p>
        </div>
        <div style="text-align:right; display:flex; flex-direction:column; gap:8px; align-items:flex-end;">
          <span class="card-timer" data-countdown-id="${a.id}"><i data-lucide="clock"></i> ${formatShortCountdown(a.endTime)}</span>
          <button class="btn btn-primary btn-sm" data-action="enter-room" data-id="${a.id}">Join Auction</button>
        </div>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     14. AUTHENTICATION (SIMULATED)
     ------------------------------------------------------------------------ */
  function updateAuthUI() {
    const user = state.session;
    const initials = user ? user.fullName.charAt(0).toUpperCase() : 'G';
    const displayName = user ? user.fullName : 'Guest Bidder';
    const roleText = user ? (user.role === 'admin' ? 'Simulated Admin' : 'Verified Bidder') : 'Preview Mode';

    document.getElementById('sidebar-avatar').textContent = initials;
    document.getElementById('sidebar-username').textContent = displayName;
    document.getElementById('sidebar-role').textContent = roleText;
    document.getElementById('sidebar-auth-text').textContent = user ? 'Logout' : 'Sign In';

    document.getElementById('topbar-avatar').textContent = initials;
    document.getElementById('topbar-username').textContent = user ? user.username : 'Guest';
    document.getElementById('dropdown-fullname').textContent = displayName;
    document.getElementById('dropdown-email').textContent = user ? user.email : 'Not signed in';

    document.getElementById('dropdown-login-btn').classList.toggle('hidden', !!user);
    document.getElementById('dropdown-register-btn').classList.toggle('hidden', !!user);
    document.getElementById('dropdown-logout-btn').classList.toggle('hidden', !user);
  }

  function handleRegister(e) {
    e.preventDefault();
    const errEl = document.getElementById('reg-error-msg');
    errEl.classList.add('hidden');

    const fullName = document.getElementById('reg-fullname').value.trim();
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;
    const address = document.getElementById('reg-address').value.trim();
    const terms = document.getElementById('reg-terms').checked;

    if (!fullName || !username || !email || !phone || !password || !address) {
      errEl.textContent = 'Please fill in all required fields.';
      errEl.classList.remove('hidden');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errEl.textContent = 'Please enter a valid email address.';
      errEl.classList.remove('hidden');
      return;
    }
    if (password.length < 6) {
      errEl.textContent = 'Password must be at least 6 characters.';
      errEl.classList.remove('hidden');
      return;
    }
    if (password !== confirmPassword) {
      errEl.textContent = 'Passwords do not match.';
      errEl.classList.remove('hidden');
      return;
    }
    if (!terms) {
      errEl.textContent = 'You must accept the Terms of Service.';
      errEl.classList.remove('hidden');
      return;
    }
    if (state.users.some(u => u.email.toLowerCase() === email)) {
      errEl.textContent = 'An account with this email already exists.';
      errEl.classList.remove('hidden');
      return;
    }

    const newUser = { id: 'USR-' + Date.now(), fullName, username, email, phone, password, address, role: 'bidder' };
    state.users.push(newUser);
    state.session = newUser;
    safeWriteStorage(STORAGE_KEYS.USERS, state.users);
    safeWriteStorage(STORAGE_KEYS.SESSION, state.session);

    updateAuthUI();
    showToast(`Welcome to LiveAuction, ${fullName}!`, 'success');
    e.target.reset();
    navigateTo('dashboard');
  }

  function handleLogin(e) {
    e.preventDefault();
    const errEl = document.getElementById('login-error-msg');
    errEl.classList.add('hidden');

    const identifier = document.getElementById('login-identifier').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    const user = state.users.find(u =>
      (u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier) && u.password === password
    );

    if (!user) {
      errEl.textContent = 'Invalid email/username or password.';
      errEl.classList.remove('hidden');
      return;
    }

    state.session = user;
    safeWriteStorage(STORAGE_KEYS.SESSION, user);
    updateAuthUI();
    showToast(`Signed in as ${user.fullName}`, 'success');
    e.target.reset();
    navigateTo('dashboard');
  }

  function demoLogin(role) {
    const user = state.users.find(u => u.role === role) || state.users[0];
    state.session = user;
    safeWriteStorage(STORAGE_KEYS.SESSION, user);
    updateAuthUI();
    showToast(`Demo ${role.toUpperCase()} login active (${user.username})`, 'success');
    navigateTo(role === 'admin' ? 'admin' : 'dashboard');
  }

  function logout() {
    state.session = null;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    updateAuthUI();
    showToast('You have been logged out.', 'info');
    navigateTo('login');
  }

  /* ------------------------------------------------------------------------
     15. BIDDER DASHBOARD (MY BIDS) & WON ITEMS
     ------------------------------------------------------------------------ */
  function renderMyBids() {
    const handle = getActiveUserHandle();
    const user = state.session;
    document.getElementById('bp-avatar').textContent = user ? user.fullName.charAt(0).toUpperCase() : 'G';
    document.getElementById('bp-name').textContent = user ? user.fullName : `Guest (${handle})`;
    document.getElementById('bp-email').textContent = user ? user.email : 'Sign in to bind bids to your registered profile';

    const myBids = state.bids.filter(b => b.bidder === handle);
    const joinedLotIds = [...new Set(myBids.map(b => b.auctionId))];
    let winningCount = 0;
    let outbidCount = 0;

    joinedLotIds.forEach(id => {
      const a = state.auctions.find(x => x.id === id);
      if (!a) return;
      if (a.highestBidder === handle) winningCount++;
      else outbidCount++;
    });

    document.getElementById('bp-total-bids').textContent = myBids.length;
    document.getElementById('bp-auctions-joined').textContent = joinedLotIds.length;
    document.getElementById('bp-winning-count').textContent = winningCount;
    document.getElementById('bp-outbid-count').textContent = outbidCount;

    const filter = document.getElementById('mybids-filter')?.value || 'all';
    const sort = document.getElementById('mybids-sort')?.value || 'newest';

    let rows = myBids.map(b => {
      const a = state.auctions.find(x => x.id === b.auctionId);
      let status = 'outbid';
      if (a) {
        if (a.status === 'completed' && a.highestBidder === handle) status = 'won';
        else if (a.highestBidder === handle) status = 'winning';
      }
      return { ...b, auction: a, posStatus: status };
    }).filter(r => filter === 'all' || r.posStatus === filter);

    rows.sort((a, b) => sort === 'highest' ? b.amount - a.amount : b.time - a.time);

    const tbody = document.getElementById('my-bids-tbody');
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:32px;" class="text-muted">No bids found for this filter. Enter a Live Auction Room to place your first bid!</td></tr>';
      return;
    }

    tbody.innerHTML = rows.map(r => `
      <tr>
        <td><strong>${escapeHTML(r.auctionTitle)}</strong></td>
        <td style="font-family:var(--font-num); font-weight:600;">${formatCurrency(r.amount)}</td>
        <td style="font-family:var(--font-num);">${r.auction ? formatCurrency(r.auction.currentBid) : '-'}</td>
        <td><span class="badge ${r.posStatus === 'winning' || r.posStatus === 'won' ? 'badge-gold' : 'badge-crimson'}">${r.posStatus.toUpperCase()}</span></td>
        <td>${formatTimeAgo(r.time)}</td>
        <td><button class="btn btn-sm btn-outline" data-action="enter-room" data-id="${r.auctionId}">Open Room</button></td>
      </tr>
    `).join('');
  }

  function renderWonItems() {
    const handle = getActiveUserHandle();
    const won = state.auctions.filter(a => a.status === 'completed' && a.highestBidder === handle);
    const grid = document.getElementById('won-items-grid');
    grid.innerHTML = won.length
      ? won.map(buildAuctionCardHTML).join('')
      : `<div class="empty-state"><i data-lucide="trophy"></i><h3>No Won Items Yet</h3><p>Win a live auction to see your acquired luxury pieces and certificates here.</p><button class="btn btn-primary" data-view-jump="live-room">Enter Live Room</button></div>`;
  }

  /* ------------------------------------------------------------------------
     16. LIVE CHAT
     ------------------------------------------------------------------------ */
  function renderChatList(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const handle = getActiveUserHandle();
    el.innerHTML = state.chatMessages.map(m => `
      <div class="chat-msg ${m.sender === handle ? 'own' : ''}">
        <div class="user-avatar small">${escapeHTML(m.sender.charAt(0).toUpperCase())}</div>
        <div class="chat-msg-body">
          <div class="chat-msg-head">
            <strong>${escapeHTML(m.sender)}</strong>
            <span>${formatTimeAgo(m.time)}</span>
          </div>
          <div class="chat-msg-text">${escapeHTML(m.text)}</div>
        </div>
      </div>
    `).join('');
    el.scrollTop = el.scrollHeight;
  }

  function renderRoomChat() { renderChatList('room-chat-messages'); }
  function renderGlobalChat() { renderChatList('global-chat-messages'); }

  function sendChatMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    state.chatMessages.push({
      id: 'MSG-' + Date.now(),
      sender: getActiveUserHandle(),
      text: clean,
      time: Date.now()
    });
    if (state.chatMessages.length > 80) state.chatMessages.shift();
    safeWriteStorage(STORAGE_KEYS.CHAT, state.chatMessages);
    renderRoomChat();
    renderGlobalChat();
  }

  /* ------------------------------------------------------------------------
     17. NOTIFICATIONS VIEW
     ------------------------------------------------------------------------ */
  function renderNotifications() {
    const list = document.getElementById('notifications-list');
    if (!state.notifications.length) {
      list.innerHTML = '<div class="empty-state"><i data-lucide="bell-off"></i><h3>All Caught Up</h3><p>No notifications at the moment.</p></div>';
      return;
    }
    list.innerHTML = state.notifications.map(n => `
      <div class="notif-item ${n.read ? '' : 'unread'}">
        <div class="notif-left">
          <div class="notif-icon"><i data-lucide="${n.type === 'won' ? 'trophy' : n.type === 'outbid' ? 'alert-triangle' : 'bell'}"></i></div>
          <div>
            <strong>${escapeHTML(n.title)}</strong>
            <p class="text-muted" style="font-size:0.86rem;">${escapeHTML(n.message)}</p>
            <small class="text-muted">${formatTimeAgo(n.time)}</small>
          </div>
        </div>
        ${n.read ? '<span class="badge badge-neutral">Read</span>' : `<button class="btn btn-sm btn-outline" data-mark-read="${n.id}">Mark Read</button>`}
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     18. ADMIN PANEL
     ------------------------------------------------------------------------ */
  function renderAdminPanel() {
    const isAdmin = state.session && state.session.role === 'admin';
    document.getElementById('admin-role-notice').classList.toggle('hidden', isAdmin);

    const activeCount = state.auctions.filter(a => a.status === 'live').length;
    const totalBids = state.auctions.reduce((s, a) => s + a.bidCount, 0);
    const salesVal = state.auctions.reduce((s, a) => s + a.currentBid, 0);

    document.getElementById('adm-total-auctions').textContent = state.auctions.length;
    document.getElementById('adm-active-auctions').textContent = activeCount;
    document.getElementById('adm-bidders').textContent = state.users.length;
    document.getElementById('adm-total-bids').textContent = totalBids;
    document.getElementById('adm-sales-value').textContent = formatCurrency(salesVal);

    document.getElementById('admin-auctions-tbody').innerHTML = state.auctions.map(a => `
      <tr>
        <td><strong>${escapeHTML(a.title)}</strong></td>
        <td>${escapeHTML(a.category)}</td>
        <td style="font-family:var(--font-num);">${formatCurrency(a.currentBid)}</td>
        <td>${a.bidCount}</td>
        <td><span class="badge ${a.status === 'live' ? 'badge-crimson' : a.status === 'upcoming' ? 'badge-gold' : 'badge-neutral'}">${a.status.toUpperCase()}</span></td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:nowrap;">
            <button class="btn btn-xs btn-outline" data-adm-action="edit" data-id="${a.id}">Edit</button>
            <button class="btn btn-xs btn-outline" data-adm-action="toggle-status" data-id="${a.id}">${a.status === 'live' ? 'Pause' : 'Start'}</button>
            <button class="btn btn-xs btn-outline" data-adm-action="extend" data-id="${a.id}">+1h</button>
            <button class="btn btn-xs btn-outline-gold" data-adm-action="complete" data-id="${a.id}">Finish</button>
            <button class="btn btn-xs btn-outline text-crimson" data-adm-action="delete" data-id="${a.id}">Delete</button>
          </div>
        </td>
      </tr>
    `).join('');

    document.getElementById('admin-bidders-tbody').innerHTML = state.users.map(u => `
      <tr>
        <td><strong>${escapeHTML(u.fullName)}</strong></td>
        <td>${escapeHTML(u.username)}</td>
        <td>${escapeHTML(u.email)}</td>
        <td><span class="badge ${u.role === 'admin' ? 'badge-gold' : 'badge-neutral'}">${u.role.toUpperCase()}</span></td>
        <td><span class="badge badge-success">Active</span></td>
      </tr>
    `).join('');
  }

  function openConfirmDialog(title, msg, onConfirm) {
    document.getElementById('confirm-modal-title').textContent = title;
    document.getElementById('confirm-modal-msg').textContent = msg;
    state.confirmCallback = onConfirm;
    document.getElementById('confirm-modal').classList.remove('hidden');
  }

  function handleAdminAuctionSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById('adm-edit-id').value;
    const title = document.getElementById('adm-title').value.trim();
    const category = document.getElementById('adm-category').value;
    const image = document.getElementById('adm-image').value;
    const startingPrice = Number(document.getElementById('adm-start-price').value);
    const minimumIncrement = Number(document.getElementById('adm-min-inc').value);
    const durationHours = Number(document.getElementById('adm-duration').value);
    const description = document.getElementById('adm-description').value.trim();

    if (editId) {
      const a = state.auctions.find(x => x.id === editId);
      if (a) {
        a.title = title;
        a.category = category;
        a.image = image;
        a.gallery = [image];
        a.startingPrice = startingPrice;
        a.minimumIncrement = minimumIncrement;
        a.description = description;
        if (a.bidCount === 0) a.currentBid = startingPrice;
        showToast('Auction updated.', 'success');
      }
    } else {
      const now = Date.now();
      state.auctions.unshift({
        id: 'AUC-' + Math.floor(200 + Math.random() * 800),
        title,
        category,
        description,
        image,
        gallery: [image],
        startingPrice,
        currentBid: startingPrice,
        minimumIncrement,
        startTime: now,
        endTime: now + durationHours * 3600 * 1000,
        status: 'live',
        bidCount: 0,
        participants: 0,
        highestBidder: 'No bids yet',
        specs: { Authenticity: 'Verified', Listing: 'Admin Created' }
      });
      showToast('New auction lot created and live!', 'success');
    }

    persistAllData();
    document.getElementById('auction-form-modal').classList.add('hidden');
    renderAdminPanel();
  }

  /* ------------------------------------------------------------------------
     19. REPORTS, ANALYTICS & CSV EXPORT
     ------------------------------------------------------------------------ */
  function renderReports() {
    const completed = state.auctions.filter(a => a.status === 'completed');
    const totalRev = completed.reduce((s, a) => s + a.currentBid, 0) || state.auctions.reduce((s, a) => s + a.currentBid, 0);
    const totalBids = state.auctions.reduce((s, a) => s + a.bidCount, 0);
    const avgWin = completed.length ? Math.round(completed.reduce((s, a) => s + a.currentBid, 0) / completed.length) : 0;
    const compRate = state.auctions.length ? Math.round((completed.length / state.auctions.length) * 100) : 0;

    document.getElementById('rep-revenue').textContent = formatCurrency(totalRev);
    document.getElementById('rep-bids').textContent = totalBids;
    document.getElementById('rep-avg-bid').textContent = formatCurrency(avgWin);
    document.getElementById('rep-completed').textContent = completed.length;
    document.getElementById('rep-rate').textContent = `${compRate}%`;

    const sorted = [...state.auctions].sort((a, b) => b.currentBid - a.currentBid);
    document.getElementById('reports-top-tbody').innerHTML = sorted.map(a => `
      <tr>
        <td><strong>${escapeHTML(a.title)}</strong></td>
        <td>${escapeHTML(a.category)}</td>
        <td style="font-family:var(--font-num);">${formatCurrency(a.startingPrice)}</td>
        <td style="font-family:var(--font-num); color:var(--gold); font-weight:700;">${formatCurrency(a.currentBid)}</td>
        <td>${a.bidCount}</td>
        <td>${a.participants}</td>
      </tr>
    `).join('');

    renderReportsCharts();
  }

  function renderReportsCharts() {
    if (!window.Chart) return;
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const textColor = isDark ? '#A1A1AA' : '#52525B';
    const gridColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';

    const c1 = document.getElementById('repDailyBidsChart');
    if (c1) {
      if (state.charts.repDaily) state.charts.repDaily.destroy();
      state.charts.repDaily = new Chart(c1, {
        type: 'bar',
        data: {
          labels: state.auctions.map(a => a.id),
          datasets: [{
            label: 'Total Bids',
            data: state.auctions.map(a => a.bidCount),
            backgroundColor: '#DC2626',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { ticks: { color: textColor }, grid: { color: gridColor }, beginAtZero: true }
          }
        }
      });
    }

    const c2 = document.getElementById('repMonthlyRevChart');
    if (c2) {
      if (state.charts.repRevenue) state.charts.repRevenue.destroy();
      state.charts.repRevenue = new Chart(c2, {
        type: 'line',
        data: {
          labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [{
            label: 'Revenue (₹ Lakhs)',
            data: [120, 145, 138, 190, 215, Math.round(state.auctions.reduce((s, a) => s + a.currentBid, 0) / 100000)],
            borderColor: '#D6B36A',
            backgroundColor: 'rgba(214, 179, 106, 0.18)',
            fill: true,
            tension: 0.35
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { ticks: { color: textColor }, grid: { color: gridColor }, beginAtZero: true }
          }
        }
      });
    }
  }

  function exportReportsCSV() {
    const headers = ['ID', 'Title', 'Category', 'StartingPrice', 'CurrentBid', 'BidCount', 'Participants', 'Status', 'HighestBidder'];
    const rows = state.auctions.map(a => [
      a.id,
      `"${a.title.replace(/"/g, '""')}"`,
      `"${a.category}"`,
      a.startingPrice,
      a.currentBid,
      a.bidCount,
      a.participants,
      a.status,
      `"${a.highestBidder}"`
    ].join(','));

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LiveAuction_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('CSV report exported!', 'success');
  }

  /* ------------------------------------------------------------------------
     20. SETTINGS
     ------------------------------------------------------------------------ */
  function renderSettings() {
    const chk = document.getElementById('sim-toggle-checkbox');
    if (chk) chk.checked = state.simEnabled;
  }

  /* ------------------------------------------------------------------------
     21. EVENT LISTENERS & DELEGATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Sidebar & view jumps
    document.addEventListener('click', e => {
      const navBtn = e.target.closest('[data-view]');
      if (navBtn) {
        navigateTo(navBtn.dataset.view);
        return;
      }
      const jumpBtn = e.target.closest('[data-view-jump]');
      if (jumpBtn) {
        navigateTo(jumpBtn.dataset.viewJump);
        return;
      }
      const catTile = e.target.closest('[data-cat-jump]');
      if (catTile) {
        document.getElementById('explore-category').value = catTile.dataset.catJump;
        navigateTo('explore');
        return;
      }
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        const id = actionBtn.dataset.id;
        if (actionBtn.dataset.action === 'enter-room') {
          document.getElementById('detail-modal').classList.add('hidden');
          navigateTo('live-room', { auctionId: id });
        } else if (actionBtn.dataset.action === 'view-details') {
          openAuctionDetailModal(id);
        }
        return;
      }
      const thumb = e.target.closest('[data-gallery-src]');
      if (thumb) {
        document.getElementById('live-main-img').src = thumb.dataset.gallerySrc;
        document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        return;
      }
      const closeModalBtn = e.target.closest('[data-close-modal]');
      if (closeModalBtn) {
        document.getElementById(closeModalBtn.dataset.closeModal)?.classList.add('hidden');
        return;
      }
      const markReadBtn = e.target.closest('[data-mark-read]');
      if (markReadBtn) {
        const n = state.notifications.find(x => x.id === markReadBtn.dataset.markRead);
        if (n) { n.read = true; safeWriteStorage(STORAGE_KEYS.NOTIFS, state.notifications); updateUnreadBadges(); renderNotifications(); }
        return;
      }
      const admBtn = e.target.closest('[data-adm-action]');
      if (admBtn) {
        const id = admBtn.dataset.id;
        const act = admBtn.dataset.admAction;
        const a = state.auctions.find(x => x.id === id);
        if (!a) return;

        if (act === 'edit') {
          document.getElementById('auction-form-title').textContent = 'Edit Auction Lot';
          document.getElementById('adm-edit-id').value = a.id;
          document.getElementById('adm-title').value = a.title;
          document.getElementById('adm-category').value = a.category;
          document.getElementById('adm-image').value = a.image;
          document.getElementById('adm-start-price').value = a.startingPrice;
          document.getElementById('adm-min-inc').value = a.minimumIncrement;
          document.getElementById('adm-duration').value = 12;
          document.getElementById('adm-description').value = a.description;
          document.getElementById('auction-form-modal').classList.remove('hidden');
        } else if (act === 'toggle-status') {
          a.status = a.status === 'live' ? 'paused' : 'live';
          persistAllData(); renderAdminPanel();
          showToast(`Lot ${a.id} is now ${a.status}.`, 'info');
        } else if (act === 'extend') {
          a.endTime += 3600 * 1000;
          persistAllData(); renderAdminPanel();
          showToast(`Extended ${a.id} by 1 hour.`, 'success');
        } else if (act === 'complete') {
          openConfirmDialog('Announce Winner & Close Lot', `Close "${a.title}" and declare ${a.highestBidder} as winner?`, () => {
            a.status = 'completed';
            persistAllData(); renderAdminPanel();
            addNotification('completed', 'Winner Announced', `${a.highestBidder} won ${a.title} at ${formatCurrency(a.currentBid)}.`);
            showToast('Auction completed & winner announced.', 'success');
          });
        } else if (act === 'delete') {
          openConfirmDialog('Delete Auction Lot', `Are you sure you want to permanently delete "${a.title}"?`, () => {
            state.auctions = state.auctions.filter(x => x.id !== id);
            persistAllData(); renderAdminPanel();
            showToast('Auction deleted.', 'info');
          });
        }
      }
    });

    // Mobile sidebar
    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebar-backdrop').classList.add('open');
    });
    document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);

    // Profile dropdown
    document.getElementById('profile-dropdown-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      document.getElementById('profile-dropdown-menu').classList.toggle('hidden');
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.profile-dropdown-wrap')) {
        document.getElementById('profile-dropdown-menu')?.classList.add('hidden');
      }
    });

    // Theme toggles
    document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
    document.getElementById('settings-theme-btn')?.addEventListener('click', toggleTheme);

    // Global search
    document.getElementById('global-search-input')?.addEventListener('input', e => {
      const val = e.target.value;
      const expSearch = document.getElementById('explore-search');
      if (expSearch) expSearch.value = val;
      if (state.currentView !== 'explore' && val.trim().length > 1) {
        navigateTo('explore');
      } else if (state.currentView === 'explore') {
        renderExplore();
      }
    });

    // Explore filters
    ['explore-search', 'explore-category', 'explore-status', 'explore-sort'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', renderExplore);
      document.getElementById(id)?.addEventListener('change', renderExplore);
    });
    document.getElementById('explore-reset-btn')?.addEventListener('click', () => {
      document.getElementById('explore-search').value = '';
      document.getElementById('explore-category').value = 'all';
      document.getElementById('explore-status').value = 'all';
      document.getElementById('explore-sort').value = 'ending-soon';
      renderExplore();
    });

    // Live room controls
    document.getElementById('live-lot-selector')?.addEventListener('change', e => {
      state.activeRoomId = e.target.value;
      renderLiveRoom();
    });
    document.getElementById('place-bid-btn')?.addEventListener('click', () => {
      placeBid(document.getElementById('bid-amount-input').value);
    });
    document.querySelectorAll('.quick-bid-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const a = state.auctions.find(x => x.id === state.activeRoomId);
        if (!a) return;
        const inc = Number(btn.dataset.increment);
        const base = a.bidCount === 0 ? a.startingPrice : a.currentBid;
        const next = base + inc;
        document.getElementById('bid-amount-input').value = next;
        placeBid(next);
      });
    });

    // Audience reactions
    document.getElementById('room-reactions')?.addEventListener('click', e => {
      const btn = e.target.closest('.react-btn');
      if (!btn) return;
      const span = btn.querySelector('.r-count');
      span.textContent = Number(span.textContent) + 1;
    });

    // Schedule tabs & date
    document.getElementById('schedule-status-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      document.querySelectorAll('#schedule-status-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeScheduleStatus = btn.dataset.schedStatus;
      renderSchedule();
    });
    document.getElementById('schedule-date-filter')?.addEventListener('change', renderSchedule);
    document.getElementById('schedule-clear-date')?.addEventListener('click', () => {
      document.getElementById('schedule-date-filter').value = '';
      renderSchedule();
    });

    // My Bids filters
    document.getElementById('mybids-filter')?.addEventListener('change', renderMyBids);
    document.getElementById('mybids-sort')?.addEventListener('change', renderMyBids);

    // Auth forms & buttons
    document.getElementById('register-form')?.addEventListener('submit', handleRegister);
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('demo-bidder-login')?.addEventListener('click', () => demoLogin('bidder'));
    document.getElementById('demo-admin-login')?.addEventListener('click', () => demoLogin('admin'));
    document.getElementById('dropdown-logout-btn')?.addEventListener('click', logout);
    document.getElementById('sidebar-auth-btn')?.addEventListener('click', () => {
      if (state.session) logout();
      else navigateTo('login');
    });

    // Chat forms
    document.getElementById('room-chat-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('room-chat-input');
      sendChatMessage(inp.value);
      inp.value = '';
    });
    document.getElementById('global-chat-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('global-chat-input');
      sendChatMessage(inp.value);
      inp.value = '';
    });
    document.getElementById('global-chat-emojis')?.addEventListener('click', e => {
      const btn = e.target.closest('.emoji-insert-btn');
      if (!btn) return;
      const inp = document.getElementById('global-chat-input');
      inp.value += btn.dataset.emoji;
      inp.focus();
    });

    // Notifications actions
    document.getElementById('mark-all-read-btn')?.addEventListener('click', () => {
      state.notifications.forEach(n => n.read = true);
      safeWriteStorage(STORAGE_KEYS.NOTIFS, state.notifications);
      updateUnreadBadges();
      renderNotifications();
    });
    document.getElementById('clear-notifs-btn')?.addEventListener('click', () => {
      state.notifications = [];
      safeWriteStorage(STORAGE_KEYS.NOTIFS, state.notifications);
      updateUnreadBadges();
      renderNotifications();
    });

    // Admin panel
    document.getElementById('admin-new-auction-btn')?.addEventListener('click', () => {
      document.getElementById('auction-form-title').textContent = 'Create New Auction';
      document.getElementById('adm-edit-id').value = '';
      document.getElementById('admin-auction-form').reset();
      document.getElementById('auction-form-modal').classList.remove('hidden');
    });
    document.getElementById('admin-auction-form')?.addEventListener('submit', handleAdminAuctionSubmit);
    document.getElementById('switch-to-admin-btn')?.addEventListener('click', () => demoLogin('admin'));

    // Confirm modal
    document.getElementById('confirm-cancel-btn')?.addEventListener('click', () => {
      document.getElementById('confirm-modal').classList.add('hidden');
    });
    document.getElementById('confirm-ok-btn')?.addEventListener('click', () => {
      document.getElementById('confirm-modal').classList.add('hidden');
      if (typeof state.confirmCallback === 'function') state.confirmCallback();
      state.confirmCallback = null;
    });

    // Reports
    document.getElementById('export-csv-btn')?.addEventListener('click', exportReportsCSV);
    document.getElementById('print-report-btn')?.addEventListener('click', () => window.print());
    document.getElementById('reports-range-filter')?.addEventListener('change', renderReports);

    // Settings
    document.getElementById('sim-toggle-checkbox')?.addEventListener('change', e => {
      state.simEnabled = e.target.checked;
      safeWriteStorage(STORAGE_KEYS.SIM, state.simEnabled);
      showToast(`Live simulation ${state.simEnabled ? 'enabled' : 'paused'}.`, 'info');
    });
    document.getElementById('reset-data-btn')?.addEventListener('click', () => {
      openConfirmDialog('Reset Marketplace Data', 'Restore all default sample auctions, bids, chat, and notifications?', () => {
        Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
        loadAllData();
        updateAuthUI();
        updateUnreadBadges();
        renderCurrentView();
        showToast('Marketplace data restored to defaults.', 'success');
      });
    });
  }

  /* ------------------------------------------------------------------------
     22. INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  function init() {
    loadAllData();
    initTheme();
    updateAuthUI();
    updateUnreadBadges();
    bindEvents();
    renderCurrentView();

    // Start 1-second countdown loop & 14-second simulated bidding loop
    setInterval(tickCountdowns, 1000);
    setInterval(runSimulatedActivity, 14000);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
