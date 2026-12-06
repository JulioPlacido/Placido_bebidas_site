const SUPABASE_URL = "https://saqthyehjfjthnpatzia.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhcXRoeWVoamZqdGhucGF0emlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0NTQ2MzMsImV4cCI6MjExMjAzMDYzM30.dHzE7ohC4br4kUA_eBpZh5x1-f4n_sp_1So4VPuOBR0";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const WHATSAPP_NUMBER = "5535920021388";
const DEFAULT_DRINKS_BANNER_SRC = "bebidas-fundo-azul.jpg";
const HERO_SLIDE_INTERVAL_MS = 7000;
const MAX_HERO_SLIDES = 5;

const DEFAULT_BASKET_CONFIG = {
  enableDelivery: true,
  enablePickup: true,
  enablePix: true,
  enableCash: true,
  enableCard: true,
  creditCashFeePercent: 3.69,
  debitFeePercent: 1.79,
  installments: [
    { times: 2, interestPercent: 5.99 },
    { times: 3, interestPercent: 7.99 },
    { times: 4, interestPercent: 9.99 },
    { times: 6, interestPercent: 12.99 }
  ]
};

const DEFAULT_FOOTER_SETTINGS = {
  heroSlides: [],
  heroBannerImage: "",
  heroBannerTitle: "",
  heroBannerSubtitle: "",
  bannerImage: DEFAULT_DRINKS_BANNER_SRC,
  bannerTitle: "",
  bannerSubtitle: "",
  cities: "Atendemos Agrovila Liberal, Água Preta, Palmares e regiões próximas. Consulte disponibilidade no WhatsApp.",
  citiesLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de saber se atendem na minha região.")}`,
  privacy: "Seus dados de nome e endereço são utilizados exclusivamente para o preparo e entrega do seu pedido.",
  privacyLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de tirar dúvidas sobre privacidade e atendimento.")}`,
  bars: "Condições especiais em caixas, packs e fardos para bares, restaurantes e eventos. Fale conosco pelo WhatsApp.",
  barsLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero informações de compras para bar/evento.")}`,
  wantPartnership: "Tem uma marca, evento ou ação promocional? Envie sua proposta de parceria para a equipe Plácido Bebidas.",
  wantPartnershipLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Tenho uma proposta de parceria com a Plácido Bebidas.")}`,
  becomePartner: "Seja parceiro da Plácido Bebidas e amplie suas vendas com entrega ágil e atendimento direto.",
  becomePartnerLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero ser parceiro da Plácido Bebidas.")}`,
  giftCard: "Presenteie com bebidas geladas e combos especiais! Solicite seu cartão presente pelo WhatsApp.",
  giftCardLink: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Quero comprar um Cartão Presente da Plácido Bebidas.")}`
};

const DEFAULT_SOCIAL_LINKS = {
  instagram: { image: "", url: "https://instagram.com/" },
  x: { image: "", url: "https://x.com/" },
  whatsapp: { image: "", url: `https://wa.me/${WHATSAPP_NUMBER}` }
};

const DEFAULT_COUPON_BANNER = {
  image: "",
  title: "Cupom Ativo na Loja!",
  subtitle: "Digite o código no carrinho para aplicar seu desconto"
};

const DEFAULT_TEAM_PROMO = {
  enabled: true,
  discount: 2.49,
  message: "Flamengo x Palmeiras? A casa hoje deu R$ 2,49 de desconto por esse clássico"
};

const FOOTER_MODAL_META = {
  cities: { title: "Sobre o Plácido Bebidas — Cidades Atendidas", textKey: "cities", linkKey: "citiesLink", ctaLabel: "Falar sobre entrega" },
  privacy: { title: "Sobre o Plácido Bebidas — Política de Privacidade", textKey: "privacy", linkKey: "privacyLink", ctaLabel: "Falar sobre privacidade" },
  bars: { title: "Sobre o Plácido Bebidas — Compras para Bares", textKey: "bars", linkKey: "barsLink", ctaLabel: "Falar para bares" },
  wantPartnership: { title: "Parcerias — Quero uma parceria", textKey: "wantPartnership", linkKey: "wantPartnershipLink", ctaLabel: "Enviar parceria" },
  becomePartner: { title: "Parcerias — Quero ser parceiro", textKey: "becomePartner", linkKey: "becomePartnerLink", ctaLabel: "Quero ser parceiro" },
  giftCard: { title: "Cartão Presente — Compre Aqui", textKey: "giftCard", linkKey: "giftCardLink", ctaLabel: "Comprar cartão presente" }
};

const CATEGORIES = [
  "Cervejas", "Whisky", "Gins", "Cachaças", "Licor",
  "Copão", "Energéticos", "Refrigerantes", "Não Alcoolicos", "Aperitivos", "Kits Churrasco"
];

const BEER_SUBCATEGORIES = [
  "Brahma", "Skol", "Spaten", "Antarctica", "Budweiser", "Cabaré", "Cacildis",
  "Corona", "Crystal", "Gatorade", "Guaraná Antarctica", "H2O", "IT", "Itaipava",
  "Lokal", "Michelob", "Original", "Pepsi", "Petra", "Red Bull", "Skol Beats",
  "Soda", "Stella Artois", "Tnt", "Tônica", "Smirnoff", "51", "Coca Cola",
  "Eisenbahn", "Amstel", "Kaiser", "Devassa", "Glacial", "Schin", "Bavaria",
  "Fanta", "Monster", "Schweppes" 
];

const DEFAULT_SUBCATEGORIES = {
  "Cervejas": BEER_SUBCATEGORIES.map(name => ({ name, image: "" })),
  "Whisky": [{ name: "Garrafa", image: "" }, { name: "Dose / Copo", image: "" }],
  "Gins": [{ name: "Garrafa", image: "" }, { name: "Dose / Copo", image: "" }],
  "Copão": [{ name: "Tradicional", image: "" }, { name: "Especial", image: "" }],
  "Licor": [{ name: "Garrafa", image: "" }],
  "Aperitivos": [{ name: "Garrafa", image: "" }],
  "Kits": [{ name: "Combo", image: "" }],
  "Churrasco": [{ name: "Carvão e Acendedor", image: "" }, { name: "Utensílios", image: "" }],
  "Não Alcoólicos": [{ name: "Água", image: "" }, { name: "Energético", image: "" }, { name: "Suco", image: "" }],
  "Refrigerantes": [{ name: "Lata", image: "" }, { name: "Garrafa / Pet", image: "" }]
};

