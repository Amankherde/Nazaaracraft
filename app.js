/**
 * NAZARA ART & PRINT GALLERY — Luxury Virtual Room Simulator Engine
 * 100% Zero-Lag, Locked 60/120 FPS Mobile & Desktop Master JavaScript Engine
 */

// =============================================================================
// 1. CONFIGURATION & STATE
// =============================================================================

const CONFIG = {
  BRAND_NAME: "NAZARA",
  BLOGGER_URL: "https://nazaratube.blogspot.com",
  WHATSAPP_NUMBER: "919322102271",
  UPI_VPA: "9322102271@ybl",
  CURRENCY: "₹",
  AUTO_PLAY_DELAY: 4500 // 4.5 seconds per slide in Auto-Tour mode
};

const COUPONS = {
  'NAZARA20': { type: 'percent', value: 20, label: 'Festive Welcome (20% OFF)', partner: 'Direct / Store Festive' },
  'SPECIAL10': { type: 'percent', value: 10, label: 'VIP Collector (10% OFF)', partner: 'Direct / VIP Club' },
  'SHREE500': { type: 'flat', value: 500, minOrder: 1400, label: 'Spiritual Blessing (₹500 OFF)', partner: 'Shree Khatu Shyam Promo' },
  'CREATOR15': { type: 'percent', value: 15, label: 'Partner Referral (15% OFF)', partner: 'Affiliate Creator 01' },
  'ARTIST25': { type: 'percent', value: 25, minOrder: 2000, label: 'Studio Showcase (25% OFF)', partner: 'Artist Showcase' }
};

const STATE = {
  catalog: [],
  currentIndex: 0,
  isAutoPlaying: false,
  autoPlayTimer: null,
  isSoloZoom: false,

  selection: {
    sizeIdx: 0,
    material: 'canvas',
    materialPriceDiff: 0,
    frameFinish: 'gold',
    rawSubtotal: 1499,
    mrp: 2499,
    computedPrice: 1499
  },

  appliedCoupon: null,
  isQrPaymentSelected: false,

  cart: [],

  // Touch Swipe tracking
  touch: {
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
    isSwiping: false
  }
};

// =============================================================================
// SOUND DESIGN & HAPTIC TACTILE ENGINE (WEB AUDIO API SYNTHESIZER)
// Pure Zero-Dependency Acoustic Design for Organic Tactile Immersion
// =============================================================================

let audioCtx = null;
let soundEnabled = true;

try {
  const storedSound = localStorage.getItem('nazara_sound_enabled');
  if (storedSound !== null) soundEnabled = (storedSound === 'true');
} catch (e) {}

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

const SOUND = {
  // Playful organic wooden bubble pop
  pop: function(pitch = 540) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const now = ctx.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);

      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.085);
    } catch (e) {}
  },

  // Soft tactile pebble click
  tap: function() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const now = ctx.currentTime;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.045);
    } catch (e) {}
  },

  // Soft airy velvet whoosh when paintings slide
  whoosh: function() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const bufferSize = Math.floor(ctx.sampleRate * 0.2);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(360, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.09);
      filter.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.2);
      filter.Q.value = 1.8;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
      noise.stop(ctx.currentTime + 0.21);
    } catch (e) {}
  },

  // Delicate crystal pentatonic chord chime on cart / checkout
  chime: function() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.055;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.14, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + 0.46);
      });
    } catch (e) {}
  },

  // Ethereal ambient warm hum on room mood switch
  mood: function() {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const freqs = [220, 277.18, 329.63]; // A3 warm triad
      const now = ctx.currentTime;

      freqs.forEach(f => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);

        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.5);
      });
    } catch (e) {}
  },

  toggle: function() {
    soundEnabled = !soundEnabled;
    try {
      localStorage.setItem('nazara_sound_enabled', soundEnabled);
    } catch (e) {}
    updateSoundUI();
    if (soundEnabled) SOUND.pop(620);
    showToast(soundEnabled ? '🔊 Sound Experience ON' : '🔇 Audio Muted');
  }
};

const HAPTIC = {
  tap: function() {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(8); } catch (e) {}
    }
  },
  pop: function() {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(14); } catch (e) {}
    }
  },
  success: function() {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate([10, 30, 20]); } catch (e) {}
    }
  }
};

function initSoundControls() {
  const btn = document.getElementById('soundToggleBtn');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.toggle();
    });
  }
  updateSoundUI();
}

function updateSoundUI() {
  const btn = document.getElementById('soundToggleBtn');
  const icon = document.getElementById('soundIcon');
  const label = document.getElementById('soundLabel');
  if (!btn || !icon || !label) return;

  if (soundEnabled) {
    btn.classList.add('active');
    icon.textContent = '🔊';
    label.textContent = 'Audio';
  } else {
    btn.classList.remove('active');
    icon.textContent = '🔇';
    label.textContent = 'Muted';
  }
}

// =============================================================================
// ROOM LIGHTING AMBIENCE ENGINE (HUMAN ARCHITECTURAL EXPERIENCE)
// =============================================================================

const ROOM_MOODS = [
  { id: 'velvet', name: 'Velvet Night', icon: '🌙', desc: 'Warm Velvet Night & Directional Art Spots' },
  { id: 'amber', name: 'Amber Lounge', icon: '🍯', desc: 'Cozy Melted Chocolate & Honey Cove Lighting' },
  { id: 'daylight', name: 'Nordic Studio', icon: '☀️', desc: 'Crisp Architectural Sunlit Gallery Wall' }
];

let currentMoodIdx = 0;

function initRoomMoodControls() {
  const moodBtn = document.getElementById('roomMoodBtn');
  if (moodBtn) {
    moodBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cycleRoomMood();
    });
  }
}

function cycleRoomMood() {
  currentMoodIdx = (currentMoodIdx + 1) % ROOM_MOODS.length;
  const mood = ROOM_MOODS[currentMoodIdx];

  const body = document.body;
  body.classList.remove('mood-velvet', 'mood-amber', 'mood-daylight');
  body.classList.add(`mood-${mood.id}`);

  const icon = document.getElementById('moodIcon');
  const label = document.getElementById('moodLabel');
  if (icon) icon.textContent = mood.icon;
  if (label) label.textContent = mood.name.split(' ')[0];

  SOUND.mood();
  HAPTIC.pop();
  showToast(`${mood.icon} Room Ambience: ${mood.desc}`);
}

// =============================================================================
// 3D MAGNETIC GYRO / MOUSE PERSPECTIVE ENGINE
// =============================================================================

function initFrameMagneticPerspective() {
  const stage = document.getElementById('roomSimulatorStage');
  const frameBox = document.getElementById('heroFrameBox');
  if (!stage || !frameBox) return;

  stage.addEventListener('mousemove', (e) => {
    if (STATE.isSoloZoom || window.innerWidth < 768) return;

    const rect = stage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    const tiltX = -normY * 4.5;
    const tiltY = normX * 4.5;

    frameBox.style.transform = `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(8px)`;
  });

  stage.addEventListener('mouseleave', () => {
    if (STATE.isSoloZoom) return;
    frameBox.style.transform = '';
  });
}

// =============================================================================
// 2. CURATED DEMO ARTWORKS (FALLBACK & SEED CATALOG)
// =============================================================================

const CURATED_DEMO_ARTWORKS = [
  {
    id: "blogger-seed-1",
    title: "Tiger",
    subtitle: "Original Archival Print - Canvas/Framed",
    basePrice: 1499,
    mrp: 2499,
    imageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhOZKSgVL4tqinc-YKGTsj-GQY1wSeLpY75_Gg7Ol5mFpxv8qB2zpR1lmYVwJwHYYk16NVk0EeB9FgSFSWAUASRMlK_fODbkw2YV2YTGqNiVAMlhFZim8Bh3DQsOwed01OprvPSHHNlmhLNpbK85hUDkFrdXc41Z1grpfAblL7d1q0x03WEwkGWVhSqgx3_/s1600/1000274579.jpg",
    tags: ["Tiger", "Wildlife", "Fine Art"],
    aspectRatio: "portrait",
    ratioValue: 0.75
  },
  {
    id: "blogger-seed-2",
    title: "Krishnan 1",
    subtitle: "Original Archival Print - Canvas/Framed",
    basePrice: 3499,
    mrp: 5499,
    imageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEidjYL0_QKvdr4aLo-2D04B-VfdQIpLoMp66DDLXq7ST05M1usoLR9qMiK8YFzK4ytAYIJ38En0hMY4ejpZFj6yH4dQthAFkFR_h44Fk1FA-w06fh-Eqh6Cp1q56sQvR1fSwVr1bJesyVJxvxGQru9zVPuAkcsxsV2Sh7PJoEIgfF1nNgKH4QD1otZ7G5j2/s1600/1000273884.jpg",
    tags: ["Spiritual", "Shree Krishna", "Heritage"],
    aspectRatio: "portrait",
    ratioValue: 0.75
  }
];

STATE.catalog = [...CURATED_DEMO_ARTWORKS];

// =============================================================================
// 3. GOOGLE CDN IMAGE OPTIMIZER
// =============================================================================