const DEFAULT_PRODUCTS = [
  { id: 1, name: "Spaten", category: "Cervejas", subcategory: "Spaten", size: "350ml", image: "", warmPrice: 5.50, icePrice: 6.50, promoPrice: 4.99, promoLabel: "Oferta da Semana", unavailable: false },
  { id: 2, name: "Jack Daniel's", category: "Whisky", subcategory: "Garrafa", size: "1L", image: "", warmPrice: 159.90, icePrice: 0, promoPrice: 0, promoLabel: "", unavailable: false },
  { id: 3, name: "Água S/Gas", category: "Não Alcoólicos", subcategory: "Água", size: "510ml", image: "", warmPrice: 2.00, icePrice: 2.50, promoPrice: 0, promoLabel: "", unavailable: false }
];

const DEFAULT_TEAMS_NAMES = [
  "Flamengo", "Palmeiras", "Cruzeiro", "Fluminense", "Athletico-PR",
  "Bahia", "Santos", "Atlético-MG", "Red Bull Bragantino", "Vasco",
  "São Paulo", "Coritiba", "Vitória", "Corinthians", "Mirassol",
  "Botafogo", "Internacional", "Grêmio", "Remo", "Chapecoense",
  "Santa Cruz", "Sport", "Náutico", "CSA", "CRB"
];

let subcategoriesMap = JSON.parse(JSON.stringify(DEFAULT_SUBCATEGORIES));
let products = [...DEFAULT_PRODUCTS];
let brandLogoUrl = "";
let footerBwLogoUrl = "";
let footerSettings = { ...DEFAULT_FOOTER_SETTINGS };
let socialLinks = JSON.parse(JSON.stringify(DEFAULT_SOCIAL_LINKS));
let coupons = [];
let couponBanner = { ...DEFAULT_COUPON_BANNER };
let teams = DEFAULT_TEAMS_NAMES.map((name, idx) => ({ id: idx + 1, name, image: "" }));
let teamPromo = { ...DEFAULT_TEAM_PROMO };
let basketConfig = JSON.parse(JSON.stringify(DEFAULT_BASKET_CONFIG));

let cart = [];
let appliedCouponCode = "";
let activeCategory = "Todos";
let activeSubcategory = "Todas";
let fulfillmentMode = "delivery";

let heroSlideIndex = 0;
let heroCarouselTimer = null;
let heroCarouselPaused = false;
let unavailableNoticeTimer = null;

function showUnavailableNotice() {
  const banner = document.getElementById("unavailableNoticeBanner");
  if (!banner) return;
  banner.classList.add("open");
  if (unavailableNoticeTimer) clearTimeout(unavailableNoticeTimer);
  unavailableNoticeTimer = setTimeout(() => {
    hideUnavailableNotice();
  }, 3500);
}

function hideUnavailableNotice() {
  const banner = document.getElementById("unavailableNoticeBanner");
  if (banner) banner.classList.remove("open");
  if (unavailableNoticeTimer) {
    clearTimeout(unavailableNoticeTimer);
    unavailableNoticeTimer = null;
  }
}

function normalizeSubcatList(list, fallbackList) {
  const source = Array.isArray(list) && list.length ? list : fallbackList;
  return source.map(item => {
    if (typeof item === "string") return { name: item, image: "" };
    return { name: String(item?.name || "").trim(), image: String(item?.image || "").trim() };
  }).filter(item => item.name);
}

function normalizeHeroSlides(cfg) {
  const rawList = Array.isArray(cfg?.heroSlides) ? cfg.heroSlides : [];
  const clean = rawList
    .map(s => ({
      image: String(s?.image || "").trim(),
      title: String(s?.title || "").trim(),
      subtitle: String(s?.subtitle || "").trim()
    }))
    .filter(s => s.image)
    .slice(0, MAX_HERO_SLIDES);

  if (!clean.length && String(cfg?.heroBannerImage || "").trim()) {
    clean.push({
      image: String(cfg.heroBannerImage || "").trim(),
      title: String(cfg.heroBannerTitle || "").trim(),
      subtitle: String(cfg.heroBannerSubtitle || "").trim()
    });
  }
  return clean;
}