function getOptimizedImageUrl(url, mode = 'view') {
  if (!url) return '';

  if (url.includes('googleusercontent.com') || url.includes('bp.blogspot.com')) {
    if (mode === 'thumb') {
      return url.replace(/\/(s[0-9]+(-c)?|w[0-9]+(-rw)?)\//, '/w300-rw/');
    } else if (mode === 'view') {
      return url.replace(/\/(s[0-9]+(-c)?|w[0-9]+(-rw)?)\//, '/w800-rw/');
    } else {
      return url.replace(/\/(s[0-9]+(-c)?|w[0-9]+(-rw)?)\//, '/s1600/');
    }
  }

  if (url.includes('images.unsplash.com')) {
    const baseUrl = url.split('?')[0];
    if (mode === 'thumb') {
      return `${baseUrl}?auto=format&fit=crop&w=350&q=75`;
    } else if (mode === 'view') {
      return `${baseUrl}?auto=format&fit=crop&w=800&q=85`;
    } else {
      return `${baseUrl}?auto=format&fit=crop&w=1600&q=90`;
    }
  }

  return url;
}

// =============================================================================
// 4. BLOGGER HEADLESS CMS JSONP FETCHER
// =============================================================================

function initBloggerFeedLoader() {
  if (!CONFIG.BLOGGER_URL) return;

  const script = document.createElement('script');
  const feedUrl = `${CONFIG.BLOGGER_URL.replace(/\/+$/, '')}/feeds/posts/default?alt=json-in-script&start-index=1&max-results=30&callback=onBloggerDataLoaded`;
  script.src = feedUrl;
  script.async = true;

  script.onerror = () => {
    console.warn('[NAZARA] Blogger feed notice: using local catalog.');
  };

  document.head.appendChild(script);
}

window.onBloggerDataLoaded = function(data) {
  try {
    if (!data || !data.feed || !data.feed.entry || !data.feed.entry.length) return;

    const entries = data.feed.entry;
    const parsedPosts = [];

    entries.forEach((entry, idx) => {
      const title = entry.title && entry.title.$t ? entry.title.$t.trim() : `Artwork ${idx + 1}`;

      let imageUrl = '';
      if (entry.content && entry.content.$t) {
        const imgMatch = entry.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (imgMatch && imgMatch[1]) imageUrl = imgMatch[1];
      }
      if (!imageUrl && entry.media$thumbnail && entry.media$thumbnail.url) {
        imageUrl = entry.media$thumbnail.url.replace('/s72-c/', '/s1600/');
      }

      if (!imageUrl) return;

      const bodyText = (entry.content && entry.content.$t) ? entry.content.$t : '';
      let basePrice = 1499;
      const tags = [];

      // 1. Parse Blogger Labels / Categories
      if (entry.category && Array.isArray(entry.category)) {
        entry.category.forEach(cat => {
          const term = (cat.term || '').trim();
          const priceMatch = term.match(/^price[-:]?(\d+)/i);
          if (priceMatch) {
            basePrice = parseInt(priceMatch[1], 10);
          } else if (term) {
            tags.push(term);
          }
        });
      }

      // 2. Parse Price & MRP directly from Blogger post body if specified
      const bodyPriceMatch = bodyText.match(/(?:price|deal|offer|cost|rate|₹)\s*[:=-]?\s*₹?\s*([0-9,]+)/i);
      if (bodyPriceMatch) {
        const parsedNum = parseInt(bodyPriceMatch[1].replace(/,/g, ''), 10);
        if (parsedNum && !isNaN(parsedNum)) basePrice = parsedNum;
      }

      // Parse Original Retail MRP (e.g. MRP: 2499) or calculate retail anchor markup
      let mrp = Math.round((basePrice * 1.55) / 100) * 100 - 1;
      const mrpMatch = bodyText.match(/(?:mrp|original|strike|retail)\s*[:=-]?\s*₹?\s*([0-9,]+)/i);
      if (mrpMatch) {
        const parsedMrp = parseInt(mrpMatch[1].replace(/,/g, ''), 10);
        if (parsedMrp && !isNaN(parsedMrp) && parsedMrp > basePrice) {
          mrp = parsedMrp;
        }
      }

      // 3. Parse Custom Sizes if specified in post body (e.g. Sizes: Small: 999 | Large: 1999)
      let customSizes = null;
      const sizesMatch = bodyText.match(/(?:sizes?|available sizes?|editions?)\s*[:=-]\s*([^<\n\r]+)/i);
      if (sizesMatch && sizesMatch[1]) {
        const sizesStr = sizesMatch[1].trim();
        const parts = sizesStr.split(/[|,]/).map(s => s.trim()).filter(Boolean);
        if (parts.length > 0) {
          const parsedSizes = [];
          parts.forEach(part => {
            const pMatch = part.match(/^([^:=-]+)(?:[:=-]\s*₹?\s*([0-9,]+))?/i);
            if (pMatch) {
              const label = pMatch[1].trim();
              const price = pMatch[2] ? parseInt(pMatch[2].replace(/,/g, ''), 10) : basePrice;
              const sizeMrp = Math.round((price * 1.55) / 100) * 100 - 1;
              parsedSizes.push({ label, price, mrp: sizeMrp });
            }
          });
          if (parsedSizes.length > 0) {
            customSizes = parsedSizes;
            basePrice = parsedSizes[0].price;
            mrp = parsedSizes[0].mrp;
          }
        }
      }

      // 4. Parse Subtitle / Details
      let subtitle = "Original Archival Print - Canvas/Framed";
      const subMatch = bodyText.match(/(?:subtitle|details|edition|medium)\s*[:=-]\s*([^<\n\r]+)/i);
      if (subMatch && subMatch[1]) subtitle = subMatch[1].trim();

      if (tags.length === 0) tags.push("Paintings", "Fine Art");

      let aspectRatio = 'portrait';
      let ratioValue = 0.75;
      if (entry.content && entry.content.$t) {
        const wMatch = entry.content.$t.match(/data-original-width=["'](\d+)["']/i);
        const hMatch = entry.content.$t.match(/data-original-height=["'](\d+)["']/i);
        if (wMatch && hMatch) {
          const w = parseInt(wMatch[1], 10);
          const h = parseInt(hMatch[1], 10);
          if (w && h) {
            ratioValue = w / h;
            if (ratioValue >= 1.15) aspectRatio = 'landscape';
            else if (ratioValue <= 0.88) aspectRatio = 'portrait';
            else aspectRatio = 'square';
          }
        }
      }

      parsedPosts.push({
        id: `blogger-${idx}`,
        title,
        subtitle,
        basePrice,
        mrp,
        customSizes,
        imageUrl,
        tags,
        aspectRatio,
        ratioValue
      });
    });

    if (parsedPosts.length > 0) {
      console.log(`[NAZARA] Loaded ${parsedPosts.length} paintings from Blogger.`);
      STATE.catalog = parsedPosts;
      renderDynamicCategories();
      renderHeroArtwork(0);
      renderDockThumbnails();
      renderCollectionGrid();
    }
  } catch (err) {
    console.error('[NAZARA] Error parsing Blogger JSONP:', err);
  }
};

// =============================================================================
// 5. HERO STAGE ARTWORK RENDERER & SLIDER ENGINE
// =============================================================================

function renderHeroArtwork(index, direction = null) {
  if (!STATE.catalog || !STATE.catalog.length) return;

  // Wrap around index
  const total = STATE.catalog.length;
  index = ((index % total) + total) % total;
  STATE.currentIndex = index;

  const art = STATE.catalog[index];

  const frameWrapper = document.getElementById('heroFrameWrapper');
  const frameBox = document.getElementById('heroFrameBox');
  const artworkImg = document.getElementById('heroArtworkImg');
  const plaqueTitle = document.getElementById('heroPlaqueTitle');
  const plaqueSpecs = document.getElementById('heroPlaqueSpecs');

  // Apply Directional Slide Animation
  if (direction) {
    const outClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
    const inClass = direction === 'next' ? 'slide-in-right' : 'slide-in-left';

    frameBox.classList.remove('slide-out-left', 'slide-out-right', 'slide-in-left', 'slide-in-right');
    frameBox.classList.add(outClass);

    setTimeout(() => {
      updateFrameContent();
      frameBox.classList.remove(outClass);
      frameBox.classList.add(inClass);

      setTimeout(() => {
        frameBox.classList.remove(inClass);
      }, 350);
    }, 180);
  } else {
    updateFrameContent();
  }

  function updateFrameContent() {
    // Aspect Ratio Sizing Class
    frameBox.classList.remove('frame-landscape', 'frame-portrait', 'frame-square');
    frameBox.classList.add(`frame-${art.aspectRatio}`);

    // High quality view image
    artworkImg.src = getOptimizedImageUrl(art.imageUrl, 'view');
    artworkImg.alt = art.title;

    // Detect actual natural image ratio upon load
    artworkImg.onload = function() {
      if (this.naturalWidth && this.naturalHeight) {
        const r = this.naturalWidth / this.naturalHeight;
        art.ratioValue = r;
        let newRatio = 'portrait';
        if (r >= 1.15) newRatio = 'landscape';
        else if (r <= 0.88) newRatio = 'portrait';
        else newRatio = 'square';

        if (art.aspectRatio !== newRatio) {
          art.aspectRatio = newRatio;
          frameBox.classList.remove('frame-landscape', 'frame-portrait', 'frame-square');
          frameBox.classList.add(`frame-${newRatio}`);
          populateCustomizationPanel(art);
        }
      }
    };

    // Plaques and Dock Bar Meta
    plaqueTitle.textContent = art.title;
    plaqueSpecs.textContent = `${CONFIG.BRAND_NAME} Fine Art • ${art.tags[0] || 'Archival Print'}`;

    const dockArtTitle = document.getElementById('dockArtTitle');
    const dockArtPrice = document.getElementById('dockArtPrice');
    const dockArtMrp = document.getElementById('dockArtMrp');
    const dockTotalBadge = document.getElementById('dockTotalBadge');

    const artMrp = art.mrp || Math.round((art.basePrice * 1.55) / 100) * 100 - 1;
    if (dockArtTitle) dockArtTitle.textContent = art.title;
    if (dockArtPrice) dockArtPrice.textContent = `${CONFIG.CURRENCY}${art.basePrice.toLocaleString('en-IN')}`;
    if (dockArtMrp) dockArtMrp.textContent = `${CONFIG.CURRENCY}${artMrp.toLocaleString('en-IN')}`;
    if (dockTotalBadge) dockTotalBadge.textContent = `${STATE.catalog.length} Arts`;

    // Apply active frame finish
    applyFrameFinishToHero(STATE.selection.frameFinish);

    // Populate expanded customization panel
    populateCustomizationPanel(art);

    // Sync Bottom Dock Thumbnails (दाए-बाय)
    syncDockSelection(index);
  }
}

function nextArtwork() {
  SOUND.whoosh();
  HAPTIC.tap();
  renderHeroArtwork(STATE.currentIndex + 1, 'next');
}

function prevArtwork() {
  SOUND.whoosh();
  HAPTIC.tap();
  renderHeroArtwork(STATE.currentIndex - 1, 'prev');
}

function applyFrameFinishToHero(finish) {
  const frameBox = document.getElementById('heroFrameBox');
  if (!frameBox) return;

  frameBox.classList.remove('theme-gold', 'theme-black', 'theme-walnut', 'theme-frameless');
  frameBox.classList.add(`theme-${finish}`);
}

// =============================================================================
// 6. TOUCH SWIPE & CHEVRONS SLIDER CONTROLS
// =============================================================================

function initSliderInteractions() {
  const stage = document.getElementById('roomSimulatorStage');
  const frameWrapper = document.getElementById('heroFrameWrapper');
  const prevBtn = document.getElementById('navPrevBtn');
  const nextBtn = document.getElementById('navNextBtn');

  // Previous / Next Button clicks (if present)
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      pauseAutoPlay();
      prevArtwork();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      pauseAutoPlay();
      nextArtwork();
    });
  }

  // Touch Swipe Gesture on Hero Frame Wrapper & Stage
  const touchZone = stage;

  touchZone.addEventListener('touchstart', (e) => {
    // Do not interfere if user is tapping bottom dock or quick buy bar
    if (e.target.closest('#bottomDock') || e.target.closest('#quickBuyBar') || e.target.closest('#panelNowViewing') || e.target.closest('#topNavbar') || e.target.closest('#cartDrawer')) {
      return;
    }

    const t = e.touches[0];
    STATE.touch.startX = t.clientX;
    STATE.touch.startY = t.clientY;
    STATE.touch.isSwiping = true;
  }, { passive: true });

  touchZone.addEventListener('touchmove', (e) => {
    if (!STATE.touch.isSwiping) return;
    const t = e.touches[0];
    STATE.touch.endX = t.clientX;
    STATE.touch.endY = t.clientY;
  }, { passive: true });

  touchZone.addEventListener('touchend', () => {
    if (!STATE.touch.isSwiping) return;
    STATE.touch.isSwiping = false;

    const diffX = STATE.touch.endX - STATE.touch.startX;
    const diffY = STATE.touch.endY - STATE.touch.startY;

    // Minimum swipe threshold (50px) and predominantly horizontal
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      pauseAutoPlay();
      if (diffX < 0) {
        // Swiped Left -> Next artwork
        nextArtwork();
      } else {
        // Swiped Right -> Previous artwork
        prevArtwork();
      }
    }
  }, { passive: true });

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      pauseAutoPlay();
      nextArtwork();
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      pauseAutoPlay();
      prevArtwork();
    } else if (e.key === 'Escape') {
      closeCustomizationPanel();
      closeCartDrawer();
      closeCollectionDrawer();
      closeFullscreenModal();
    }
  });

  // Tap on Hero Frame: toggle Solo Zoom border-to-border mode
  frameWrapper.addEventListener('click', (e) => {
    if (e.target.closest('.nav-arrow')) return;
    toggleSoloZoomMode();
  });
}

// =============================================================================
// 7. AUTO-TOUR EXHIBITION MODE
// =============================================================================

function initAutoTourControls() {
  const tourBtn = document.getElementById('autoTourBtn');
  if (!tourBtn) return;

  tourBtn.addEventListener('click', () => {
    if (STATE.isAutoPlaying) {
      stopAutoPlay();
      showToast('Auto-Tour Paused');
    } else {
      startAutoPlay();
      showToast('Auto-Tour Started (Exhibition Mode)');
    }
  });
}

function startAutoPlay() {
  STATE.isAutoPlaying = true;
  const tourBtn = document.getElementById('autoTourBtn');
  const tourIcon = document.getElementById('tourIcon');
  const tourLabel = document.getElementById('tourLabel');

  if (tourBtn) tourBtn.classList.add('active');
  if (tourIcon) tourIcon.textContent = '⏸';
  if (tourLabel) tourLabel.textContent = 'Pause Tour';

  clearInterval(STATE.autoPlayTimer);
  STATE.autoPlayTimer = setInterval(() => {
    nextArtwork();
  }, CONFIG.AUTO_PLAY_DELAY);
}

function stopAutoPlay() {
  STATE.isAutoPlaying = false;
  const tourBtn = document.getElementById('autoTourBtn');
  const tourIcon = document.getElementById('tourIcon');
  const tourLabel = document.getElementById('tourLabel');

  if (tourBtn) tourBtn.classList.remove('active');
  if (tourIcon) tourIcon.textContent = '▶';
  if (tourLabel) tourLabel.textContent = 'Auto-Tour';

  clearInterval(STATE.autoPlayTimer);
  STATE.autoPlayTimer = null;
}

function pauseAutoPlay() {
  if (STATE.isAutoPlaying) {
    stopAutoPlay();
  }
}

// =============================================================================
// 8. TRUE FULLSCREEN LIGHTBOX MODAL ENGINE
// =============================================================================

function openFullscreenModal() {
  const modal = document.getElementById('fullscreenModal');
  const img = document.getElementById('fullscreenImg');
  const title = document.getElementById('fullscreenTitle');
  const subtitle = document.getElementById('fullscreenSubtitle');
  const art = STATE.catalog[STATE.currentIndex];
  if (!modal || !art) return;

  SOUND.pop(680);
  HAPTIC.tap();

  if (img) {
    img.src = getOptimizedImageUrl(art.imageUrl, 'hd');
    img.alt = art.title;
  }
  if (title) title.textContent = art.title;
  if (subtitle) subtitle.textContent = art.subtitle || 'NAZARA Archival Edition';

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Request browser fullscreen if available
  if (!document.fullscreenElement && modal.requestFullscreen) {
    modal.requestFullscreen().catch(() => {});
  }
}

function closeFullscreenModal() {
  const modal = document.getElementById('fullscreenModal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function initFullscreenLightbox() {
  const modal = document.getElementById('fullscreenModal');
  const closeBtn = document.getElementById('fullscreenCloseBtn');

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.pop(420);
      HAPTIC.tap();
      closeFullscreenModal();
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('fullscreen-img-stage')) {
        closeFullscreenModal();
      }
    });
  }
}

function toggleSoloZoomMode() {
  const modal = document.getElementById('fullscreenModal');
  if (modal && modal.classList.contains('active')) {
    closeFullscreenModal();
  } else {
    openFullscreenModal();
  }
}

// =============================================================================
// 9. UNIFIED LUXURY BOTTOM GALLERY DOCK (HORIZONTAL SCROLL ENGINE)
// =============================================================================

function renderDockThumbnails() {
  const dockRow = document.getElementById('dockThumbnailsRow');
  if (!dockRow) return;
  dockRow.innerHTML = '';

  const total = STATE.catalog.length;
  if (!total) return;

  const totalBadge = document.getElementById('dockTotalBadge');
  if (totalBadge) totalBadge.textContent = `${total} Arts`;

  STATE.catalog.forEach((art, i) => {
    const isSelected = (i === STATE.currentIndex);

    const card = document.createElement('div');
    card.className = `dock-thumb-card ${isSelected ? 'active' : ''}`;
    card.id = `dock-thumb-${i}`;
    card.setAttribute('data-index', i);
    if (card.dataset) card.dataset.index = i;
    card.title = `${art.title} (${CONFIG.CURRENCY}${art.basePrice.toLocaleString('en-IN')})`;
    card.innerHTML = `
      <img src="${getOptimizedImageUrl(art.imageUrl, 'thumb')}" alt="${art.title}" loading="lazy">
    `;

    card.addEventListener('click', (e) => {
      e.stopPropagation();
      pauseAutoPlay();
      SOUND.pop(560);
      HAPTIC.pop();
      const targetIdx = parseInt(card.getAttribute('data-index') || (card.dataset && card.dataset.index), 10);
      const dir = targetIdx > STATE.currentIndex ? 'next' : 'prev';
      renderHeroArtwork(targetIdx, dir);
    });

    dockRow.appendChild(card);
  });
}