async function loadStoreData() {
  try {
    const [prodRes, coupRes, cfgRes] = await Promise.all([
      sb.from("products").select("*").order("id", { ascending: false }),
      sb.from("coupons").select("*").order("id", { ascending: false }),
      sb.from("store_config").select("*")
    ]);

    if (prodRes.data && prodRes.data.length > 0) {
      products = prodRes.data.map(r => ({
        id: Number(r.id),
        name: r.name,
        category: r.category,
        subcategory: r.subcategory || "",
        size: r.size || "",
        image: r.image || "",
        warmPrice: Number(r.warm_price || 0),
        icePrice: Number(r.ice_price || 0),
        promoPrice: Number(r.promo_price || 0),
        promoLabel: r.promo_label || "",
        unavailable: Boolean(r.unavailable)
      }));
    }

    if (coupRes.data) {
      coupons = coupRes.data.map(r => ({
        id: Number(r.id),
        code: r.code,
        type: r.type,
        value: Number(r.value),
        minOrder: Number(r.min_order || 0),
        active: Boolean(r.active)
      }));
    }

    if (cfgRes.data) {
      const cfgMap = {};
      cfgRes.data.forEach(item => { cfgMap[item.key] = item.value; });

      if (cfgMap.subcategories) {
        const merged = {};
        CATEGORIES.forEach(cat => {
          const fallback = DEFAULT_SUBCATEGORIES[cat] || [{ name: "Geral", image: "" }];
          merged[cat] = normalizeSubcatList(cfgMap.subcategories[cat], fallback);
        });
        subcategoriesMap = merged;
      }

      if (cfgMap.footerSettings) {
        footerSettings = {
          ...DEFAULT_FOOTER_SETTINGS,
          ...cfgMap.footerSettings,
          heroSlides: normalizeHeroSlides(cfgMap.footerSettings),
          bannerImage: cfgMap.footerSettings.bannerImage?.trim()
            ? cfgMap.footerSettings.bannerImage
            : DEFAULT_DRINKS_BANNER_SRC
        };
      }

      if (cfgMap.socialLinks) {
        socialLinks = {
          instagram: { ...DEFAULT_SOCIAL_LINKS.instagram, ...(cfgMap.socialLinks.instagram || {}) },
          x: { ...DEFAULT_SOCIAL_LINKS.x, ...(cfgMap.socialLinks.x || {}) },
          whatsapp: { ...DEFAULT_SOCIAL_LINKS.whatsapp, ...(cfgMap.socialLinks.whatsapp || {}) }
        };
      }

      if (cfgMap.couponBanner) {
        couponBanner = { ...DEFAULT_COUPON_BANNER, ...cfgMap.couponBanner };
      }

      if (Array.isArray(cfgMap.teams)) {
        const mapByName = new Map();
        cfgMap.teams.forEach(t => {
          if (t && t.name) mapByName.set(String(t.name).trim(), String(t.image || "").trim());
        });
        teams = DEFAULT_TEAMS_NAMES.map((name, idx) => ({
          id: idx + 1,
          name,
          image: mapByName.get(name) || ""
        }));
      }

      if (cfgMap.teamPromo) {
        teamPromo = {
          enabled: Boolean(cfgMap.teamPromo.enabled),
          discount: Math.max(0, Number(cfgMap.teamPromo.discount) || 0),
          message: String(cfgMap.teamPromo.message ?? DEFAULT_TEAM_PROMO.message)
        };
      }

      if (cfgMap.basketConfig) {
        basketConfig = {
          ...DEFAULT_BASKET_CONFIG,
          ...cfgMap.basketConfig,
          creditCashFeePercent: Number(cfgMap.basketConfig.creditCashFeePercent ?? DEFAULT_BASKET_CONFIG.creditCashFeePercent),
          debitFeePercent: Number(cfgMap.basketConfig.debitFeePercent ?? DEFAULT_BASKET_CONFIG.debitFeePercent),
          installments: Array.isArray(cfgMap.basketConfig.installments) && cfgMap.basketConfig.installments.length
            ? cfgMap.basketConfig.installments
            : DEFAULT_BASKET_CONFIG.installments
        };
      }

      if (typeof cfgMap.brandLogoUrl === "string") brandLogoUrl = cfgMap.brandLogoUrl;
      if (typeof cfgMap.footerBwLogoUrl === "string") footerBwLogoUrl = cfgMap.footerBwLogoUrl;
    }
  } catch (err) {
    console.error("Erro ao carregar dados da loja:", err);
  }
}