function syncDockSelection(activeIndex) {
  const dockRow = document.getElementById('dockThumbnailsRow');
  if (!dockRow) return;

  const cards = dockRow.querySelectorAll('.dock-thumb-card');
  cards.forEach((card, idx) => {
    const isSelected = (idx === activeIndex);
    if (isSelected) {
      card.classList.add('active');
      // Smoothly center the active circular lens in horizontal view
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      card.classList.remove('active');
    }
  });

  // Also sync collection grid if present
  syncCollectionGridSelection(activeIndex);
}

function initDockControls() {
  const leftBtn = document.getElementById('dockScrollLeftBtn');
  const rightBtn = document.getElementById('dockScrollRightBtn');
  const dockRow = document.getElementById('dockThumbnailsRow');
  const pullTrigger = document.getElementById('dockPullTrigger');
  const searchBtn = document.getElementById('btnDockSearch');
  const customizeBtn = document.getElementById('btnDockCustomize');

  // Left & Right Horizontal Scroll Buttons (दाए-बाय)
  if (leftBtn && dockRow) {
    leftBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.pop(480);
      HAPTIC.tap();
      dockRow.scrollBy({ left: -200, behavior: 'smooth' });
    });
  }

  if (rightBtn && dockRow) {
    rightBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.pop(520);
      HAPTIC.tap();
      dockRow.scrollBy({ left: 200, behavior: 'smooth' });
    });
  }

  // Pull-up Trigger to Explore All Artworks
  if (pullTrigger) {
    pullTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.pop(620);
      HAPTIC.tap();
      openCollectionDrawer();
    });
  }

  // Search button in bottom dock
  if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.pop(600);
      HAPTIC.tap();
      openCollectionDrawer(true);
    });
  }

  // Customise & Buy button in bottom dock
  if (customizeBtn) {
    customizeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      SOUND.pop(640);
      HAPTIC.tap();
      openCustomizationPanel();
    });
  }

  // Swipe UP Gesture on Bottom Dock to open full collection
  const bottomDock = document.getElementById('bottomDock');
  let dockStartY = 0;
  let dockStartX = 0;

  if (bottomDock) {
    bottomDock.addEventListener('touchstart', (e) => {
      dockStartY = e.touches[0].clientY;
      dockStartX = e.touches[0].clientX;
    }, { passive: true });

    bottomDock.addEventListener('touchend', (e) => {
      const diffY = e.changedTouches[0].clientY - dockStartY;
      const diffX = e.changedTouches[0].clientX - dockStartX;

      // Swiped UP predominantly by 35px or more
      if (diffY < -35 && Math.abs(diffY) > Math.abs(diffX)) {
        openCollectionDrawer();
      }
    }, { passive: true });
  }
}

// =============================================================================
// 9B. FULL COLLECTION & SEARCH EXPLORER DRAWER (PULL-UP ENGINE)
// =============================================================================

const COLLECTION_STATE = {
  searchQuery: '',
  selectedCategory: 'all'
};

function initCollectionDrawer() {
  const closeBtn = document.getElementById('collectionCloseBtn');
  const overlay = document.getElementById('collectionOverlay');
  const dragHandle = document.getElementById('collectionDragHandle');
  const searchInput = document.getElementById('searchArtInput');
  const clearBtn = document.getElementById('searchClearBtn');
  const categoryRow = document.getElementById('categoryChipsRow');
  const navOpenBtn = document.getElementById('navOpenCollection');

  // Initial category render
  renderDynamicCategories();

  // Navbar link trigger
  if (navOpenBtn) {
    navOpenBtn.addEventListener('click', () => {
      openCollectionDrawer();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCollectionDrawer);
  }

  if (overlay) {
    overlay.addEventListener('click', closeCollectionDrawer);
  }

  // Drag handle close & swipe down
  let drawerStartY = 0;
  if (dragHandle) {
    dragHandle.addEventListener('click', closeCollectionDrawer);
    dragHandle.addEventListener('touchstart', (e) => {
      drawerStartY = e.touches[0].clientY;
    }, { passive: true });
    dragHandle.addEventListener('touchend', (e) => {
      const diffY = e.changedTouches[0].clientY - drawerStartY;
      if (diffY > 40) {
        closeCollectionDrawer();
      }
    }, { passive: true });
  }

  // Live Search Input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      COLLECTION_STATE.searchQuery = e.target.value.trim().toLowerCase();
      if (clearBtn) {
        if (COLLECTION_STATE.searchQuery.length > 0) {
          clearBtn.classList.add('visible');
        } else {
          clearBtn.classList.remove('visible');
        }
      }
      renderCollectionGrid();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      COLLECTION_STATE.searchQuery = '';
      clearBtn.classList.remove('visible');
      searchInput.focus();
      renderCollectionGrid();
    });
  }

  // Delegated Dynamic Category Filter Chips handler
  if (categoryRow) {
    categoryRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.category-chip');
      if (!chip) return;
      SOUND.tap();
      HAPTIC.tap();
      categoryRow.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      COLLECTION_STATE.selectedCategory = chip.dataset.category || 'all';
      renderCollectionGrid();
    });
  }
}

function renderDynamicCategories() {
  const row = document.getElementById('categoryChipsRow');
  if (!row) return;

  const tagCounts = {};
  let totalCount = STATE.catalog.length;

  STATE.catalog.forEach(art => {
    (art.tags || []).forEach(tag => {
      const clean = (tag || '').trim();
      if (clean && !clean.toLowerCase().startsWith('price-') && !clean.toLowerCase().startsWith('price:')) {
        tagCounts[clean] = (tagCounts[clean] || 0) + 1;
      }
    });
  });

  row.innerHTML = '';

  // 1. All Artworks Chip
  const allBtn = document.createElement('button');
  allBtn.className = `category-chip ${COLLECTION_STATE.selectedCategory === 'all' ? 'active' : ''}`;
  allBtn.setAttribute('data-category', 'all');
  if (allBtn.dataset) allBtn.dataset.category = 'all';
  allBtn.textContent = `All Artworks (${totalCount})`;
  row.appendChild(allBtn);

  // 2. Sorted Unique Category Chips
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a]);
  sortedTags.forEach(tag => {
    const chip = document.createElement('button');
    const isActive = (COLLECTION_STATE.selectedCategory.toLowerCase() === tag.toLowerCase());
    chip.className = `category-chip ${isActive ? 'active' : ''}`;
    chip.setAttribute('data-category', tag);
    if (chip.dataset) chip.dataset.category = tag;
    chip.textContent = `${tag} (${tagCounts[tag]})`;
    row.appendChild(chip);
  });
}

function openCollectionDrawer(focusSearch = false) {
  const drawer = document.getElementById('collectionDrawer');
  const overlay = document.getElementById('collectionOverlay');
  if (!drawer || !overlay) return;

  drawer.classList.add('active');
  overlay.classList.add('active');
  document.body.classList.add('collection-open');

  renderCollectionGrid();

  if (focusSearch) {
    const searchInput = document.getElementById('searchArtInput');
    if (searchInput) {
      setTimeout(() => searchInput.focus(), 320);
    }
  }
}

function closeCollectionDrawer() {
  const drawer = document.getElementById('collectionDrawer');
  const overlay = document.getElementById('collectionOverlay');
  if (!drawer || !overlay) return;

  drawer.classList.remove('active');
  overlay.classList.remove('active');
  document.body.classList.remove('collection-open');
}

function renderCollectionGrid() {
  const grid = document.getElementById('fullCollectionGrid');
  const countEl = document.getElementById('collectionResultCount');
  if (!grid) return;

  grid.innerHTML = '';

  const { searchQuery, selectedCategory } = COLLECTION_STATE;

  const filtered = STATE.catalog.filter(art => {
    // 1. Search Query filter (title, subtitle, or tags)
    const matchesSearch = !searchQuery ||
      art.title.toLowerCase().includes(searchQuery) ||
      (art.subtitle && art.subtitle.toLowerCase().includes(searchQuery)) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery));

    // 2. Category filter
    let matchesCategory = true;
    if (selectedCategory && selectedCategory !== 'all') {
      const catLower = selectedCategory.toLowerCase();
      matchesCategory = art.tags.some(t => t.toLowerCase().includes(catLower)) ||
        art.title.toLowerCase().includes(catLower);
    }

    return matchesSearch && matchesCategory;
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${STATE.catalog.length} Masterpieces`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 45px 12px; color: var(--text-muted);">
        <p style="font-size: 1.05rem; font-weight: 600; margin-bottom: 6px; color: var(--text-main);">No paintings found</p>
        <p style="font-size: 0.8rem; color: var(--text-subtle);">Try searching for &ldquo;Krishna&rdquo;, &ldquo;Tiger&rdquo;, &ldquo;Mountain&rdquo;, or select &ldquo;All Artworks&rdquo;.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(art => {
    const catalogIdx = STATE.catalog.findIndex(a => a.id === art.id);
    const isCurrentOnWall = (catalogIdx === STATE.currentIndex);

    const card = document.createElement('div');
    card.className = `collection-card ${isCurrentOnWall ? 'active-wall' : ''}`;
    card.setAttribute('data-index', catalogIdx);
    if (card.dataset) card.dataset.index = catalogIdx;

    card.innerHTML = `
      <div class="collection-card-thumb">
        <img src="${getOptimizedImageUrl(art.imageUrl, 'thumb')}" alt="${art.title}" loading="lazy">
        <span class="card-orientation-badge">${art.aspectRatio}</span>
        ${isCurrentOnWall ? '<span class="card-view-badge">ON WALL</span>' : ''}
      </div>
      <div class="collection-card-body">
        <h4 class="card-title" title="${art.title}">${art.title}</h4>
        <span class="card-tag">${art.tags[0] || 'Fine Art'}</span>
        <div class="card-footer">
          <span class="card-price">${CONFIG.CURRENCY}${art.basePrice.toLocaleString('en-IN')}</span>
          <button class="btn-card-hang" aria-label="Display on Room Wall">${isCurrentOnWall ? 'Viewing' : 'Hang on Wall'}</button>
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      e.stopPropagation();
      pauseAutoPlay();
      SOUND.pop(640);
      HAPTIC.pop();
      renderHeroArtwork(catalogIdx);
      closeCollectionDrawer();
      showToast(`Displaying &ldquo;${art.title}&rdquo; on Living Room Wall`);
    });

    grid.appendChild(card);
  });
}

function syncCollectionGridSelection(activeIndex) {
  const cards = document.querySelectorAll('#fullCollectionGrid .collection-card');
  cards.forEach(c => {
    const idx = parseInt(c.dataset.index, 10);
    const isWall = (idx === activeIndex);
    if (isWall) {
      c.classList.add('active-wall');
      const thumb = c.querySelector('.collection-card-thumb');
      if (thumb && !thumb.querySelector('.card-view-badge')) {
        const badge = document.createElement('span');
        badge.className = 'card-view-badge';
        badge.textContent = 'ON WALL';
        thumb.appendChild(badge);
      }
      const hangBtn = c.querySelector('.btn-card-hang');
      if (hangBtn) hangBtn.textContent = 'Viewing';
    } else {
      c.classList.remove('active-wall');
      const badge = c.querySelector('.card-view-badge');
      if (badge) badge.remove();
      const hangBtn = c.querySelector('.btn-card-hang');
      if (hangBtn) hangBtn.textContent = 'Hang on Wall';
    }
  });
}

// =============================================================================
// 10. DETAILED CUSTOMIZATION PANEL & LIVE PRICING
// =============================================================================

const SIZE_PRESETS = {
  landscape: [
    { label: 'Medium (24x18")', priceDiff: 0 },
    { label: 'Large (36x24")', priceDiff: 1500 },
    { label: 'Extra Large (48x36")', priceDiff: 3000 }
  ],
  portrait: [
    { label: 'Medium (18x24")', priceDiff: 0 },
    { label: 'Large (24x36")', priceDiff: 1500 },
    { label: 'Extra Large (36x48")', priceDiff: 3000 }
  ],
  square: [
    { label: 'Medium (24x24")', priceDiff: 0 },
    { label: 'Large (36x36")', priceDiff: 1500 },
    { label: 'Extra Large (44x44")', priceDiff: 3000 }
  ]
};

const FRAME_NAMES = {
  gold: 'Warm Gold Metallic',
  black: 'Matte Charcoal Black',
  walnut: 'Walnut Wood Grain',
  frameless: 'Frameless Gallery Wrap'
};

function getSelectedSizeObj(art) {
  if (art && art.customSizes && art.customSizes.length > 0) {
    const idx = Math.min(STATE.selection.sizeIdx, art.customSizes.length - 1);
    return art.customSizes[idx] || art.customSizes[0];
  }
  const sizes = SIZE_PRESETS[art ? art.aspectRatio : 'portrait'] || SIZE_PRESETS.portrait;
  const idx = Math.min(STATE.selection.sizeIdx, sizes.length - 1);
  return sizes[idx] || sizes[0];
}

function populateCustomizationPanel(artwork) {
  if (!artwork) return;

  document.getElementById('viewingTitle').textContent = artwork.title;
  document.getElementById('viewingSubtitle').textContent = artwork.subtitle || 'Original Museum Archival Print';

  const aspectLabel = artwork.aspectRatio.charAt(0).toUpperCase() + artwork.aspectRatio.slice(1);
  const ratioStr = artwork.aspectRatio === 'landscape' ? '4:3' : (artwork.aspectRatio === 'square' ? '1:1' : '3:4');
  document.getElementById('viewingOrientationBadge').textContent = `${aspectLabel} (${ratioStr})`;
  document.getElementById('viewingCategoryBadge').textContent = artwork.tags[0] || 'Fine Art';

  const sizeGrid = document.getElementById('sizeOptionsGrid');
  sizeGrid.innerHTML = '';

  if (artwork.customSizes && artwork.customSizes.length > 0) {
    // Specific custom sizes defined on Blogger
    artwork.customSizes.forEach((s, idx) => {
      const isSelected = (idx === Math.min(STATE.selection.sizeIdx, artwork.customSizes.length - 1));
      const btn = document.createElement('button');
      btn.className = `size-btn ${isSelected ? 'active' : ''}`;
      btn.setAttribute('data-size-idx', idx);
      if (btn.dataset) btn.dataset.sizeIdx = idx;
      btn.innerHTML = `
        <span class="size-title">${s.label}</span>
        <span class="size-price-diff">${CONFIG.CURRENCY}${s.price.toLocaleString('en-IN')}</span>
      `;

      btn.addEventListener('click', () => {
        SOUND.tap();
        HAPTIC.tap();
        sizeGrid.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        STATE.selection.sizeIdx = idx;
        recomputePrice();
      });

      sizeGrid.appendChild(btn);
    });
  } else {
    // Architectural sizing presets
    const sizes = SIZE_PRESETS[artwork.aspectRatio] || SIZE_PRESETS.portrait;
    sizes.forEach((s, idx) => {
      const isSelected = (idx === Math.min(STATE.selection.sizeIdx, sizes.length - 1));
      const btn = document.createElement('button');
      btn.className = `size-btn ${isSelected ? 'active' : ''}`;
      btn.setAttribute('data-size-idx', idx);
      if (btn.dataset) btn.dataset.sizeIdx = idx;
      btn.innerHTML = `
        <span class="size-title">${s.label}</span>
        <span class="size-price-diff">${s.priceDiff === 0 ? 'Base Price' : `+${CONFIG.CURRENCY}${s.priceDiff.toLocaleString('en-IN')}`}</span>
      `;

      btn.addEventListener('click', () => {
        SOUND.tap();
        HAPTIC.tap();
        sizeGrid.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        STATE.selection.sizeIdx = idx;
        recomputePrice();
      });

      sizeGrid.appendChild(btn);
    });
  }

  recomputePrice();
}

function recomputePrice() {
  const artwork = STATE.catalog[STATE.currentIndex];
  if (!artwork) return;

  let rawSubtotal = 0;
  let mrp = 0;

  if (artwork.customSizes && artwork.customSizes.length > 0) {
    const sObj = getSelectedSizeObj(artwork);
    rawSubtotal = sObj.price + STATE.selection.materialPriceDiff;
    mrp = sObj.mrp || (Math.round((sObj.price * 1.55) / 100) * 100 - 1);
  } else {
    const sizes = SIZE_PRESETS[artwork.aspectRatio] || SIZE_PRESETS.portrait;
    const sObj = sizes[Math.min(STATE.selection.sizeIdx, sizes.length - 1)] || sizes[0];
    rawSubtotal = artwork.basePrice + sObj.priceDiff + STATE.selection.materialPriceDiff;
    mrp = (artwork.mrp ? (artwork.mrp + sObj.priceDiff) : (Math.round((rawSubtotal * 1.55) / 100) * 100 - 1));
  }

  // Calculate Coupon Discount if applied
  let couponDiscount = 0;
  if (STATE.appliedCoupon) {
    const c = STATE.appliedCoupon;
    if (c.minOrder && rawSubtotal < c.minOrder) {
      couponDiscount = 0;
    } else if (c.type === 'percent') {
      couponDiscount = Math.round(rawSubtotal * (c.value / 100));
    } else {
      couponDiscount = Math.min(rawSubtotal, c.value);
    }
    c.discountAmount = couponDiscount;
  }

  const finalPrice = Math.max(0, rawSubtotal - couponDiscount);
  STATE.selection.rawSubtotal = rawSubtotal;
  STATE.selection.mrp = mrp;
  STATE.selection.computedPrice = finalPrice;

  // Update Live Price Readouts
  const livePriceEl = document.getElementById('viewingLivePrice');
  const liveMrpEl = document.getElementById('viewingLiveMrp');
  const discountBadgeEl = document.getElementById('viewingDiscountBadge');
  const savingsTextEl = document.getElementById('viewingSavingsText');
  const dockArtPrice = document.getElementById('dockArtPrice');
  const dockArtMrp = document.getElementById('dockArtMrp');
  const upiPayableEl = document.getElementById('upiPayableAmount');

  if (livePriceEl) livePriceEl.textContent = `${CONFIG.CURRENCY}${finalPrice.toLocaleString('en-IN')}`;
  if (liveMrpEl) liveMrpEl.textContent = `${CONFIG.CURRENCY}${mrp.toLocaleString('en-IN')}`;
  
  const discountPercent = Math.max(5, Math.round(((mrp - finalPrice) / mrp) * 100));
  if (discountBadgeEl) discountBadgeEl.textContent = `${discountPercent}% OFF`;
  if (savingsTextEl) savingsTextEl.textContent = `You save ${CONFIG.CURRENCY}${(mrp - finalPrice).toLocaleString('en-IN')} on this archival edition`;

  if (dockArtPrice) dockArtPrice.textContent = `${CONFIG.CURRENCY}${finalPrice.toLocaleString('en-IN')}`;
  if (dockArtMrp) dockArtMrp.textContent = `${CONFIG.CURRENCY}${mrp.toLocaleString('en-IN')}`;
  if (upiPayableEl) upiPayableEl.textContent = `${CONFIG.CURRENCY}${finalPrice.toLocaleString('en-IN')}`;

  if (STATE.isQrPaymentSelected && typeof updateUpiQr === 'function') {
    updateUpiQr(finalPrice);
  }
}