function formatBRL(val) {
  return Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function openBasketDrawer() {
  document.getElementById("basketDrawerBackdrop").classList.add("open");
}

function closeBasketDrawer() {
  document.getElementById("basketDrawerBackdrop").classList.remove("open");
}

function syncBasketControlsWithConfig() {
  const btnDel = document.getElementById("btnFulfillmentDelivery");
  const btnPick = document.getElementById("btnFulfillmentPickup");
  btnDel.style.display = basketConfig.enableDelivery ? "inline-flex" : "none";
  btnPick.style.display = basketConfig.enablePickup ? "inline-flex" : "none";

  if (fulfillmentMode === "delivery" && !basketConfig.enableDelivery && basketConfig.enablePickup) {
    fulfillmentMode = "pickup";
  } else if (fulfillmentMode === "pickup" && !basketConfig.enablePickup && basketConfig.enableDelivery) {
    fulfillmentMode = "delivery";
  }
  applyFulfillmentModeUI();

  const paySelect = document.getElementById("paymentMethod");
  const availableMethods = [];
  if (basketConfig.enablePix) availableMethods.push({ val: "PIX", label: "PIX" });
  if (basketConfig.enableCash) availableMethods.push({ val: "Dinheiro", label: "Dinheiro" });
  if (basketConfig.enableCard) availableMethods.push({ val: "Cartão", label: "Cartão" });
  if (!availableMethods.length) availableMethods.push({ val: "PIX", label: "PIX" });

  const prevVal = paySelect.value;
  paySelect.innerHTML = availableMethods.map(m => `<option value="${m.val}">${m.label}</option>`).join("");
  if (availableMethods.some(m => m.val === prevVal)) {
    paySelect.value = prevVal;
  }

  const cardSubSelect = document.getElementById("cardSubType");
  cardSubSelect.innerHTML = `
    <option value="debit">Débito (+${Number(basketConfig.debitFeePercent || 0).toFixed(2).replace(".", ",")}%)</option>
    <option value="credit_cash">Crédito à vista (+${Number(basketConfig.creditCashFeePercent || 0).toFixed(2).replace(".", ",")}%)</option>
    <option value="credit_installments">Crédito parcelado</option>
  `;

  const instSelect = document.getElementById("cardInstallmentsSelect");
  const instList = Array.isArray(basketConfig.installments) ? basketConfig.installments : [];
  instSelect.innerHTML = instList
    .map(ins => `${Number(ins.times)}x (+${Number(ins.interestPercent || 0).toFixed(2).replace(".", ",")}%)`)
    .map((label, idx) => `<option value="${idx}">${label}</option>`)
    .join("");

  handlePaymentMethodChange();
}

function setFulfillmentMode(mode) {
  fulfillmentMode = mode;
  applyFulfillmentModeUI();
  renderCart();
}

function applyFulfillmentModeUI() {
  const btnDel = document.getElementById("btnFulfillmentDelivery");
  const btnPick = document.getElementById("btnFulfillmentPickup");
  const addrWrap = document.getElementById("addressFieldWrap");

  btnDel.classList.toggle("active", fulfillmentMode === "delivery");
  btnPick.classList.toggle("active", fulfillmentMode === "pickup");
  addrWrap.style.display = fulfillmentMode === "delivery" ? "block" : "none";
}

function handlePaymentMethodChange() {
  const method = document.getElementById("paymentMethod").value;
  document.getElementById("trocoWrap").style.display = method === "Dinheiro" ? "block" : "none";
  document.getElementById("cardOptionsWrap").style.display = method === "Cartão" ? "grid" : "none";
  handleCardSubTypeChange();
}

function handleCardSubTypeChange() {
  const method = document.getElementById("paymentMethod").value;
  const subType = document.getElementById("cardSubType").value;
  const hasInstallments = method === "Cartão" && subType === "credit_installments" && Array.isArray(basketConfig.installments) && basketConfig.installments.length > 0;
  document.getElementById("installmentSelectWrap").style.display = hasInstallments ? "block" : "none";
  renderCart();
}

function calculateCardFeeAndDetails(amountAfterDiscounts) {
  const method = document.getElementById("paymentMethod").value;
  if (method !== "Cartão" || amountAfterDiscounts <= 0) {
    return { feeAmount: 0, feeLabel: "", paymentSummary: method, installmentInfo: null };
  }

  const subType = document.getElementById("cardSubType").value;
  if (subType === "debit") {
    const pct = Number(basketConfig.debitFeePercent || 0);
    const feeAmount = (amountAfterDiscounts * pct) / 100;
    return {
      feeAmount,
      feeLabel: `Débito ${pct.toFixed(2).replace(".", ",")}%`,
      paymentSummary: `Cartão — Débito (+${pct.toFixed(2).replace(".", ",")}%)`,
      installmentInfo: null
    };
  }

  if (subType === "credit_installments") {
    const instList = basketConfig.installments || [];
    const idx = Number(document.getElementById("cardInstallmentsSelect").value || 0);
    const chosen = instList[idx] || instList[0] || { times: 2, interestPercent: 0 };
    const times = Math.max(1, Number(chosen.times || 2));
    const pct = Number(chosen.interestPercent || 0);
    const feeAmount = (amountAfterDiscounts * pct) / 100;
    const totalWithFee = amountAfterDiscounts + feeAmount;
    const perInstallment = totalWithFee / times;
    return {
      feeAmount,
      feeLabel: `${times}x (${pct.toFixed(2).replace(".", ",")}% juros)`,
      paymentSummary: `Cartão — Crédito ${times}x de ${formatBRL(perInstallment)} (${pct.toFixed(2).replace(".", ",")}% juros)`,
      installmentInfo: { times, pct, perInstallment }
    };
  }

  const pct = Number(basketConfig.creditCashFeePercent || 0);
  const feeAmount = (amountAfterDiscounts * pct) / 100;
  return {
    feeAmount,
    feeLabel: `Crédito à vista ${pct.toFixed(2).replace(".", ",")}%`,
    paymentSummary: `Cartão — Crédito à vista (+${pct.toFixed(2).replace(".", ",")}%)`,
    installmentInfo: null
  };
}

function getActiveHeroSlides() {
  const slides = normalizeHeroSlides(footerSettings).filter(s => !s._broken);
  return slides.slice(0, MAX_HERO_SLIDES);
}

function renderHeroSlideAt(index) {
  const promoSection = document.getElementById("promoHeroSection");
  const promoImg = document.getElementById("promoHeroImg");
  const promoCaptionWrap = document.getElementById("promoHeroCaptionWrap");
  const promoTitleEl = document.getElementById("promoHeroTitle");
  const promoSubtitleEl = document.getElementById("promoHeroSubtitle");
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");
  const dotsRow = document.getElementById("heroDotsRow");

  const slides = getActiveHeroSlides();
  if (!promoSection || !promoImg) return;

  if (!slides.length) {
    stopHeroCarousel();
    promoSection.style.display = "none";
    promoImg.src = "";
    if (dotsRow) dotsRow.innerHTML = "";
    return;
  }

  heroSlideIndex = ((index % slides.length) + slides.length) % slides.length;
  const current = slides[heroSlideIndex];

  promoSection.style.display = "block";
  promoImg.src = current.image;
  promoImg.onerror = () => {
    current._broken = true;
    const remaining = getActiveHeroSlides();
    if (!remaining.length) {
      stopHeroCarousel();
      promoSection.style.display = "none";
    } else {
      renderHeroSlideAt(heroSlideIndex);
      startHeroCarousel();
    }
  };

  if (promoCaptionWrap && promoTitleEl && promoSubtitleEl) {
    if (current.title || current.subtitle) {
      promoCaptionWrap.style.display = "block";
      promoTitleEl.textContent = current.title || "";
      promoSubtitleEl.textContent = current.subtitle || "";
    } else {
      promoCaptionWrap.style.display = "none";
    }
  }

  const multiple = slides.length > 1;
  if (prevBtn) prevBtn.style.display = multiple ? "inline-flex" : "none";
  if (nextBtn) nextBtn.style.display = multiple ? "inline-flex" : "none";

  if (dotsRow) {
    dotsRow.innerHTML = multiple
      ? slides.map((_, idx) => `<button type="button" class="hero-dot-btn ${idx === heroSlideIndex ? "active" : ""}" onclick="goToHeroSlide(${idx})" aria-label="Slide ${idx + 1}"></button>`).join("")
      : "";
  }
}

function goToHeroSlide(idx) {
  renderHeroSlideAt(idx);
  startHeroCarousel();
}

function nextHeroSlide() {
  goToHeroSlide(heroSlideIndex + 1);
}

function prevHeroSlide() {
  goToHeroSlide(heroSlideIndex - 1);
}

function stopHeroCarousel() {
  if (heroCarouselTimer) {
    clearInterval(heroCarouselTimer);
    heroCarouselTimer = null;
  }
}

function startHeroCarousel() {
  stopHeroCarousel();
  const slides = getActiveHeroSlides();
  if (slides.length <= 1 || heroCarouselPaused) return;
  heroCarouselTimer = setInterval(() => {
    if (!heroCarouselPaused) {
      renderHeroSlideAt(heroSlideIndex + 1);
    }
  }, HERO_SLIDE_INTERVAL_MS);
}

function pauseHeroCarousel() {
  heroCarouselPaused = true;
}

function resumeHeroCarousel() {
  heroCarouselPaused = false;
  startHeroCarousel();
}

function applyBrandLogo() {
  const img = document.getElementById("brandLogoImg");
  const fallback = document.getElementById("brandFallback");

  const cleanLogo = String(brandLogoUrl || "").trim();
  if (cleanLogo) {
    img.onerror = () => {
      img.style.display = "none";
      fallback.style.display = "block";
    };
    img.src = cleanLogo;
    img.style.display = "block";
    fallback.style.display = "none";
  } else {
    img.removeAttribute("src");
    img.style.display = "none";
    fallback.style.display = "block";
  }

  renderFooterAndBanner();
}

function renderSocialLinksBar() {
  const items = [
    { key: "instagram", linkId: "socialLinkInstagram", imgId: "socialImgInstagram", fallbackId: "socialFallbackInstagram", defaultHref: DEFAULT_SOCIAL_LINKS.instagram.url },
    { key: "x", linkId: "socialLinkX", imgId: "socialImgX", fallbackId: "socialFallbackX", defaultHref: DEFAULT_SOCIAL_LINKS.x.url },
    { key: "whatsapp", linkId: "socialLinkWhatsapp", imgId: "socialImgWhatsapp", fallbackId: "socialFallbackWhatsapp", defaultHref: `https://wa.me/${WHATSAPP_NUMBER}` }
  ];

  items.forEach(item => {
    const data = socialLinks[item.key] || {};
    const linkEl = document.getElementById(item.linkId);
    const imgEl = document.getElementById(item.imgId);
    const fallbackEl = document.getElementById(item.fallbackId);
    if (!linkEl || !imgEl || !fallbackEl) return;

    linkEl.href = String(data.url || "").trim() || item.defaultHref;

    if (data.image) {
      imgEl.src = data.image;
      imgEl.style.display = "block";
      fallbackEl.style.display = "none";
      imgEl.onerror = () => {
        imgEl.style.display = "none";
        fallbackEl.style.display = "inline-flex";
      };
    } else {
      imgEl.style.display = "none";
      fallbackEl.style.display = "inline-flex";
    }
  });
}

function renderFooterAndBanner() {
  renderHeroSlideAt(heroSlideIndex);
  startHeroCarousel();

  const bannerSection = document.getElementById("footerBannerSection");
  const bannerImg = document.getElementById("footerBannerImg");
  const captionWrap = document.getElementById("footerBannerCaptionWrap");
  const titleEl = document.getElementById("footerBannerTitle");
  const subtitleEl = document.getElementById("footerBannerSubtitle");

  const activeBannerSrc = String(footerSettings.bannerImage || "").trim();
  if (activeBannerSrc) {
    bannerSection.style.display = "block";
    bannerImg.src = activeBannerSrc;

    const hasTitle = Boolean(String(footerSettings.bannerTitle || "").trim());
    const hasSub = Boolean(String(footerSettings.bannerSubtitle || "").trim());
    if (hasTitle || hasSub) {
      captionWrap.style.display = "block";
      titleEl.textContent = footerSettings.bannerTitle || "";
      subtitleEl.textContent = footerSettings.bannerSubtitle || "";
    } else {
      captionWrap.style.display = "none";
    }
  } else {
    bannerSection.style.display = "none";
  }

  const bwImg = document.getElementById("footerBwLogoImg");
  const bwFallback = document.getElementById("footerBwFallback");
  const effectiveFooterLogo = footerBwLogoUrl || brandLogoUrl;

  if (effectiveFooterLogo) {
    bwImg.src = effectiveFooterLogo;
    bwImg.style.display = "block";
    bwFallback.style.display = "none";
    bwImg.onerror = () => {
      bwImg.style.display = "none";
      bwFallback.style.display = "block";
    };
  } else {
    bwImg.style.display = "none";
    bwFallback.style.display = "block";
  }

  renderSocialLinksBar();
}

function openFooterInfoModal(sectionKey) {
  const meta = FOOTER_MODAL_META[sectionKey];
  if (!meta) return;
  document.getElementById("footerModalTitle").textContent = meta.title;
  document.getElementById("footerModalBody").textContent = footerSettings[meta.textKey] || "";

  const linkEl = document.getElementById("footerModalExternalLink");
  const actionsEl = document.getElementById("footerModalActions");
  const url = String(footerSettings[meta.linkKey] || "").trim();

  if (url) {
    linkEl.href = url;
    linkEl.textContent = meta.ctaLabel || "Abrir Link";
    actionsEl.style.display = "block";
  } else {
    actionsEl.style.display = "none";
  }

  document.getElementById("footerInfoModal").classList.add("open");
}

function closeFooterInfoModal() {
  document.getElementById("footerInfoModal").classList.remove("open");
}

function renderCouponBannerOnStore() {
  const bannerEl = document.getElementById("storeCouponBanner");
  const hasActiveCoupon = coupons.some(c => Boolean(c.active));

  if (!hasActiveCoupon) {
    bannerEl.style.display = "none";
    return;
  }

  bannerEl.style.display = "flex";
  const imgEl = document.getElementById("storeCouponBannerImg");
  const titleEl = document.getElementById("storeCouponBannerTitle");
  const subEl = document.getElementById("storeCouponBannerSub");

  if (couponBanner.image) {
    imgEl.src = couponBanner.image;
    imgEl.style.display = "block";
    imgEl.onerror = () => { imgEl.style.display = "none"; };
  } else {
    imgEl.style.display = "none";
  }

  titleEl.textContent = couponBanner.title || "Cupom Disponível!";
  subEl.textContent = couponBanner.subtitle || "Aplique seu código no carrinho ao finalizar o pedido";
}

function renderCategories() {
  const bar = document.getElementById("categoriesBar");
  const allCats = ["Todos", ...CATEGORIES];
  bar.innerHTML = allCats.map(cat => {
    const typeClass = cat === "Todos" ? "cat-all" : "cat-other";
    const activeClass = activeCategory === cat ? "active" : "";
    return `<button class="cat-pill ${typeClass} ${activeClass}" onclick="selectCategory('${cat}')">${cat}</button>`;
  }).join("");

  renderSubcategoriesBar();
}

function renderSubcategoriesBar() {
  const bar = document.getElementById("subcategoriesBar");
  if (activeCategory === "Todos") {
    bar.style.display = "none";
    bar.innerHTML = "";
    return;
  }

  const list = subcategoriesMap[activeCategory] || [];
  if (!list.length) {
    bar.style.display = "none";
    return;
  }

  bar.style.display = "block";
  const allActive = activeSubcategory === "Todas" ? "active" : "";

  bar.innerHTML = `
    <div class="subcat-header-row">
      <div class="subcat-title-group">
        <span class="subcat-label">Marcas / Subcategorias — ${activeCategory}:</span>
        <button class="subcat-all-btn ${allActive}" onclick="selectSubcategory('Todas')">Todas</button>
      </div>
    </div>
    <div class="subcat-cards-grid">
      ${list.map(sub => {
        const isSelected = activeSubcategory === sub.name;
        const safeSub = sub.name.replace(/'/g, "\\'");
        const visualContent = sub.image
          ? `<img src="${sub.image}" alt="${sub.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><span class="brand-subcat-fallback" style="display:none;">${sub.name}</span>`
          : `<span class="brand-subcat-fallback">${sub.name}</span>`;

        return `
          <button type="button" class="brand-subcat-card ${isSelected ? "active" : ""}" title="${sub.name}" onclick="selectSubcategory('${safeSub}')">
            ${visualContent}
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function selectCategory(cat) {
  activeCategory = cat;
  activeSubcategory = "Todas";
  renderCategories();
  renderProducts();
}

function selectSubcategory(sub) {
  activeSubcategory = sub;
  renderSubcategoriesBar();
  renderProducts();
}

function buildPriceRowsHtml(p) {
  if (p.unavailable) {
    return `
      <div class="price-option-row unavailable-row">
        <span class="opt-label promo">Item indisponível</span>
      </div>
    `;
  }

  const rows = [];

  if (p.warmPrice > 0) {
    rows.push(`
      <div class="price-option-row">
        <span class="opt-label warm">Quente</span>
        <div>
          <span class="opt-price">${formatBRL(p.warmPrice)}</span>
          <button class="btn btn-primary btn-sm" style="margin-left: 6px;" onclick="addToCart(${p.id}, 'Quente', ${p.warmPrice})">+ Pedir</button>
        </div>
      </div>
    `);
  }

  if (p.icePrice > 0) {
    rows.push(`
      <div class="price-option-row">
        <span class="opt-label ice">Gelada</span>
        <div>
          <span class="opt-price">${formatBRL(p.icePrice)}</span>
          <button class="btn btn-primary btn-sm" style="margin-left: 6px;" onclick="addToCart(${p.id}, 'Gelada', ${p.icePrice})">+ Pedir</button>
        </div>
      </div>
    `);
  }

  if (p.promoPrice > 0) {
    const label = p.promoLabel ? p.promoLabel : "Promocional";
    rows.push(`
      <div class="price-option-row promo-row">
        <span class="opt-label promo">${label}</span>
        <div>
          <span class="opt-price">${formatBRL(p.promoPrice)}</span>
          <button class="btn btn-primary btn-sm" style="margin-left: 6px;" onclick="addToCart(${p.id}, '${label.replace(/'/g, "\\'")}', ${p.promoPrice})">+ Pedir</button>
        </div>
      </div>
    `);
  }

  return rows.length ? rows.join("") : `<small>Preço não informado</small>`;
}

function renderProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const grid = document.getElementById("productsGrid");

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "Todos" || p.category === activeCategory;
    const matchSub = activeCategory === "Todos" || activeSubcategory === "Todas" || p.subcategory === activeSubcategory;
    const matchText = !query
      || p.name.toLowerCase().includes(query)
      || p.category.toLowerCase().includes(query)
      || (p.subcategory && p.subcategory.toLowerCase().includes(query))
      || (p.size && p.size.toLowerCase().includes(query));
    return matchCat && matchSub && matchText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty" style="grid-column: 1 / -1;">Nenhum produto encontrado nessa categoria, subcategoria ou busca.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const hasPromo = !p.unavailable && p.promoPrice > 0;
    const imgHtml = p.image
      ? `<img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><span class="no-img-placeholder" style="display:none;">Sem imagem</span>`
      : `<span class="no-img-placeholder">Sem imagem</span>`;

    return `
      <article class="product-card ${p.unavailable ? "is-unavailable" : ""}" ${p.unavailable ? `onclick="showUnavailableNotice()"` : ""}>
        <div class="product-img-wrap">
          ${imgHtml}
          ${hasPromo ? `<span class="promo-ribbon">${p.promoLabel || "Oferta da Semana"}</span>` : ""}
          ${p.unavailable ? `<span class="unavailable-ribbon">Item indisponível</span>` : ""}
        </div>
        <div class="product-body">
          <div class="badges-row">
            <span class="cat-tag">${p.category}</span>
            ${p.subcategory ? `<span class="subcat-tag">${p.subcategory}</span>` : ""}
          </div>
          <div>
            <h3>${p.name}</h3>
            ${p.size ? `<small>${p.size}</small>` : ""}
          </div>
          <div class="price-options">
            ${buildPriceRowsHtml(p)}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function calculateCouponDiscount(subtotal) {
  if (!appliedCouponCode || subtotal <= 0) {
    return { valid: false, discount: 0, message: "", label: "" };
  }

  const found = coupons.find(c => c.code === appliedCouponCode);
  if (!found) return { valid: false, discount: 0, message: "Cupom não encontrado.", label: "" };
  if (!found.active) return { valid: false, discount: 0, message: "Este cupom está desativado no momento.", label: "" };

  if (found.minOrder > 0 && subtotal < found.minOrder) {
    return {
      valid: false,
      discount: 0,
      message: `Pedido mínimo de ${formatBRL(found.minOrder)} para o cupom ${found.code}.`,
      label: ""
    };
  }

  const rawDiscount = found.type === "percent"
    ? (subtotal * Number(found.value)) / 100
    : Number(found.value);

  const discount = Math.min(subtotal, Math.max(0, rawDiscount));
  const label = found.type === "percent" ? `${found.code} (-${found.value}%)` : `${found.code}`;

  return {
    valid: true,
    discount,
    message: `Cupom ${found.code} aplicado! Desconto de ${formatBRL(discount)}.`,
    label
  };
}

function applyCouponCode() {
  const code = document.getElementById("couponCodeInput").value.trim().toUpperCase();
  if (!code) {
    removeAppliedCoupon();
    return;
  }

  const found = coupons.find(c => c.code === code);
  if (!found) {
    appliedCouponCode = "";
    renderCart();
    document.getElementById("couponFeedback").textContent = "Cupom inválido.";
    return;
  }

  if (!found.active) {
    appliedCouponCode = "";
    renderCart();
    document.getElementById("couponFeedback").textContent = "Esse cupom não está ativo.";
    return;
  }

  appliedCouponCode = code;
  document.getElementById("couponCodeInput").value = code;
  renderCart();
}

function removeAppliedCoupon() {
  appliedCouponCode = "";
  document.getElementById("couponCodeInput").value = "";
  renderCart();
}

function calculateTeamDiscount(selectedTeam, remainingAfterCoupon) {
  if (!selectedTeam || !teamPromo.enabled || teamPromo.discount <= 0 || remainingAfterCoupon <= 0) {
    return { active: false, discount: 0, message: "" };
  }

  const discount = Math.min(remainingAfterCoupon, Number(teamPromo.discount));
  const defaultMsg = `${selectedTeam}? A casa hoje deu ${formatBRL(teamPromo.discount)} de desconto!`;

  return {
    active: discount > 0,
    discount,
    message: teamPromo.message || defaultMsg
  };
}

function handleFavoriteTeamChange() {
  updateTeamSelectionPreview();
  renderCart();
}

function populateTeamSelect() {
  const select = document.getElementById("favoriteTeamSelect");
  const currentVal = select.value;

  select.innerHTML = [
    `<option value="">Selecione seu time do coração...</option>`,
    ...teams.map(t => `<option value="${t.name}">${t.name}</option>`)
  ].join("");

  if (currentVal && teams.some(t => t.name === currentVal)) {
    select.value = currentVal;
  }
  updateTeamSelectionPreview();
}

function updateTeamSelectionPreview() {
  const select = document.getElementById("favoriteTeamSelect");
  const img = document.getElementById("teamPreviewImg");
  const fallback = document.getElementById("teamPreviewFallback");
  const promoBox = document.getElementById("teamPromoBox");
  const promoMsgEl = document.getElementById("teamPromoMessage");

  const selectedName = select.value;
  const team = teams.find(t => t.name === selectedName);

  if (team && team.image) {
    img.src = team.image;
    img.style.display = "block";
    fallback.style.display = "none";
    img.onerror = () => {
      img.style.display = "none";
      fallback.style.display = "inline";
      fallback.textContent = team.name.slice(0, 3).toUpperCase();
    };
  } else if (team) {
    img.style.display = "none";
    fallback.style.display = "inline";
    fallback.textContent = team.name.slice(0, 3).toUpperCase();
  } else {
    img.style.display = "none";
    fallback.style.display = "inline";
    fallback.textContent = "⚽";
  }

  if (selectedName && teamPromo.enabled && teamPromo.discount > 0) {
    promoBox.style.display = "block";
    promoMsgEl.textContent = teamPromo.message || `${selectedName}? A casa hoje deu ${formatBRL(teamPromo.discount)} de desconto!`;
  } else {
    promoBox.style.display = "none";
    promoMsgEl.textContent = "";
  }
}

function addToCart(productId, optionName, unitPrice) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  if (prod.unavailable) {
    showUnavailableNotice();
    return;
  }

  const cartKey = `${productId}__${optionName}`;
  const existing = cart.find(item => item.key === cartKey);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key: cartKey,
      id: prod.id,
      name: prod.name,
      subcategory: prod.subcategory || "",
      size: prod.size || "",
      optionName,
      price: Number(unitPrice),
      qty: 1
    });
  }
  renderCart();
}

function changeQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;

  if (delta > 0) {
    const prod = products.find(p => p.id === item.id);
    if (prod?.unavailable) {
      showUnavailableNotice();
      return;
    }
  }

  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalUnits = cart.reduce((acc, i) => acc + i.qty, 0);
  const subtotalValue = cart.reduce((acc, i) => acc + i.qty * i.price, 0);

  const couponCalc = calculateCouponDiscount(subtotalValue);
  const afterCoupon = Math.max(0, subtotalValue - couponCalc.discount);

  const selectedTeam = document.getElementById("favoriteTeamSelect").value;
  const teamCalc = calculateTeamDiscount(selectedTeam, afterCoupon);
  const afterDiscounts = Math.max(0, afterCoupon - teamCalc.discount);

  const cardCalc = calculateCardFeeAndDetails(afterDiscounts);
  const finalTotal = Math.max(0, afterDiscounts + cardCalc.feeAmount);

  document.getElementById("basketFloatCount").textContent = String(totalUnits);
  document.getElementById("cartCountBadge").textContent = `${totalUnits} ${totalUnits === 1 ? "item" : "itens"}`;
  document.getElementById("cartSubtotal").textContent = formatBRL(subtotalValue);
  document.getElementById("cartFulfillmentLabel").textContent = fulfillmentMode === "pickup" ? "Retirada Grátis" : "Entrega";

  const discountRow = document.getElementById("cartDiscountRow");
  const btnRemoveCoupon = document.getElementById("btnRemoveCoupon");
  const feedbackEl = document.getElementById("couponFeedback");

  if (appliedCouponCode) {
    btnRemoveCoupon.style.display = "inline-flex";
    feedbackEl.textContent = couponCalc.message;
  } else {
    btnRemoveCoupon.style.display = "none";
    feedbackEl.textContent = "";
  }

  if (couponCalc.valid && couponCalc.discount > 0) {
    discountRow.style.display = "flex";
    document.getElementById("cartAppliedCouponLabel").textContent = couponCalc.label;
    document.getElementById("cartDiscountValue").textContent = `- ${formatBRL(couponCalc.discount)}`;
  } else {
    discountRow.style.display = "none";
  }

  const teamDiscountRow = document.getElementById("cartTeamDiscountRow");
  if (teamCalc.active && teamCalc.discount > 0) {
    teamDiscountRow.style.display = "flex";
    document.getElementById("cartTeamDiscountName").textContent = selectedTeam;
    document.getElementById("cartTeamDiscountValue").textContent = `- ${formatBRL(teamCalc.discount)}`;
  } else {
    teamDiscountRow.style.display = "none";
  }

  const cardFeeRow = document.getElementById("cartCardFeeRow");
  if (cardCalc.feeAmount > 0) {
    cardFeeRow.style.display = "flex";
    document.getElementById("cartCardFeeLabel").textContent = cardCalc.feeLabel;
    document.getElementById("cartCardFeeValue").textContent = `+ ${formatBRL(cardCalc.feeAmount)}`;
  } else {
    cardFeeRow.style.display = "none";
  }

  document.getElementById("cartTotal").textContent = formatBRL(finalTotal);

  if (!cart.length) {
    container.innerHTML = `<div class="empty">Sua cestinha está vazia.</div>`;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name} (${item.optionName})</strong>
        <small>${[item.subcategory, item.size].filter(Boolean).join(" • ")}${item.subcategory || item.size ? " • " : ""}${formatBRL(item.price)} un.</small>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.key.replace(/'/g, "\\'")}', -1)">-</button>
        <span style="min-width: 18px; text-align: center; font-weight: 800;">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.key.replace(/'/g, "\\'")}', 1)">+</button>
      </div>
    </div>
  `).join("");
}

function toggleTrocoField() {
  handlePaymentMethodChange();
}

async function sendOrderToWhatsApp() {
  if (!cart.length) return alert("Adicione pelo menos um produto à cestinha antes de enviar.");

  const hasUnavailableItem = cart.some(item => {
    const prod = products.find(p => p.id === item.id);
    return Boolean(prod?.unavailable);
  });
  if (hasUnavailableItem) {
    showUnavailableNotice();
    return;
  }

  const customerName = document.getElementById("customerName").value.trim();
  const customerAddressInput = document.getElementById("customerAddress").value.trim();
  const customerAddress = fulfillmentMode === "pickup"
    ? (customerAddressInput || "Retirada Grátis no balcão")
    : customerAddressInput;
  const paymentMethodBase = document.getElementById("paymentMethod").value;
  const trocoValue = document.getElementById("trocoValue").value.trim();
  const favoriteTeam = document.getElementById("favoriteTeamSelect").value;

  if (!customerName || (fulfillmentMode === "delivery" && !customerAddressInput)) {
    return alert("Preencha o nome do cliente e o endereço de entrega (ou escolha Retirada Grátis).");
  }

  const subtotalValue = cart.reduce((acc, i) => acc + i.qty * i.price, 0);
  const couponCalc = calculateCouponDiscount(subtotalValue);
  const afterCoupon = Math.max(0, subtotalValue - couponCalc.discount);
  const teamCalc = calculateTeamDiscount(favoriteTeam, afterCoupon);
  const afterDiscounts = Math.max(0, afterCoupon - teamCalc.discount);
  const cardCalc = calculateCardFeeAndDetails(afterDiscounts);
  const finalTotal = Math.max(0, afterDiscounts + cardCalc.feeAmount);

  let paymentLabel = cardCalc.paymentSummary;
  if (paymentMethodBase === "Dinheiro" && trocoValue) {
    paymentLabel = `${paymentMethodBase} (Troco: ${trocoValue})`;
  }
  if (fulfillmentMode === "pickup") {
    paymentLabel = `${paymentLabel} • Retirada Grátis`;
  }

  const order = {
    id: "PB-" + String(Date.now()).slice(-5),
    date: new Date().toLocaleString("pt-BR"),
    customerName,
    customerAddress,
    paymentMethod: paymentLabel,
    favoriteTeam: favoriteTeam || "",
    teamDiscount: teamCalc.active ? teamCalc.discount : 0,
    teamPromoMessage: teamCalc.active ? teamCalc.message : "",
    couponCode: couponCalc.valid ? appliedCouponCode : "",
    discount: couponCalc.valid ? couponCalc.discount : 0,
    subtotal: subtotalValue,
    items: cart.map(i => ({
      name: i.name,
      subcategory: i.subcategory,
      size: i.size,
      optionName: i.optionName,
      qty: i.qty,
      price: i.price
    })),
    total: finalTotal
  };

  const { error } = await sb.from("orders").insert({
    id: order.id,
    date: order.date,
    customer_name: order.customerName,
    customer_address: order.customerAddress,
    payment_method: order.paymentMethod,
    favorite_team: order.favoriteTeam,
    team_discount: order.teamDiscount,
    team_promo_message: order.teamPromoMessage,
    coupon_code: order.couponCode,
    discount: order.discount,
    subtotal: order.subtotal,
    items: order.items,
    total: order.total
  });
  if (error) console.error("Erro ao registrar pedido:", error);

  const lines = [
    `*NOVO PEDIDO — PLÁCIDO BEBIDAS*`,
    `Pedido: *#${order.id}*`,
    `Cliente: *${customerName}*`,
    `Recebimento: *${fulfillmentMode === "pickup" ? "Retirada Grátis" : "Entrega"}*`,
    `Endereço: ${customerAddress}`,
    `Pagamento: *${paymentLabel}*`
  ];

  if (favoriteTeam) lines.push(`Time do coração: *${favoriteTeam}*`);

  lines.push(
    ``,
    `*Itens do pedido:*`,
    ...order.items.map(i => {
      const meta = [i.subcategory, i.size].filter(Boolean).join(", ");
      return `• ${i.qty}x ${i.name} [${i.optionName}]${meta ? ` (${meta})` : ""} — ${formatBRL(i.qty * i.price)}`;
    }),
    ``,
    `Subtotal: ${formatBRL(subtotalValue)}`
  );

  if (couponCalc.valid && couponCalc.discount > 0) {
    lines.push(`Cupom (*${appliedCouponCode}*): -${formatBRL(couponCalc.discount)}`);
  }

  if (teamCalc.active && teamCalc.discount > 0) {
    lines.push(`Desconto do time (*${favoriteTeam}*): -${formatBRL(teamCalc.discount)}`);
  }

  if (cardCalc.feeAmount > 0) {
    lines.push(`Taxa do cartão (${cardCalc.feeLabel}): +${formatBRL(cardCalc.feeAmount)}`);
  }

  lines.push(``, `*Total: ${formatBRL(finalTotal)}*`);

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");

  cart = [];
  appliedCouponCode = "";
  document.getElementById("customerName").value = "";
  document.getElementById("customerAddress").value = "";
  document.getElementById("trocoValue").value = "";
  document.getElementById("couponCodeInput").value = "";
  document.getElementById("favoriteTeamSelect").value = "";
  updateTeamSelectionPreview();
  renderCart();
}

async function initStore() {
  await loadStoreData();
  syncBasketControlsWithConfig();
  applyBrandLogo();
  renderCouponBannerOnStore();
  populateTeamSelect();
  renderCategories();
  renderProducts();
  renderCart();
}

initStore();