function openCustomizationPanel(e) {
  if (e) {
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
  }
  const panel = document.getElementById('panelNowViewing');
  if (panel) {
    panel.classList.add('expanded');
    document.body.classList.add('panel-sheet-open');
  }
}

function initCustomizerControls() {
  const expandBtn = document.getElementById('btnDockCustomize') || document.getElementById('btnExpandCustomize');
  const closeBtn = document.getElementById('panelCloseMobile');
  const dragHandle = document.getElementById('panelDragHandle');

  if (expandBtn) {
    expandBtn.addEventListener('click', openCustomizationPanel);
    expandBtn.addEventListener('touchend', openCustomizationPanel);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCustomizationPanel);
    closeBtn.addEventListener('touchend', closeCustomizationPanel);
  }

  if (dragHandle) {
    dragHandle.addEventListener('click', closeCustomizationPanel);
    dragHandle.addEventListener('touchend', closeCustomizationPanel);
  }

  // Materials Selector
  const materialPills = document.querySelectorAll('.material-pill');
  materialPills.forEach(pill => {
    pill.addEventListener('click', () => {
      SOUND.tap();
      HAPTIC.tap();
      materialPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      STATE.selection.material = pill.dataset.material;
      STATE.selection.materialPriceDiff = parseInt(pill.dataset.diff, 10) || 0;
      recomputePrice();
    });
  });

  // Add to Cart Action
  const btnAddToCart = document.getElementById('btnPanelAddToCart');
  if (btnAddToCart) {
    btnAddToCart.addEventListener('click', () => {
      SOUND.chime();
      HAPTIC.success();
      const art = STATE.catalog[STATE.currentIndex];
      if (!art) return;

      const sizeObj = getSelectedSizeObj(art);

      addToCart({
        id: `${art.id}-${STATE.selection.sizeIdx}-${STATE.selection.material}`,
        title: art.title,
        imageUrl: art.imageUrl,
        sizeLabel: sizeObj.label,
        material: STATE.selection.material.toUpperCase(),
        mrp: STATE.selection.mrp || (sObj.mrp || Math.round((sObj.price * 1.55) / 100) * 100 - 1),
        price: STATE.selection.rawSubtotal || sObj.price,
        qty: 1
      });
    });
  }

  // Buy Now on WhatsApp Action (Direct high-definition photo link + specs)
  const btnBuyNow = document.getElementById('btnPanelBuyNow');
  if (btnBuyNow) {
    btnBuyNow.addEventListener('click', () => {
      SOUND.chime();
      HAPTIC.success();
      const art = STATE.catalog[STATE.currentIndex];
      if (!art) return;

      const sizeObj = getSelectedSizeObj(art);

      const singleItem = {
        title: art.title,
        sizeLabel: sizeObj.label,
        material: STATE.selection.material.toUpperCase(),
        mrp: STATE.selection.mrp,
        price: STATE.selection.rawSubtotal || sObj.price,
        imageUrl: getOptimizedImageUrl(art.imageUrl, 'hd'),
        qty: 1
      };

      triggerWhatsAppCheckout([singleItem], STATE.selection.computedPrice);
    });
  }

  // Fullscreen Solo View Button
  const btnToggleZoom = document.getElementById('btnToggleZoom');
  if (btnToggleZoom) {
    btnToggleZoom.addEventListener('click', () => {
      closeCustomizationPanel();
      openFullscreenModal();
    });
  }

  // Share Artwork Button
  document.getElementById('btnShareArtwork').addEventListener('click', () => {
    const art = STATE.catalog[STATE.currentIndex];
    if (!art) return;

    const shareData = {
      title: `${CONFIG.BRAND_NAME}: ${art.title}`,
      text: `Check out this painting "${art.title}" from ${CONFIG.BRAND_NAME} Art Gallery!`,
      url: window.location.href
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('Link copied to clipboard!');
      });
    } else {
      showToast('Link ready!');
    }
  });
}

function closeCustomizationPanel() {
  const panel = document.getElementById('panelNowViewing');
  if (panel) {
    panel.classList.remove('expanded');
    document.body.classList.remove('panel-sheet-open');
  }
}

// =============================================================================
// 11. SHOPPING CART SYSTEM & WHATSAPP CHECKOUT
// =============================================================================

function initCartSystem() {
  try {
    const saved = localStorage.getItem('nazara_cart_items');
    if (saved) {
      STATE.cart = JSON.parse(saved);
      updateCartUI();
    }
  } catch (e) {
    console.warn('[NAZARA] localStorage notice:', e);
  }

  // Cart Drawer open/close triggers
  document.getElementById('cartTrigger').addEventListener('click', openCartDrawer);
  document.getElementById('cartDrawerClose').addEventListener('click', closeCartDrawer);
  document.getElementById('cartOverlay').addEventListener('click', closeCartDrawer);

  // Clear Cart
  document.getElementById('btnClearCart').addEventListener('click', () => {
    STATE.cart = [];
    saveCart();
    updateCartUI();
    showToast('Cart cleared');
  });

  // Checkout Entire Cart on WhatsApp
  document.getElementById('btnCheckoutWhatsApp').addEventListener('click', () => {
    if (!STATE.cart.length) {
      showToast('Your cart is empty!');
      return;
    }
    const rawSubtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let couponDiscount = 0;
    if (STATE.appliedCoupon && rawSubtotal > 0) {
      const c = STATE.appliedCoupon;
      if (c.minOrder && rawSubtotal < c.minOrder) {
        couponDiscount = 0;
      } else if (c.type === 'percent') {
        couponDiscount = Math.round(rawSubtotal * (c.value / 100));
      } else {
        couponDiscount = Math.min(rawSubtotal, c.value);
      }
      STATE.appliedCoupon.discountAmount = couponDiscount;
    }
    const finalTotal = Math.max(0, rawSubtotal - couponDiscount);
    triggerWhatsAppCheckout(STATE.cart, finalTotal);
  });
}

function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
  updateCartUI();
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('active');
  document.getElementById('cartOverlay').classList.remove('active');
}

function addToCart(item) {
  const existing = STATE.cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    STATE.cart.push(item);
  }

  saveCart();
  updateCartUI();
  showToast(`Added "${item.title}" to Cart`);

  // Pop animation on cart badge
  const badge = document.getElementById('cartCountBadge');
  badge.style.transform = 'scale(1.35)';
  setTimeout(() => badge.style.transform = 'scale(1)', 220);
}

function saveCart() {
  try {
    localStorage.setItem('nazara_cart_items', JSON.stringify(STATE.cart));
  } catch (e) {
    console.warn('[NAZARA] localStorage write notice:', e);
  }
}

function updateCartUI() {
  const container = document.getElementById('cartItemsContainer');
  const countBadge = document.getElementById('cartCountBadge');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotalPayable');
  const originalMrpEl = document.getElementById('cartOriginalMrpTotal');
  const discountLine = document.getElementById('cartDiscountLine');
  const discountAmountEl = document.getElementById('cartDiscountAmount');
  const savingsBanner = document.getElementById('cartSavingsBanner');
  const savingsTextEl = document.getElementById('cartTotalSavingsText');
  const couponBadge = document.getElementById('cartCouponBadge');
  const couponBadgeText = document.getElementById('cartCouponBadgeText');

  const totalCount = STATE.cart.reduce((sum, item) => sum + item.qty, 0);
  const rawSubtotal = STATE.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const totalMrp = STATE.cart.reduce((sum, item) => {
    const itemMrp = item.mrp || Math.round((item.price * 1.55) / 100) * 100 - 1;
    return sum + (itemMrp * item.qty);
  }, 0);

  let couponDiscount = 0;
  if (STATE.appliedCoupon && rawSubtotal > 0) {
    const c = STATE.appliedCoupon;
    if (c.minOrder && rawSubtotal < c.minOrder) {
      couponDiscount = 0;
    } else if (c.type === 'percent') {
      couponDiscount = Math.round(rawSubtotal * (c.value / 100));
    } else {
      couponDiscount = Math.min(rawSubtotal, c.value);
    }
    c.discountAmount = couponDiscount;
  }

  const finalPayable = Math.max(0, rawSubtotal - couponDiscount);
  const totalSavings = Math.max(0, (totalMrp - rawSubtotal) + couponDiscount);

  if (countBadge) countBadge.textContent = totalCount;
  if (subtotalEl) subtotalEl.textContent = `${CONFIG.CURRENCY}${rawSubtotal.toLocaleString('en-IN')}`;
  if (totalEl) totalEl.textContent = `${CONFIG.CURRENCY}${finalPayable.toLocaleString('en-IN')}`;

  if (originalMrpEl) {
    originalMrpEl.textContent = `${CONFIG.CURRENCY}${totalMrp.toLocaleString('en-IN')}`;
  }

  if (STATE.appliedCoupon && couponDiscount > 0) {
    if (discountLine) discountLine.style.display = 'flex';
    if (discountAmountEl) discountAmountEl.textContent = `-${CONFIG.CURRENCY}${couponDiscount.toLocaleString('en-IN')}`;
    if (couponBadge) couponBadge.style.display = 'flex';
    if (couponBadgeText) couponBadgeText.textContent = `${STATE.appliedCoupon.code} (${STATE.appliedCoupon.value}${STATE.appliedCoupon.type === 'percent' ? '%' : '₹'} OFF)`;
  } else {
    if (discountLine) discountLine.style.display = 'none';
    if (couponBadge) couponBadge.style.display = 'none';
  }

  if (savingsBanner && totalSavings > 0) {
    savingsBanner.style.display = 'block';
    if (savingsTextEl) savingsTextEl.textContent = `${CONFIG.CURRENCY}${totalSavings.toLocaleString('en-IN')}`;
  } else if (savingsBanner) {
    savingsBanner.style.display = 'none';
  }

  if (!STATE.cart.length) {
    container.innerHTML = `<div class="cart-empty-message">Your gallery cart is currently empty.<br>Browse artworks on the room wall and add your favorites!</div>`;
    return;
  }

  container.innerHTML = '';
  STATE.cart.forEach((item, idx) => {
    const itemMrp = item.mrp || Math.round((item.price * 1.55) / 100) * 100 - 1;
    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <img class="cart-item-thumb" src="${getOptimizedImageUrl(item.imageUrl, 'thumb')}" alt="${item.title}">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.title}</h4>
        <div class="cart-item-specs">${item.sizeLabel} &bull; ${item.material}</div>
        <div class="cart-item-bottom">
          <div class="cart-qty-ctrls">
            <button class="qty-btn" data-act="dec" data-idx="${idx}">&minus;</button>
            <span class="qty-display">${item.qty}</span>
            <button class="qty-btn" data-act="inc" data-idx="${idx}">&plus;</button>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end;">
            <span style="font-size:0.75rem; color: var(--text-subtle); text-decoration:line-through;">${CONFIG.CURRENCY}${(itemMrp * item.qty).toLocaleString('en-IN')}</span>
            <span class="cart-item-price">${CONFIG.CURRENCY}${(item.price * item.qty).toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
      <button class="cart-item-delete" data-idx="${idx}" aria-label="Remove Item">&times;</button>
    `;

    row.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.idx, 10);
        if (btn.dataset.act === 'inc') {
          STATE.cart[i].qty += 1;
        } else {
          STATE.cart[i].qty -= 1;
          if (STATE.cart[i].qty <= 0) STATE.cart.splice(i, 1);
        }
        saveCart();
        updateCartUI();
      });
    });

    row.querySelector('.cart-item-delete').addEventListener('click', () => {
      STATE.cart.splice(idx, 1);
      saveCart();
      updateCartUI();
    });

    container.appendChild(row);
  });
}

/**
 * Direct WhatsApp Order Generator with full specifications & customer delivery details.
 */
function getCustomerDetails() {
  const nameInput = document.getElementById('custNameInput');
  const phoneInput = document.getElementById('custPhoneInput');
  const cityInput = document.getElementById('custCityInput');

  return {
    name: nameInput ? nameInput.value.trim() : '',
    phone: phoneInput ? phoneInput.value.trim() : '',
    city: cityInput ? cityInput.value.trim() : ''
  };
}

function initCustomerInputs() {
  const nameInput = document.getElementById('custNameInput');
  const phoneInput = document.getElementById('custPhoneInput');
  const cityInput = document.getElementById('custCityInput');

  try {
    const saved = localStorage.getItem('nazara_cust_info');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (nameInput && parsed.name) nameInput.value = parsed.name;
      if (phoneInput && parsed.phone) phoneInput.value = parsed.phone;
      if (cityInput && parsed.city) cityInput.value = parsed.city;
    }
  } catch (e) {}

  const saveInfo = () => {
    try {
      const info = {
        name: nameInput ? nameInput.value.trim() : '',
        phone: phoneInput ? phoneInput.value.trim() : '',
        city: cityInput ? cityInput.value.trim() : ''
      };
      localStorage.setItem('nazara_cust_info', JSON.stringify(info));
    } catch (e) {}
  };

  if (nameInput) nameInput.addEventListener('input', saveInfo);
  if (phoneInput) phoneInput.addEventListener('input', saveInfo);
  if (cityInput) cityInput.addEventListener('input', saveInfo);
}

// =============================================================================
// COUPON & REFERRAL COMMISSION ENGINE
// =============================================================================

function applyCoupon(codeStr) {
  if (!codeStr || typeof codeStr !== 'string') {
    showToast('⚠️ Please enter a coupon or referral code');
    return false;
  }

  const cleanCode = codeStr.trim().toUpperCase();
  if (!cleanCode) {
    showToast('⚠️ Please enter a valid coupon code');
    return false;
  }

  let matchedCoupon = COUPONS[cleanCode];

  // Dynamic Creator/Partner Pattern Parser: e.g. AMAN20, RAHUL10, FESTIVE15, PROMO25
  if (!matchedCoupon) {
    const dynMatch = cleanCode.match(/^([A-Z0-9]{2,15}?)(5|10|15|20|25|30|50)$/i);
    if (dynMatch) {
      const partnerName = dynMatch[1];
      const discountPct = parseInt(dynMatch[2], 10);
      matchedCoupon = {
        type: 'percent',
        value: discountPct,
        label: `Partner Referral (${discountPct}% OFF)`,
        partner: `Promoter ${partnerName}`
      };
      COUPONS[cleanCode] = matchedCoupon;
    } else if (cleanCode.length >= 4 && /^[A-Z0-9_-]+$/.test(cleanCode)) {
      matchedCoupon = {
        type: 'percent',
        value: 10,
        label: 'Partner Referral (10% OFF)',
        partner: `Affiliate / Promoter [${cleanCode}]`
      };
      COUPONS[cleanCode] = matchedCoupon;
    }
  }

  if (!matchedCoupon) {
    SOUND.pop(280);
    HAPTIC.tap();
    showToast('⚠️ Invalid coupon code. Try NAZARA20 or SPECIAL10');
    return false;
  }

  STATE.appliedCoupon = {
    code: cleanCode,
    type: matchedCoupon.type,
    value: matchedCoupon.value,
    label: matchedCoupon.label,
    partner: matchedCoupon.partner || 'Direct / Partner',
    minOrder: matchedCoupon.minOrder || 0,
    discountAmount: 0
  };

  // Update UI Elements
  const appliedCard = document.getElementById('couponAppliedCard');
  const appliedTitle = document.getElementById('appliedCouponTitle');
  const appliedDesc = document.getElementById('appliedCouponDesc');
  const couponInput = document.getElementById('couponCodeInput');
  const cartCouponInput = document.getElementById('cartCouponInput');

  if (couponInput) couponInput.value = cleanCode;
  if (cartCouponInput) cartCouponInput.value = cleanCode;

  if (appliedCard) {
    appliedCard.style.display = 'flex';
    if (appliedTitle) appliedTitle.textContent = `${cleanCode} Applied!`;
    const discountText = matchedCoupon.type === 'percent' ? `${matchedCoupon.value}% Extra Discount` : `${CONFIG.CURRENCY}${matchedCoupon.value} Flat OFF`;
    if (appliedDesc) appliedDesc.textContent = `${discountText} • Ref: ${matchedCoupon.partner}`;
  }

  SOUND.chime();
  HAPTIC.success();
  showToast(`🎉 Coupon "${cleanCode}" Applied! Extra savings unlocked.`);

  recomputePrice();
  updateCartUI();
  return true;
}

function removeCoupon() {
  STATE.appliedCoupon = null;

  const appliedCard = document.getElementById('couponAppliedCard');
  const couponInput = document.getElementById('couponCodeInput');
  const cartCouponInput = document.getElementById('cartCouponInput');
  const cartCouponBadge = document.getElementById('cartCouponBadge');

  if (appliedCard) appliedCard.style.display = 'none';
  if (cartCouponBadge) cartCouponBadge.style.display = 'none';
  if (couponInput) couponInput.value = '';
  if (cartCouponInput) cartCouponInput.value = '';

  SOUND.pop(380);
  HAPTIC.tap();
  showToast('Coupon removed');

  recomputePrice();
  updateCartUI();
}

function initCouponSystem() {
  const btnApply = document.getElementById('btnApplyCoupon');
  const input = document.getElementById('couponCodeInput');
  const btnRemove = document.getElementById('btnRemoveCoupon');
  const chipsRow = document.getElementById('quickCouponsRow');

  const btnCartApply = document.getElementById('btnCartApplyCoupon');
  const cartInput = document.getElementById('cartCouponInput');
  const btnCartRemove = document.getElementById('btnCartRemoveCoupon');

  if (btnApply && input) {
    btnApply.addEventListener('click', () => {
      applyCoupon(input.value);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCoupon(input.value);
      }
    });
  }

  if (btnRemove) {
    btnRemove.addEventListener('click', removeCoupon);
  }

  if (chipsRow) {
    chipsRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.quick-coupon-chip');
      if (chip) {
        const code = chip.getAttribute('data-code') || (chip.dataset ? chip.dataset.code : null);
        if (code) {
          SOUND.tap();
          applyCoupon(code);
        }
      }
    });
  }

  if (btnCartApply && cartInput) {
    btnCartApply.addEventListener('click', () => {
      applyCoupon(cartInput.value);
    });
    cartInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCoupon(cartInput.value);
      }
    });
  }

  if (btnCartRemove) {
    btnCartRemove.addEventListener('click', removeCoupon);
  }
}

// =============================================================================
// INSTANT UPI QR CODE PAYMENT ENGINE
// =============================================================================

function updateUpiQr(amount) {
  const qrImg = document.getElementById('upiQrImage');
  const upiPayableEl = document.getElementById('upiPayableAmount');
  if (!amount || amount <= 0) return;

  const payableAmt = Math.round(amount);
  if (upiPayableEl) upiPayableEl.textContent = `${CONFIG.CURRENCY}${payableAmt.toLocaleString('en-IN')}`;

  const upiUri = `upi://pay?pa=${CONFIG.UPI_VPA}&pn=NAZARA%20ART%20GALLERY&am=${payableAmt}&cu=INR&tn=Nazara%20Art%20Order`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(upiUri)}`;

  if (qrImg) {
    qrImg.src = qrUrl;
  }
}

function initQrPaymentSystem() {
  const toggle = document.getElementById('enableQrToggle');
  const card = document.getElementById('upiQrCard');
  const copyBtn = document.getElementById('btnCopyVpa');

  if (toggle && card) {
    toggle.addEventListener('change', () => {
      if (toggle.checked) {
        STATE.isQrPaymentSelected = true;
        card.style.display = 'flex';
        updateUpiQr(STATE.selection.computedPrice);
        SOUND.tap();
        HAPTIC.pop();
        showToast('📱 Scan & Pay via any UPI App enabled');
      } else {
        STATE.isQrPaymentSelected = false;
        card.style.display = 'none';
        SOUND.tap();
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(CONFIG.UPI_VPA).then(() => {
          SOUND.pop(620);
          HAPTIC.tap();
          showToast(`UPI ID Copied: ${CONFIG.UPI_VPA}`);
        });
      } else {
        showToast(`UPI ID: ${CONFIG.UPI_VPA}`);
      }
    });
  }
}

/**
 * Direct WhatsApp Order Generator with full specifications, coupon tracking, and instant delivery details.
 */
function triggerWhatsAppCheckout(items, totalAmount) {
  const cust = getCustomerDetails();

  let text = `*✦ NEW ORDER - ${CONFIG.BRAND_NAME} ART GALLERY ✦*\n`;
  text += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;

  let totalMrp = 0;
  let rawSubtotal = 0;

  items.forEach((item, index) => {
    const itemMrp = item.mrp || Math.round((item.price * 1.55) / 100) * 100 - 1;
    totalMrp += (itemMrp * item.qty);
    rawSubtotal += (item.price * item.qty);

    text += `*${index + 1}. ${item.title}*\n`;
    text += `• Selected Size: ${item.sizeLabel}\n`;
    if (item.material) text += `• Material: ${item.material}\n`;
    text += `• Original MRP: ${CONFIG.CURRENCY}${itemMrp.toLocaleString('en-IN')}\n`;
    text += `• Deal Price: ${CONFIG.CURRENCY}${item.price.toLocaleString('en-IN')} × ${item.qty} = ${CONFIG.CURRENCY}${(item.price * item.qty).toLocaleString('en-IN')}\n`;
    text += `• Artwork Photo Link:\n${item.imageUrl}\n\n`;
  });

  // Coupon & Partner Referral Commission Tracking
  if (STATE.appliedCoupon) {
    const c = STATE.appliedCoupon;
    text += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*COUPON & REFERRAL TRACKING:*\n`;
    text += `• Coupon Code Applied: ${c.code}\n`;
    text += `• Extra Discount Given: -${CONFIG.CURRENCY}${(c.discountAmount || 0).toLocaleString('en-IN')}${c.type === 'percent' ? ` (${c.value}% OFF)` : ''}\n`;
    text += `• Promoter / Referral Tag: [REF: ${c.code}]\n`;
    text += `• Partner / Channel: ${c.partner || 'Affiliate / Creator Partner'}\n`;
    text += `• Commission Tracking: ELIGIBLE FOR PARTNER COMMISSION\n\n`;
  }

  text += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `*PAYMENT & BILLING SUMMARY:*\n`;
  text += `• Total Artworks: ${items.reduce((s, i) => s + i.qty, 0)}\n`;
  text += `• Original Total MRP: ${CONFIG.CURRENCY}${totalMrp.toLocaleString('en-IN')}\n`;
  text += `• Deal Subtotal: ${CONFIG.CURRENCY}${rawSubtotal.toLocaleString('en-IN')}\n`;
  if (STATE.appliedCoupon && STATE.appliedCoupon.discountAmount) {
    text += `• Coupon Savings: -${CONFIG.CURRENCY}${STATE.appliedCoupon.discountAmount.toLocaleString('en-IN')}\n`;
  }
  text += `• *Final Net Payable: ${CONFIG.CURRENCY}${totalAmount.toLocaleString('en-IN')}*\n`;
  text += `• Insured Express Shipping: FREE (All India)\n`;

  const paymentMode = STATE.isQrPaymentSelected ? 'UPI QR Code (Online Scan)' : 'Direct Confirmation / WhatsApp';
  text += `• Payment Mode Selected: ${paymentMode}\n\n`;

  text += `*CUSTOMER DELIVERY DETAILS:*\n`;
  text += `• Name: ${cust.name || 'Not provided yet'}\n`;
  text += `• Phone: ${cust.phone || 'Not provided yet'}\n`;
  text += `• Address / City: ${cust.city || 'Not provided yet'}\n\n`;
  text += `Mujhe yeh painting print order karni hai. Kripya confirm karein aur payment details share karein.`;

  const encoded = encodeURIComponent(text);
  const waUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(waUrl, '_blank');
}

// =============================================================================
// 12. GENERAL MODALS & TOAST NOTIFICATION
// =============================================================================

function initModals() {
  const modalOverlay = document.getElementById('infoModalOverlay');
  const modalClose = document.getElementById('infoModalClose');
  const modalTitle = document.getElementById('infoModalTitle');
  const modalBody = document.getElementById('infoModalBody');

  const openInfo = (title, content) => {
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modalOverlay.classList.add('active');
  };

  const closeInfo = () => {
    modalOverlay.classList.remove('active');
  };

  modalClose.addEventListener('click', closeInfo);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target.id === 'infoModalOverlay') closeInfo();
  });

  document.getElementById('navFraming').addEventListener('click', () => {
    openInfo('Custom Framing Standards', `
      <h4>Museum-Grade Preservation</h4>
      <p>All NAZARA prints use archival pigment inks with 100+ years lightfastness on 380 GSM cotton canvas and acid-free fine art paper.</p>
      <h4>Solid Architectural Frames</h4>
      <p>Choose between brushed champagne gold, matte charcoal black, and natural Italian walnut moulding, crafted to elevate modern living rooms and luxury bedrooms.</p>
    `);
  });

  document.getElementById('navStory').addEventListener('click', () => {
    openInfo('About NAZARA Art Gallery', `
      <h4>Pure Visual Artistry</h4>
      <p>NAZARA curates breathtaking spiritual, wildlife, and fine art masterpieces, bringing museum-grade archival prints directly to your walls with complimentary insured shipping across India.</p>
    `);
  });

  const navOpenCol = document.getElementById('navOpenCollection');
  if (navOpenCol) {
    navOpenCol.addEventListener('click', () => {
      openCollectionDrawer();
    });
  }

  const navPrints = document.getElementById('navPrints');
  if (navPrints) {
    navPrints.addEventListener('click', () => {
      openCollectionDrawer();
    });
  }

  const navShowcase = document.getElementById('navShowcase');
  if (navShowcase) {
    navShowcase.addEventListener('click', () => {
      if (STATE.isSoloZoom) toggleSoloZoomMode();
      renderHeroArtwork(0, 'prev');
    });
  }
}

function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  const text = document.getElementById('toastMessage');
  if (!toast || !text) return;
  text.innerHTML = msg;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 2600);
}

// =============================================================================
// 13. DOM INITIALIZATION
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('[NAZARA] Initializing Luxury Virtual Room Simulator...');

  // 1. Initial display with seed catalog
  renderHeroArtwork(0);
  renderDockThumbnails();

  // 2. Setup touch gestures and slider navigation
  initSliderInteractions();

  // 3. Setup Bottom Dock controls (horizontal scroll, pull up, search)
  initDockControls();

  // 4. Setup Full Collection Drawer & Search Explorer
  initCollectionDrawer();

  // 5. Setup Auto-Tour exhibition mode
  initAutoTourControls();

  // 6. Setup Customizer Drawer controls & customer inputs
  initCustomizerControls();
  initCustomerInputs();
  initCouponSystem();
  initQrPaymentSystem();

  // 7. Setup Cart system
  initCartSystem();

  // 8. Setup General Modals & Lightbox
  initModals();
  initFullscreenLightbox();

  // 9. Setup Sound Design Engine
  initSoundControls();

  // 10. Setup Room Lighting Ambience Controls
  initRoomMoodControls();

  // 11. Setup 3D Magnetic Frame Perspective
  initFrameMagneticPerspective();

  // 12. Load real uploads from Blogger Headless CMS
  initBloggerFeedLoader();

  console.log('[NAZARA] Human Craft & Sound Design Engine Active.');
});
