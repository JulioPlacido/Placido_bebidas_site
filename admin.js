const SUPABASE_URL = "https://saqthyehjfjthnpatzia.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhcXRoeWVoamZqdGhucGF0emlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0NTQ2MzMsImV4cCI6MjExMjAzMDYzM30.dHzE7ohC4br4kUA_eBpZh5x1-f4n_sp_1So4VPuOBR0";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const WHATSAPP_NUMBER = "5535920021388";
const DEFAULT_ADMIN_PASSWORD = "placido123";
const DEFAULT_DRINKS_BANNER_SRC = "bebidas-fundo-azul.jpg";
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

const DEFAULT_STORE_SUMMARY = {
  title: "Resumo Operacional da Loja",
  status: "Ativo • Entrega & Retirada Grátis",
  notes: ""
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

const CATEGORIES = [
  "Cervejas", "Whisky", "Gins", "Copão", "Licor",
  "Aperitivos", "Kits", "Churrasco", "Não Alcoólicos", "Refrigerantes"
];

const BEER_SUBCATEGORIES = [
  "Brahama", "Skol", "Spaten", "Antarctica", "Budweiser", "Cabaré", "Cacildis",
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
let orders = [];
let brandLogoUrl = "";
let footerBwLogoUrl = "";
let adminPassword = DEFAULT_ADMIN_PASSWORD;
let footerSettings = { ...DEFAULT_FOOTER_SETTINGS };
let socialLinks = JSON.parse(JSON.stringify(DEFAULT_SOCIAL_LINKS));
let coupons = [];
let couponBanner = { ...DEFAULT_COUPON_BANNER };
let teams = DEFAULT_TEAMS_NAMES.map((name, idx) => ({ id: idx + 1, name, image: "" }));
let teamPromo = { ...DEFAULT_TEAM_PROMO };
let basketConfig = JSON.parse(JSON.stringify(DEFAULT_BASKET_CONFIG));
let storeSummary = { ...DEFAULT_STORE_SUMMARY };
let heroSlidesDraft = [];

let isAdminUnlocked = false;
let activeAdminTab = "summary";
let editingProductId = null;
let editingSubcatOriginal = null;

async function saveConfigKey(key, value) {
  const { error } = await sb.from("store_config").upsert({ key, value }, { onConflict: "key" });
  if (error) console.error(`Erro ao salvar configuração (${key}):`, error);
}

async function upsertProductDB(prod) {
  const payload = {
    id: prod.id,
    name: prod.name,
    category: prod.category,
    subcategory: prod.subcategory || "",
    size: prod.size || "",
    image: prod.image || "",
    warm_price: Number(prod.warmPrice || 0),
    ice_price: Number(prod.icePrice || 0),
    promo_price: Number(prod.promoPrice || 0),
    promo_label: prod.promoLabel || "",
    unavailable: Boolean(prod.unavailable)
  };

  const { error } = await sb.from("products").upsert(payload, { onConflict: "id" });
  if (error) {
    const { unavailable, ...withoutUnavailable } = payload;
    const { error: fallbackError } = await sb.from("products").upsert(withoutUnavailable, { onConflict: "id" });
    if (fallbackError) console.error("Erro ao salvar produto:", fallbackError);
  }
}

async function deleteProductDB(id) {
  const { error } = await sb.from("products").delete().eq("id", id);
  if (error) console.error("Erro ao excluir produto:", error);
}

async function clearOrdersDB() {
  const { error } = await sb.from("orders").delete().neq("id", "");
  if (error) console.error("Erro ao limpar pedidos:", error);
}

async function upsertCouponDB(coupon) {
  const { error } = await sb.from("coupons").upsert({
    id: coupon.id,
    code: coupon.code,
    type: coupon.type,
    value: Number(coupon.value),
    min_order: Number(coupon.minOrder || 0),
    active: Boolean(coupon.active)
  }, { onConflict: "id" });
  if (error) console.error("Erro ao salvar cupom:", error);
}

async function deleteCouponDB(id) {
  const { error } = await sb.from("coupons").delete().eq("id", id);
  if (error) console.error("Erro ao excluir cupom:", error);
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

async function loadAllFromSupabase() {
  try {
    const [prodRes, ordRes, coupRes, cfgRes] = await Promise.all([
      sb.from("products").select("*").order("id", { ascending: false }),
      sb.from("orders").select("*").order("created_at", { ascending: false }),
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
    } else if (!prodRes.error) {
      for (const p of DEFAULT_PRODUCTS) await upsertProductDB(p);
      products = [...DEFAULT_PRODUCTS];
    }

    if (ordRes.data) {
      orders = ordRes.data.map(r => ({
        id: r.id,
        date: r.date,
        customerName: r.customer_name,
        customerAddress: r.customer_address,
        paymentMethod: r.payment_method,
        favoriteTeam: r.favorite_team || "",
        teamDiscount: Number(r.team_discount || 0),
        teamPromoMessage: r.team_promo_message || "",
        couponCode: r.coupon_code || "",
        discount: Number(r.discount || 0),
        subtotal: Number(r.subtotal || 0),
        items: r.items || [],
        total: Number(r.total || 0)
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
          installments: Array.isArray(cfgMap.basketConfig.installments)
            ? cfgMap.basketConfig.installments
            : DEFAULT_BASKET_CONFIG.installments
        };
      }

      if (cfgMap.storeSummary) {
        storeSummary = { ...DEFAULT_STORE_SUMMARY, ...cfgMap.storeSummary };
      }

      if (typeof cfgMap.brandLogoUrl === "string") brandLogoUrl = cfgMap.brandLogoUrl;
      if (typeof cfgMap.footerBwLogoUrl === "string") footerBwLogoUrl = cfgMap.footerBwLogoUrl;
      if (typeof cfgMap.adminPassword === "string" && cfgMap.adminPassword) {
        adminPassword = cfgMap.adminPassword;
      }
    }
  } catch (err) {
    console.error("Erro ao carregar dados do Supabase:", err);
  }
}

function formatBRL(val) {
  return Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function switchAdminTab(tabName) {
  activeAdminTab = tabName;
  document.querySelectorAll(".admin-tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.adminTab === tabName);
  });
  document.querySelectorAll(".admin-tab-panel").forEach(panel => {
    panel.classList.remove("active");
  });
  const targetPanel = document.getElementById(`adminTab-${tabName}`);
  if (targetPanel) targetPanel.classList.add("active");
}

function updateAdminAuthView() {
  const gate = document.getElementById("adminLoginGate");
  const content = document.getElementById("adminDashboardContent");

  if (isAdminUnlocked) {
    gate.style.display = "none";
    content.style.display = "block";
    switchAdminTab(activeAdminTab);
    renderAdmin();
  } else {
    gate.style.display = "flex";
    content.style.display = "none";
    document.getElementById("adminPasswordInput").value = "";
  }
}

function unlockAdminPanel() {
  const typed = document.getElementById("adminPasswordInput").value;
  if (typed === adminPassword) {
    isAdminUnlocked = true;
    updateAdminAuthView();
  } else {
    alert("Senha incorreta.");
  }
}

function lockAdminPanel() {
  isAdminUnlocked = false;
  updateAdminAuthView();
}

async function changeAdminPassword() {
  const currentPass = document.getElementById("currentPassInput").value;
  const newPass = document.getElementById("newPassInput").value;
  const confirmPass = document.getElementById("confirmPassInput").value;

  if (currentPass !== adminPassword) return alert("A senha atual está incorreta.");
  if (newPass.length < 4) return alert("A nova senha deve ter pelo menos 4 caracteres.");
  if (newPass !== confirmPass) return alert("A confirmação da nova senha não confere.");

  adminPassword = newPass;
  await saveConfigKey("adminPassword", adminPassword);
  document.getElementById("currentPassInput").value = "";
  document.getElementById("newPassInput").value = "";
  document.getElementById("confirmPassInput").value = "";
  alert("Senha atualizada com sucesso!");
}

function populateStoreSummaryInputs() {
  document.getElementById("summaryTitleInput").value = storeSummary.title || "";
  document.getElementById("summaryStatusInput").value = storeSummary.status || "";
  document.getElementById("summaryNotesInput").value = storeSummary.notes || "";
}

async function saveStoreSummary() {
  storeSummary = {
    title: document.getElementById("summaryTitleInput").value.trim() || DEFAULT_STORE_SUMMARY.title,
    status: document.getElementById("summaryStatusInput").value.trim() || DEFAULT_STORE_SUMMARY.status,
    notes: document.getElementById("summaryNotesInput").value.trim()
  };
  await saveConfigKey("storeSummary", storeSummary);
  alert("Resumo salvo com sucesso!");
}

function populateBasketAdminInputs() {
  document.getElementById("cfgEnableDelivery").value = basketConfig.enableDelivery ? "true" : "false";
  document.getElementById("cfgEnablePickup").value = basketConfig.enablePickup ? "true" : "false";
  document.getElementById("cfgEnablePix").value = basketConfig.enablePix ? "true" : "false";
  document.getElementById("cfgEnableCash").value = basketConfig.enableCash ? "true" : "false";
  document.getElementById("cfgEnableCard").value = basketConfig.enableCard ? "true" : "false";
  document.getElementById("cfgCreditCashFee").value = Number(basketConfig.creditCashFeePercent ?? 3.69);
  document.getElementById("cfgDebitFee").value = Number(basketConfig.debitFeePercent ?? 1.79);
  renderInstallmentsTable();
}

function renderInstallmentsTable() {
  const tbody = document.getElementById("adminInstallmentsTable");
  if (!tbody) return;
  const list = Array.isArray(basketConfig.installments) ? basketConfig.installments : [];

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="3" class="muted-text">Nenhuma parcela adicionada ainda.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((ins, idx) => `
    <tr>
      <td><strong>${Number(ins.times)}x</strong></td>
      <td>${Number(ins.interestPercent || 0).toFixed(2).replace(".", ",")}%</td>
      <td>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeInstallmentRule(${idx})">Excluir</button>
      </td>
    </tr>
  `).join("");
}

function addInstallmentRule() {
  const times = parseInt(document.getElementById("newInstallmentTimes").value, 10);
  const interestPercent = parseFloat(document.getElementById("newInstallmentInterest").value);

  if (!Number.isFinite(times) || times < 2) {
    return alert("Informe um número de parcelas a partir de 2x.");
  }
  if (!Number.isFinite(interestPercent) || interestPercent < 0) {
    return alert("Informe o percentual de juros (0 ou maior).");
  }

  const current = Array.isArray(basketConfig.installments) ? [...basketConfig.installments] : [];
  const filtered = current.filter(item => Number(item.times) !== times);
  filtered.push({ times, interestPercent });
  filtered.sort((a, b) => Number(a.times) - Number(b.times));

  basketConfig.installments = filtered;
  document.getElementById("newInstallmentTimes").value = "";
  document.getElementById("newInstallmentInterest").value = "";
  renderInstallmentsTable();
}

function removeInstallmentRule(index) {
  const current = Array.isArray(basketConfig.installments) ? [...basketConfig.installments] : [];
  current.splice(index, 1);
  basketConfig.installments = current;
  renderInstallmentsTable();
}

async function saveBasketAndPaymentSettings() {
  const enableDelivery = document.getElementById("cfgEnableDelivery").value === "true";
  const enablePickup = document.getElementById("cfgEnablePickup").value === "true";
  const enablePix = document.getElementById("cfgEnablePix").value === "true";
  const enableCash = document.getElementById("cfgEnableCash").value === "true";
  const enableCard = document.getElementById("cfgEnableCard").value === "true";

  if (!enableDelivery && !enablePickup) {
    return alert("Ative pelo menos uma opção de recebimento: Entrega ou Retirada Grátis.");
  }
  if (!enablePix && !enableCash && !enableCard) {
    return alert("Ative pelo menos uma forma de pagamento.");
  }

  const creditCashFeePercent = Math.max(0, parseFloat(document.getElementById("cfgCreditCashFee").value) || 0);
  const debitFeePercent = Math.max(0, parseFloat(document.getElementById("cfgDebitFee").value) || 0);

  basketConfig = {
    ...basketConfig,
    enableDelivery,
    enablePickup,
    enablePix,
    enableCash,
    enableCard,
    creditCashFeePercent,
    debitFeePercent,
    installments: Array.isArray(basketConfig.installments) ? basketConfig.installments : []
  };

  await saveConfigKey("basketConfig", basketConfig);
  alert("Configurações da cestinha e formas de pagamento salvas!");
}

function updateBrandLogoPreview() {
  const url = document.getElementById("brandLogoInput")?.value.trim() || "";
  const wrap = document.getElementById("brandLogoPreviewWrap");
  const img = document.getElementById("brandLogoPreviewImg");
  if (!wrap || !img) return;

  if (!url) {
    wrap.style.display = "none";
    img.src = "";
    return;
  }

  img.src = url;
  wrap.style.display = "flex";
}

function handleBrandLogoFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    const inputEl = document.getElementById("brandLogoInput");
    if (inputEl) inputEl.value = dataUrl;
    updateBrandLogoPreview();
  };
  reader.readAsDataURL(file);
}

function applyBrandLogo() {
  const img = document.getElementById("brandLogoImg");
  const fallback = document.getElementById("brandFallback");
  const input = document.getElementById("brandLogoInput");

  if (input) input.value = brandLogoUrl || "";

  if (brandLogoUrl) {
    img.src = brandLogoUrl;
    img.style.display = "block";
    fallback.style.display = "none";
    img.onerror = () => {
      img.style.display = "none";
      fallback.style.display = "block";
    };
  } else {
    img.style.display = "none";
    fallback.style.display = "block";
  }

  updateBrandLogoPreview();
  updateFooterBwPreview();
}

async function saveBrandLogo() {
  brandLogoUrl = document.getElementById("brandLogoInput")?.value.trim() || "";
  footerBwLogoUrl = document.getElementById("footerBwLogoUrlInput")?.value.trim() || "";
  await Promise.all([
    saveConfigKey("brandLogoUrl", brandLogoUrl),
    saveConfigKey("footerBwLogoUrl", footerBwLogoUrl)
  ]);
  applyBrandLogo();
  alert("Logo do topo salva com sucesso!");
}

async function clearBrandLogo() {
  brandLogoUrl = "";
  footerBwLogoUrl = "";
  await Promise.all([
    saveConfigKey("brandLogoUrl", ""),
    saveConfigKey("footerBwLogoUrl", "")
  ]);
  const logoInput = document.getElementById("brandLogoInput");
  const logoFile = document.getElementById("brandLogoFileInput");
  const bwInput = document.getElementById("footerBwLogoUrlInput");
  if (logoInput) logoInput.value = "";
  if (logoFile) logoFile.value = "";
  if (bwInput) bwInput.value = "";
  applyBrandLogo();
}

function syncHeroSlidesFromDOM() {
  const cards = document.querySelectorAll("[data-hero-slide-idx]");
  const updated = [];
  cards.forEach(card => {
    const idx = Number(card.dataset.heroSlideIdx);
    const imgInput = document.getElementById(`heroSlideImg-${idx}`);
    const titleInput = document.getElementById(`heroSlideTitle-${idx}`);
    const subInput = document.getElementById(`heroSlideSub-${idx}`);
    updated.push({
      image: imgInput ? imgInput.value.trim() : "",
      title: titleInput ? titleInput.value.trim() : "",
      subtitle: subInput ? subInput.value.trim() : ""
    });
  });
  heroSlidesDraft = updated.slice(0, MAX_HERO_SLIDES);
}

function renderHeroSlidesAdmin() {
  const container = document.getElementById("heroSlidesAdminList");
  const addBtn = document.getElementById("btnAddHeroSlide");
  if (!container) return;

  if (!heroSlidesDraft.length) {
    heroSlidesDraft = [{ image: "", title: "", subtitle: "" }];
  }

  container.innerHTML = heroSlidesDraft.map((slide, idx) => {
    const safeImg = String(slide.image || "").replace(/"/g, "&quot;");
    const safeTitle = String(slide.title || "").replace(/"/g, "&quot;");
    const safeSub = String(slide.subtitle || "").replace(/"/g, "&quot;");
    const previewHtml = slide.image
      ? `<div class="subcat-preview-strip" style="margin-top: 8px;"><img src="${safeImg}" alt="Prévia slide ${idx + 1}" /></div>`
      : "";

    return `
      <div data-hero-slide-idx="${idx}" style="border: 1px solid var(--border); border-radius: 12px; padding: 14px; margin-bottom: 12px; background: #f8fafc;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <strong>Imagem ${idx + 1} de ${MAX_HERO_SLIDES}</strong>
          ${heroSlidesDraft.length > 1 ? `<button type="button" class="btn btn-danger btn-sm" onclick="removeHeroSlideItem(${idx})">Remover</button>` : ""}
        </div>
        <div class="footer-admin-grid">
          <div class="field">
            <label for="heroSlideImg-${idx}">Link da imagem (URL ou Base64)</label>
            <input type="text" id="heroSlideImg-${idx}" value="${safeImg}" placeholder="https://exemplo.com/banner-${idx + 1}.jpg" oninput="syncHeroSlidesFromDOM(); renderHeroSlidesAdmin();" />
          </div>
          <div class="field">
            <label for="heroSlideFile-${idx}">Ou enviar imagem do dispositivo</label>
            <input type="file" id="heroSlideFile-${idx}" accept="image/*" onchange="handleHeroSlideFileUpload(${idx}, event)" />
          </div>
          <div class="field">
            <label for="heroSlideTitle-${idx}">Título (opcional)</label>
            <input type="text" id="heroSlideTitle-${idx}" value="${safeTitle}" placeholder="Ex: Sextou com cerveja gelada!" oninput="syncHeroSlidesFromDOM()" />
          </div>
          <div class="field">
            <label for="heroSlideSub-${idx}">Subtítulo (opcional)</label>
            <input type="text" id="heroSlideSub-${idx}" value="${safeSub}" placeholder="Ex: Entrega rápida ou retirada grátis" oninput="syncHeroSlidesFromDOM()" />
          </div>
        </div>
        ${previewHtml}
      </div>
    `;
  }).join("");

  if (addBtn) {
    addBtn.disabled = heroSlidesDraft.length >= MAX_HERO_SLIDES;
    addBtn.textContent = heroSlidesDraft.length >= MAX_HERO_SLIDES
      ? "Limite de 5 imagens atingido"
      : `+ Adicionar Imagem (${heroSlidesDraft.length}/${MAX_HERO_SLIDES})`;
  }
}

function addHeroSlideItem() {
  syncHeroSlidesFromDOM();
  if (heroSlidesDraft.length >= MAX_HERO_SLIDES) {
    return alert("O banner inicial suporta no máximo 5 imagens.");
  }
  heroSlidesDraft.push({ image: "", title: "", subtitle: "" });
  renderHeroSlidesAdmin();
}

function removeHeroSlideItem(index) {
  syncHeroSlidesFromDOM();
  heroSlidesDraft.splice(index, 1);
  if (!heroSlidesDraft.length) heroSlidesDraft = [{ image: "", title: "", subtitle: "" }];
  renderHeroSlidesAdmin();
}

function handleHeroSlideFileUpload(index, event) {
  const file = event.target.files?.[0];
  if (!file) return;
  syncHeroSlidesFromDOM();
  const reader = new FileReader();
  reader.onload = () => {
    heroSlidesDraft[index] = {
      ...(heroSlidesDraft[index] || {}),
      image: String(reader.result || "")
    };
    renderHeroSlidesAdmin();
  };
  reader.readAsDataURL(file);
}

async function clearHeroBanner() {
  heroSlidesDraft = [{ image: "", title: "", subtitle: "" }];
  footerSettings.heroSlides = [];
  footerSettings.heroBannerImage = "";
  footerSettings.heroBannerTitle = "";
  footerSettings.heroBannerSubtitle = "";
  await saveConfigKey("footerSettings", footerSettings);
  renderHeroSlidesAdmin();
}

function updateFooterBannerPreview() {
  const url = document.getElementById("footerBannerUrlInput")?.value.trim() || "";
  const wrap = document.getElementById("footerBannerPreviewWrap");
  const img = document.getElementById("footerBannerPreviewImg");
  if (!wrap || !img) return;

  if (!url) {
    wrap.style.display = "none";
    img.src = "";
    return;
  }
  img.src = url;
  wrap.style.display = "flex";
}

function handleFooterBannerUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById("footerBannerUrlInput").value = String(reader.result || "");
    updateFooterBannerPreview();
  };
  reader.readAsDataURL(file);
}

async function resetFooterBannerToDefault() {
  footerSettings.bannerImage = DEFAULT_DRINKS_BANNER_SRC;
  footerSettings.bannerTitle = DEFAULT_FOOTER_SETTINGS.bannerTitle;
  footerSettings.bannerSubtitle = DEFAULT_FOOTER_SETTINGS.bannerSubtitle;
  document.getElementById("footerBannerUrlInput").value = footerSettings.bannerImage;
  document.getElementById("footerBannerFileInput").value = "";
  document.getElementById("footerBannerTitleInput").value = footerSettings.bannerTitle;
  document.getElementById("footerBannerSubtitleInput").value = footerSettings.bannerSubtitle;
  await saveConfigKey("footerSettings", footerSettings);
  updateFooterBannerPreview();
}

function updateFooterBwPreview() {
  const customUrl = document.getElementById("footerBwLogoUrlInput")?.value.trim() || "";
  const sourceUrl = customUrl || brandLogoUrl || "";
  const wrap = document.getElementById("footerBwPreviewWrap");
  const img = document.getElementById("footerBwPreviewImg");
  if (!wrap || !img) return;

  if (!sourceUrl) {
    wrap.style.display = "none";
    img.src = "";
    return;
  }
  img.src = sourceUrl;
  wrap.style.display = "flex";
}

function handleFooterBwUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    const inputEl = document.getElementById("footerBwLogoUrlInput");
    if (inputEl) inputEl.value = dataUrl;
    updateFooterBwPreview();
  };
  reader.readAsDataURL(file);
}

async function clearFooterBwLogo() {
  footerBwLogoUrl = "";
  await saveConfigKey("footerBwLogoUrl", "");
  const inputEl = document.getElementById("footerBwLogoUrlInput");
  const fileEl = document.getElementById("footerBwLogoFileInput");
  if (inputEl) inputEl.value = "";
  if (fileEl) fileEl.value = "";
  applyBrandLogo();
  updateFooterBwPreview();
}

function handleSocialFileUpload(network, event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    const inputMap = {
      instagram: "socialInstagramImgUrl",
      x: "socialXImgUrl",
      whatsapp: "socialWhatsappImgUrl"
    };
    const el = document.getElementById(inputMap[network]);
    if (el) el.value = dataUrl;
    updateSocialPreviews();
  };
  reader.readAsDataURL(file);
}

function updateSocialPreviews() {
  const configs = [
    { inputId: "socialInstagramImgUrl", imgId: "adminPreviewInstagram", textId: "adminPreviewTextInstagram" },
    { inputId: "socialXImgUrl", imgId: "adminPreviewX", textId: "adminPreviewTextX" },
    { inputId: "socialWhatsappImgUrl", imgId: "adminPreviewWhatsapp", textId: "adminPreviewTextWhatsapp" }
  ];

  configs.forEach(cfg => {
    const url = document.getElementById(cfg.inputId)?.value.trim() || "";
    const imgEl = document.getElementById(cfg.imgId);
    const txtEl = document.getElementById(cfg.textId);
    if (!imgEl || !txtEl) return;

    if (url) {
      imgEl.src = url;
      imgEl.style.display = "block";
      txtEl.style.display = "none";
      imgEl.onerror = () => {
        imgEl.style.display = "none";
        txtEl.style.display = "inline";
      };
    } else {
      imgEl.style.display = "none";
      txtEl.style.display = "inline";
    }
  });
}

async function saveSocialLinksSettings() {
  socialLinks = {
    instagram: {
      image: document.getElementById("socialInstagramImgUrl").value.trim(),
      url: document.getElementById("socialInstagramHref").value.trim() || DEFAULT_SOCIAL_LINKS.instagram.url
    },
    x: {
      image: document.getElementById("socialXImgUrl").value.trim(),
      url: document.getElementById("socialXHref").value.trim() || DEFAULT_SOCIAL_LINKS.x.url
    },
    whatsapp: {
      image: document.getElementById("socialWhatsappImgUrl").value.trim(),
      url: document.getElementById("socialWhatsappHref").value.trim() || `https://wa.me/${WHATSAPP_NUMBER}`
    }
  };
  await saveConfigKey("socialLinks", socialLinks);
  alert("Redes sociais salvas com sucesso!");
}

function populateFooterAdminInputs() {
  heroSlidesDraft = normalizeHeroSlides(footerSettings).map(s => ({ ...s }));
  if (!heroSlidesDraft.length) heroSlidesDraft = [{ image: "", title: "", subtitle: "" }];
  renderHeroSlidesAdmin();

  document.getElementById("footerBannerUrlInput").value = footerSettings.bannerImage || "";
  document.getElementById("footerBannerTitleInput").value = footerSettings.bannerTitle || "";
  document.getElementById("footerBannerSubtitleInput").value = footerSettings.bannerSubtitle || "";

  document.getElementById("footerCitiesText").value = footerSettings.cities || "";
  document.getElementById("footerCitiesLink").value = footerSettings.citiesLink || "";
  document.getElementById("footerPrivacyText").value = footerSettings.privacy || "";
  document.getElementById("footerPrivacyLink").value = footerSettings.privacyLink || "";
  document.getElementById("footerBarsText").value = footerSettings.bars || "";
  document.getElementById("footerBarsLink").value = footerSettings.barsLink || "";
  document.getElementById("footerWantPartnershipText").value = footerSettings.wantPartnership || "";
  document.getElementById("footerWantPartnershipLink").value = footerSettings.wantPartnershipLink || "";
  document.getElementById("footerBecomePartnerText").value = footerSettings.becomePartner || "";
  document.getElementById("footerBecomePartnerLink").value = footerSettings.becomePartnerLink || "";
  document.getElementById("footerGiftCardText").value = footerSettings.giftCard || "";
  document.getElementById("footerGiftCardLink").value = footerSettings.giftCardLink || "";

  document.getElementById("socialInstagramImgUrl").value = socialLinks.instagram?.image || "";
  document.getElementById("socialInstagramHref").value = socialLinks.instagram?.url || "";
  document.getElementById("socialXImgUrl").value = socialLinks.x?.image || "";
  document.getElementById("socialXHref").value = socialLinks.x?.url || "";
  document.getElementById("socialWhatsappImgUrl").value = socialLinks.whatsapp?.image || "";
  document.getElementById("socialWhatsappHref").value = socialLinks.whatsapp?.url || "";

  const bwInput = document.getElementById("footerBwLogoUrlInput");
  if (bwInput) bwInput.value = footerBwLogoUrl || "";

  document.getElementById("couponBannerUrlInput").value = couponBanner.image || "";
  document.getElementById("couponBannerTitleInput").value = couponBanner.title || "";
  document.getElementById("couponBannerSubInput").value = couponBanner.subtitle || "";

  updateCouponBannerPreview();
  updateFooterBannerPreview();
  updateBrandLogoPreview();
  updateFooterBwPreview();
  updateSocialPreviews();
}

async function saveFooterSettings() {
  syncHeroSlidesFromDOM();
  const validSlides = heroSlidesDraft
    .map(s => ({
      image: String(s.image || "").trim(),
      title: String(s.title || "").trim(),
      subtitle: String(s.subtitle || "").trim()
    }))
    .filter(s => s.image)
    .slice(0, MAX_HERO_SLIDES);

  const firstSlide = validSlides[0] || { image: "", title: "", subtitle: "" };

  footerSettings = {
    heroSlides: validSlides,
    heroBannerImage: firstSlide.image,
    heroBannerTitle: firstSlide.title,
    heroBannerSubtitle: firstSlide.subtitle,
    bannerImage: document.getElementById("footerBannerUrlInput").value.trim() || DEFAULT_DRINKS_BANNER_SRC,
    bannerTitle: document.getElementById("footerBannerTitleInput").value.trim(),
    bannerSubtitle: document.getElementById("footerBannerSubtitleInput").value.trim(),
    cities: document.getElementById("footerCitiesText").value.trim() || DEFAULT_FOOTER_SETTINGS.cities,
    citiesLink: document.getElementById("footerCitiesLink").value.trim() || DEFAULT_FOOTER_SETTINGS.citiesLink,
    privacy: document.getElementById("footerPrivacyText").value.trim() || DEFAULT_FOOTER_SETTINGS.privacy,
    privacyLink: document.getElementById("footerPrivacyLink").value.trim() || DEFAULT_FOOTER_SETTINGS.privacyLink,
    bars: document.getElementById("footerBarsText").value.trim() || DEFAULT_FOOTER_SETTINGS.bars,
    barsLink: document.getElementById("footerBarsLink").value.trim() || DEFAULT_FOOTER_SETTINGS.barsLink,
    wantPartnership: document.getElementById("footerWantPartnershipText").value.trim() || DEFAULT_FOOTER_SETTINGS.wantPartnership,
    wantPartnershipLink: document.getElementById("footerWantPartnershipLink").value.trim() || DEFAULT_FOOTER_SETTINGS.wantPartnershipLink,
    becomePartner: document.getElementById("footerBecomePartnerText").value.trim() || DEFAULT_FOOTER_SETTINGS.becomePartner,
    becomePartnerLink: document.getElementById("footerBecomePartnerLink").value.trim() || DEFAULT_FOOTER_SETTINGS.becomePartnerLink,
    giftCard: document.getElementById("footerGiftCardText").value.trim() || DEFAULT_FOOTER_SETTINGS.giftCard,
    giftCardLink: document.getElementById("footerGiftCardLink").value.trim() || DEFAULT_FOOTER_SETTINGS.giftCardLink
  };
  await saveConfigKey("footerSettings", footerSettings);
  alert("Configurações do carrossel e do rodapé salvas com sucesso!");
}

function updateCouponBannerPreview() {
  const url = document.getElementById("couponBannerUrlInput").value.trim();
  const wrap = document.getElementById("couponBannerPreviewWrap");
  const img = document.getElementById("couponBannerPreviewImg");

  if (!url) {
    wrap.style.display = "none";
    img.src = "";
    return;
  }
  img.src = url;
  wrap.style.display = "flex";
}

function handleCouponBannerUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    document.getElementById("couponBannerUrlInput").value = dataUrl;
    updateCouponBannerPreview();
  };
  reader.readAsDataURL(file);
}

async function saveCouponBannerSettings() {
  couponBanner = {
    image: document.getElementById("couponBannerUrlInput").value.trim(),
    title: document.getElementById("couponBannerTitleInput").value.trim() || DEFAULT_COUPON_BANNER.title,
    subtitle: document.getElementById("couponBannerSubInput").value.trim() || DEFAULT_COUPON_BANNER.subtitle
  };
  await saveConfigKey("couponBanner", couponBanner);
  alert("Configuração do banner de cupom salva!");
}

async function addCoupon() {
  const code = document.getElementById("newCouponCode").value.trim().toUpperCase();
  const type = document.getElementById("newCouponType").value;
  const value = parseFloat(document.getElementById("newCouponValue").value) || 0;
  const minOrder = parseFloat(document.getElementById("newCouponMinOrder").value) || 0;

  if (!code) return alert("Informe o código do cupom.");
  if (value <= 0) return alert("Informe um valor de desconto maior que zero.");
  if (type === "percent" && value > 100) return alert("O desconto percentual não pode ser maior que 100%.");
  if (coupons.some(c => c.code === code)) return alert("Já existe um cupom com esse código.");

  const newCoupon = { id: Date.now(), code, type, value, minOrder, active: true };
  coupons.unshift(newCoupon);
  await upsertCouponDB(newCoupon);

  document.getElementById("newCouponCode").value = "";
  document.getElementById("newCouponValue").value = "";
  document.getElementById("newCouponMinOrder").value = "";
  renderCouponsTable();
}

async function toggleCouponActive(couponId) {
  let updated = null;
  coupons = coupons.map(c => {
    if (c.id === couponId) {
      updated = { ...c, active: !c.active };
      return updated;
    }
    return c;
  });
  if (updated) await upsertCouponDB(updated);
  renderCouponsTable();
}

async function deleteCoupon(couponId) {
  coupons = coupons.filter(c => c.id !== couponId);
  await deleteCouponDB(couponId);
  renderCouponsTable();
}

function renderCouponsTable() {
  const tbody = document.getElementById("adminCouponsTable");
  if (!tbody) return;

  if (!coupons.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="muted-text">Nenhum cupom cadastrado ainda.</td></tr>`;
    return;
  }

  tbody.innerHTML = coupons.map(c => {
    const discountText = c.type === "percent" ? `${c.value}%` : formatBRL(c.value);
    const minText = c.minOrder > 0 ? formatBRL(c.minOrder) : "Sem mínimo";
    const statusHtml = c.active
      ? `<span class="status-pill status-active">Ativo</span>`
      : `<span class="status-pill status-inactive">Inativo</span>`;

    return `
      <tr>
        <td><strong>${c.code}</strong></td>
        <td>${discountText}</td>
        <td>${minText}</td>
        <td>${statusHtml}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-sm ${c.active ? "" : "btn-primary"}" onclick="toggleCouponActive(${c.id})">
              ${c.active ? "Desativar" : "Ativar"}
            </button>
            <button class="btn btn-danger btn-sm" onclick="deleteCoupon(${c.id})">Excluir</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function populateTeamPromoInputs() {
  const enabledEl = document.getElementById("teamPromoEnabledInput");
  const discountEl = document.getElementById("teamPromoDiscountInput");
  const msgEl = document.getElementById("teamPromoMessageInput");
  if (!enabledEl || !discountEl || !msgEl) return;

  enabledEl.value = teamPromo.enabled ? "true" : "false";
  discountEl.value = Number(teamPromo.discount || 0).toFixed(2);
  msgEl.value = teamPromo.message || "";
}

async function saveTeamPromoSettings() {
  const enabled = document.getElementById("teamPromoEnabledInput").value === "true";
  const discount = Math.max(0, parseFloat(document.getElementById("teamPromoDiscountInput").value) || 0);
  const message = document.getElementById("teamPromoMessageInput").value.trim();

  if (enabled && discount <= 0) {
    alert("Informe um valor de desconto maior que zero para ativar a promoção do time.");
    return;
  }

  teamPromo = {
    enabled,
    discount,
    message: message || (enabled ? `Desconto especial de ${formatBRL(discount)} para o seu time!` : "")
  };

  await saveConfigKey("teamPromo", teamPromo);
  alert("Configuração de desconto do time salva!");
}

function handleTeamFileUpload(teamId, event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const inputEl = document.getElementById(`teamImgInput-${teamId}`);
    if (inputEl) inputEl.value = String(reader.result || "");
  };
  reader.readAsDataURL(file);
}

async function saveTeamCrest(teamId) {
  const inputEl = document.getElementById(`teamImgInput-${teamId}`);
  const newUrl = inputEl ? inputEl.value.trim() : "";
  teams = teams.map(t => t.id === teamId ? { ...t, image: newUrl } : t);
  await saveConfigKey("teams", teams);
  renderAdminTeamsGrid();
  alert("Símbolo do time atualizado!");
}

async function clearTeamCrest(teamId) {
  teams = teams.map(t => t.id === teamId ? { ...t, image: "" } : t);
  await saveConfigKey("teams", teams);
  renderAdminTeamsGrid();
}

function renderAdminTeamsGrid() {
  const grid = document.getElementById("adminTeamsGrid");
  if (!grid) return;

  grid.innerHTML = teams.map(t => {
    const safeUrl = String(t.image || "").replace(/"/g, "&quot;");
    const crestHtml = t.image
      ? `<img src="${safeUrl}" alt="${t.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';" /><span style="display:none;">${t.name.slice(0, 3).toUpperCase()}</span>`
      : `<span>${t.name.slice(0, 3).toUpperCase()}</span>`;

    return `
      <div class="team-admin-card">
        <div class="team-admin-top">
          <div class="team-admin-crest">${crestHtml}</div>
          <strong>${t.name}</strong>
        </div>
        <div class="field">
          <input type="text" id="teamImgInput-${t.id}" value="${safeUrl}" placeholder="Link do símbolo (URL)" />
        </div>
        <div class="field">
          <input type="file" accept="image/*" onchange="handleTeamFileUpload(${t.id}, event)" />
        </div>
        <div class="team-admin-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="saveTeamCrest(${t.id})">Salvar Símbolo</button>
          <button type="button" class="btn btn-sm" onclick="clearTeamCrest(${t.id})">Limpar</button>
        </div>
      </div>
    `;
  }).join("");
}

function updateSubcatImagePreview(url) {
  const wrap = document.getElementById("subcatFormPreview");
  const img = document.getElementById("subcatPreviewImg");
  const cleanUrl = String(url || "").trim();

  if (!cleanUrl) {
    wrap.style.display = "none";
    img.src = "";
    return;
  }
  img.src = cleanUrl;
  wrap.style.display = "flex";
}

function handleSubcatFileUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    document.getElementById("subcatImageInput").value = dataUrl;
    updateSubcatImagePreview(dataUrl);
  };
  reader.readAsDataURL(file);
}

function clearSubcatImageField() {
  document.getElementById("subcatImageInput").value = "";
  document.getElementById("subcatFileInput").value = "";
  updateSubcatImagePreview("");
}

function populateSubcatAdminSelects(selectedCategory) {
  const parentSelect = document.getElementById("subcatParentSelect");
  const prodCatSelect = document.getElementById("newProdCategory");

  parentSelect.innerHTML = CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join("");
  prodCatSelect.innerHTML = CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join("");

  if (selectedCategory && CATEGORIES.includes(selectedCategory)) {
    parentSelect.value = selectedCategory;
    prodCatSelect.value = selectedCategory;
  }

  populateProductSubcategories();
  renderSubcatManagerList();
}

function populateProductSubcategories(presetSubcat = "") {
  const cat = document.getElementById("newProdCategory").value;
  const subSelect = document.getElementById("newProdSubcategory");
  const list = subcategoriesMap[cat] || [];

  subSelect.innerHTML = list.length
    ? list.map(sub => `<option value="${sub.name}">${sub.name}</option>`).join("")
    : `<option value="">Nenhuma subcategoria cadastrada</option>`;

  if (presetSubcat && list.some(s => s.name === presetSubcat)) {
    subSelect.value = presetSubcat;
  }
}

function cancelEditSubcategory() {
  editingSubcatOriginal = null;
  document.getElementById("subcatNameInput").value = "";
  clearSubcatImageField();
  document.getElementById("subcatFormTitle").textContent = "Gerenciar Subcategorias & Imagens de Marca";
  document.getElementById("btnSaveSubcat").textContent = "+ Adicionar Subcategoria";
  document.getElementById("btnCancelSubcat").style.display = "none";
}

function editSubcategory(cat, oldName) {
  const list = subcategoriesMap[cat] || [];
  const found = list.find(s => s.name === oldName);
  if (!found) return;

  document.getElementById("subcatParentSelect").value = cat;
  document.getElementById("subcatNameInput").value = found.name;
  document.getElementById("subcatImageInput").value = found.image || "";
  document.getElementById("subcatFileInput").value = "";
  updateSubcatImagePreview(found.image || "");

  editingSubcatOriginal = { cat, oldName };
  document.getElementById("subcatFormTitle").textContent = `Editando Subcategoria: ${found.name} (${cat})`;
  document.getElementById("btnSaveSubcat").textContent = "Salvar Subcategoria";
  document.getElementById("btnCancelSubcat").style.display = "inline-flex";
}

async function saveSubcategory() {
  const cat = document.getElementById("subcatParentSelect").value;
  const newName = document.getElementById("subcatNameInput").value.trim();
  const newImage = document.getElementById("subcatImageInput").value.trim();

  if (!newName) return alert("Informe o nome da marca / subcategoria.");
  const list = subcategoriesMap[cat] || [];

  if (editingSubcatOriginal) {
    const { cat: origCat, oldName } = editingSubcatOriginal;
    const origList = subcategoriesMap[origCat] || [];

    const duplicate = (cat === origCat ? origList.filter(s => s.name !== oldName) : list).some(
      s => s.name.toLowerCase() === newName.toLowerCase()
    );
    if (duplicate) return alert("Já existe uma subcategoria com esse nome nessa categoria.");

    if (cat === origCat) {
      subcategoriesMap[origCat] = origList.map(s => s.name === oldName ? { name: newName, image: newImage } : s);
    } else {
      subcategoriesMap[origCat] = origList.filter(s => s.name !== oldName);
      if (!subcategoriesMap[origCat].length) subcategoriesMap[origCat] = [{ name: "Geral", image: "" }];
      subcategoriesMap[cat] = [...list, { name: newName, image: newImage }];
    }

    const updatedProducts = [];
    products = products.map(p => {
      if (p.category === origCat && p.subcategory === oldName) {
        const up = { ...p, category: cat, subcategory: newName };
        updatedProducts.push(up);
        return up;
      }
      return p;
    });

    for (const up of updatedProducts) await upsertProductDB(up);
    await saveConfigKey("subcategories", subcategoriesMap);
    cancelEditSubcategory();
  } else {
    const exists = list.some(s => s.name.toLowerCase() === newName.toLowerCase());
    if (exists) return alert("Essa subcategoria já existe nessa categoria.");
    subcategoriesMap[cat] = [...list, { name: newName, image: newImage }];
    await saveConfigKey("subcategories", subcategoriesMap);
    document.getElementById("subcatNameInput").value = "";
    clearSubcatImageField();
  }

  populateProductSubcategories(document.getElementById("newProdSubcategory").value);
  renderSubcatManagerList();
  renderAdmin();
}

async function deleteSubcategory(cat, subName) {
  const list = subcategoriesMap[cat] || [];
  if (list.length <= 1) return alert("Cada categoria precisa manter pelo menos uma subcategoria.");

  const inUse = products.some(p => p.category === cat && p.subcategory === subName);
  if (inUse) return alert("Existem produtos usando essa subcategoria. Edite esses produtos antes de excluir.");

  subcategoriesMap[cat] = list.filter(s => s.name !== subName);
  await saveConfigKey("subcategories", subcategoriesMap);
  populateProductSubcategories();
  renderSubcatManagerList();
}

function renderSubcatManagerList() {
  const cat = document.getElementById("subcatParentSelect").value;
  const container = document.getElementById("subcatManagerList");
  const list = subcategoriesMap[cat] || [];

  container.innerHTML = list.map(sub => {
    const safeCat = cat.replace(/'/g, "\\'");
    const safeSub = sub.name.replace(/'/g, "\\'");
    const thumbHtml = sub.image
      ? `<img src="${sub.image}" alt="${sub.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><span style="display:none;">${sub.name}</span>`
      : `<span>${sub.name}</span>`;

    return `
      <div class="subcat-admin-card">
        <div class="subcat-admin-thumb">${thumbHtml}</div>
        <div class="subcat-admin-footer">
          <span class="subcat-admin-name" title="${sub.name}">${sub.name}</span>
          <div>
            <button class="chip-mini-btn chip-edit" onclick="editSubcategory('${safeCat}', '${safeSub}')">Editar</button>
            <button class="chip-mini-btn chip-del" onclick="deleteSubcategory('${safeCat}', '${safeSub}')">×</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function clearProductForm() {
  ["newProdName", "newProdSize", "newProdImage", "newProdWarm", "newProdIce", "newProdPromo", "newProdPromoLabel"]
    .forEach(id => { document.getElementById(id).value = ""; });
  document.getElementById("newProdAvailability").value = "available";
  editingProductId = null;
  document.getElementById("formTitle").textContent = "Cadastrar Produto no Catálogo";
  document.getElementById("btnSaveProduct").textContent = "+ Salvar Produto na Loja";
  document.getElementById("btnCancelEdit").style.display = "none";
  document.getElementById("productFormCard").classList.remove("editing-highlight");
  populateProductSubcategories();
}

function editProduct(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;

  editingProductId = id;
  document.getElementById("newProdName").value = prod.name || "";
  document.getElementById("newProdCategory").value = prod.category || CATEGORIES[0];
  populateProductSubcategories(prod.subcategory || "");
  document.getElementById("newProdSize").value = prod.size || "";
  document.getElementById("newProdImage").value = prod.image || "";
  document.getElementById("newProdWarm").value = prod.warmPrice > 0 ? prod.warmPrice : "";
  document.getElementById("newProdIce").value = prod.icePrice > 0 ? prod.icePrice : "";
  document.getElementById("newProdPromo").value = prod.promoPrice > 0 ? prod.promoPrice : "";
  document.getElementById("newProdPromoLabel").value = prod.promoLabel || "";
  document.getElementById("newProdAvailability").value = prod.unavailable ? "unavailable" : "available";

  document.getElementById("formTitle").textContent = `Editando Produto: ${prod.name}`;
  document.getElementById("btnSaveProduct").textContent = "Salvar Alterações";
  document.getElementById("btnCancelEdit").style.display = "inline-flex";
  document.getElementById("productFormCard").classList.add("editing-highlight");
  document.getElementById("productFormCard").scrollIntoView({ behavior: "smooth" });
}

function cancelEditProduct() {
  clearProductForm();
}

async function saveProductForm() {
  const name = document.getElementById("newProdName").value.trim();
  const category = document.getElementById("newProdCategory").value;
  const subcategory = document.getElementById("newProdSubcategory").value;
  const size = document.getElementById("newProdSize").value.trim();
  const image = document.getElementById("newProdImage").value.trim();
  const warmPrice = parseFloat(document.getElementById("newProdWarm").value) || 0;
  const icePrice = parseFloat(document.getElementById("newProdIce").value) || 0;
  const promoPrice = parseFloat(document.getElementById("newProdPromo").value) || 0;
  const promoLabel = document.getElementById("newProdPromoLabel").value.trim() || (promoPrice > 0 ? "Oferta da Semana" : "");
  const unavailable = document.getElementById("newProdAvailability").value === "unavailable";

  if (!name) return alert("Informe o nome do produto.");
  if (!category || !subcategory) return alert("Selecione a categoria e a subcategoria do produto.");
  if (warmPrice <= 0 && icePrice <= 0 && promoPrice <= 0) {
    return alert("Informe pelo menos um preço (Quente, Gelada ou Promocional).");
  }

  let savedObj = null;

  if (editingProductId !== null) {
    const index = products.findIndex(p => p.id === editingProductId);
    if (index !== -1) {
      savedObj = { ...products[index], name, category, subcategory, size, image, warmPrice, icePrice, promoPrice, promoLabel, unavailable };
      products[index] = savedObj;
    }
  } else {
    savedObj = { id: Date.now(), name, category, subcategory, size, image, warmPrice, icePrice, promoPrice, promoLabel, unavailable };
    products.unshift(savedObj);
  }

  if (savedObj) await upsertProductDB(savedObj);
  clearProductForm();
  renderAdmin();
}

async function toggleProductAvailability(id) {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return;
  const updated = { ...products[index], unavailable: !products[index].unavailable };
  products[index] = updated;
  await upsertProductDB(updated);
  renderAdmin();
}

async function deleteProduct(id) {
  if (editingProductId === id) clearProductForm();
  products = products.filter(p => p.id !== id);
  await deleteProductDB(id);
  renderAdmin();
}

async function clearOrders() {
  if (!orders.length) return;
  if (confirm("Deseja apagar o histórico de pedidos salvos no banco de dados?")) {
    orders = [];
    await clearOrdersDB();
    renderAdmin();
  }
}

function computeDrinkSalesStats() {
  const salesMap = new Map();
  products.forEach(p => {
    salesMap.set(p.name, { name: p.name, category: p.category, qty: 0, revenue: 0 });
  });
  orders.forEach(o => {
    (o.items || []).forEach(item => {
      const prev = salesMap.get(item.name) || { name: item.name, category: "Catálogo", qty: 0, revenue: 0 };
      prev.qty += Number(item.qty || 0);
      prev.revenue += Number(item.qty || 0) * Number(item.price || 0);
      salesMap.set(item.name, prev);
    });
  });
  return Array.from(salesMap.values());
}

function renderSalesCharts() {
  const stats = computeDrinkSalesStats();
  const topContainer = document.getElementById("topDrinksChart");
  const lowContainer = document.getElementById("lowDrinksChart");

  if (!stats.length) {
    topContainer.innerHTML = `<div class="empty">Cadastre bebidas para visualizar os gráficos.</div>`;
    lowContainer.innerHTML = `<div class="empty">Cadastre bebidas para visualizar os gráficos.</div>`;
    return;
  }

  const topList = [...stats].sort((a, b) => b.qty - a.qty || b.revenue - a.revenue).slice(0, 6);
  const lowList = [...stats].sort((a, b) => a.qty - b.qty || a.revenue - b.revenue).slice(0, 6);
  const maxTopQty = Math.max(1, ...topList.map(i => i.qty));
  const maxLowQty = Math.max(1, ...lowList.map(i => i.qty));

  topContainer.innerHTML = topList.map(item => {
    const pct = Math.round((item.qty / maxTopQty) * 100);
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${item.name} <small class="muted-text">(${item.category})</small></span>
          <span>${item.qty} un. • ${formatBRL(item.revenue)}</span>
        </div>
        <div class="bar-track"><div class="bar-fill-top" style="width: ${pct}%;"></div></div>
      </div>
    `;
  }).join("");

  lowContainer.innerHTML = lowList.map(item => {
    const pct = item.qty === 0 ? 4 : Math.max(8, Math.round((item.qty / maxLowQty) * 100));
    return `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${item.name} <small class="muted-text">(${item.category})</small></span>
          <span>${item.qty} un. • ${formatBRL(item.revenue)}</span>
        </div>
        <div class="bar-track"><div class="bar-fill-low" style="width: ${pct}%;"></div></div>
      </div>
    `;
  }).join("");
}

function renderAdmin() {
  applyBrandLogo();
  populateStoreSummaryInputs();
  populateBasketAdminInputs();
  populateFooterAdminInputs();
  populateSubcatAdminSelects(document.getElementById("subcatParentSelect").value || "Cervejas");
  renderCouponsTable();
  populateTeamPromoInputs();
  renderAdminTeamsGrid();

  const volume = orders.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const avgTicket = orders.length ? volume / orders.length : 0;

  document.getElementById("statOrdersCount").textContent = orders.length;
  document.getElementById("statOrdersVolume").textContent = formatBRL(volume);
  document.getElementById("statAvgTicket").textContent = formatBRL(avgTicket);
  document.getElementById("statProductsCount").textContent = products.length;

  renderSalesCharts();

  const ordersEl = document.getElementById("ordersList");
  if (!orders.length) {
    ordersEl.innerHTML = `<div class="empty">Nenhum pedido registrado até o momento.</div>`;
  } else {
    ordersEl.innerHTML = orders.map(o => `
      <div class="order-card">
        <div>
          <strong>Pedido #${o.id}</strong>
          <p>${o.date}</p>
          <p><strong>Cliente:</strong> ${o.customerName}</p>
          <p><strong>Endereço:</strong> ${o.customerAddress}</p>
          <p><strong>Forma de pagamento:</strong> ${o.paymentMethod}</p>
        </div>
        <div>
          <strong>Produtos:</strong>
          ${(o.items || []).map(i => {
            const meta = [i.subcategory, i.size].filter(Boolean).join(", ");
            return `<p>• ${i.qty}x ${i.name} [${i.optionName}]${meta ? ` (${meta})` : ""} — ${formatBRL(i.qty * i.price)}</p>`;
          }).join("")}
        </div>
        <div>
          ${o.favoriteTeam ? `<p><strong>Time:</strong> ${o.favoriteTeam}</p>` : ""}
          ${o.couponCode ? `<p><strong>Cupom:</strong> ${o.couponCode} (-${formatBRL(o.discount || 0)})</p>` : ""}
          ${o.teamDiscount > 0 ? `<p><strong>Desconto do time:</strong> -${formatBRL(o.teamDiscount)}</p>` : ""}
          <p style="margin-top: 6px; font-size: 1rem; color: var(--success);"><strong>Total: ${formatBRL(o.total)}</strong></p>
        </div>
        <div>
          <button class="btn btn-primary" onclick="resendOrder('${o.id}')">Reenviar WhatsApp</button>
        </div>
      </div>
    `).join("");
  }

  const tbody = document.getElementById("adminProductsTable");
  tbody.innerHTML = products.map(p => `
    <tr>
      <td>
        ${p.image ? `<img src="${p.image}" alt="${p.name}" class="thumb-table" onerror="this.style.display='none';" />` : `<small class="muted-text">—</small>`}
      </td>
      <td>
        <strong>${p.name}</strong>
        ${p.size ? `<div class="muted-text" style="font-size: 0.78rem;">${p.size}</div>` : ""}
      </td>
      <td>
        <strong>${p.category}</strong>
        <div class="muted-text" style="font-size: 0.78rem;">${p.subcategory || "—"}</div>
      </td>
      <td>
        <span class="status-pill ${p.unavailable ? "status-inactive" : "status-active"}">
          ${p.unavailable ? "Indisponível" : "Disponível"}
        </span>
      </td>
      <td>${p.warmPrice > 0 ? formatBRL(p.warmPrice) : "—"}</td>
      <td>${p.icePrice > 0 ? formatBRL(p.icePrice) : "—"}</td>
      <td>${p.promoPrice > 0 ? `${formatBRL(p.promoPrice)} (${p.promoLabel || "Promo"})` : "—"}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-sm ${p.unavailable ? "btn-primary" : ""}" onclick="toggleProductAvailability(${p.id})">
            ${p.unavailable ? "Tornar Disponível" : "Tornar Indisponível"}
          </button>
          <button class="btn btn-edit btn-sm" onclick="editProduct(${p.id})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">Excluir</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function resendOrder(orderId) {
  const o = orders.find(item => item.id === orderId);
  if (!o) return;
  const lines = [
    `*PEDIDO — PLÁCIDO BEBIDAS*`,
    `Pedido: *#${o.id}*`,
    `Cliente: *${o.customerName}*`,
    `Endereço: ${o.customerAddress}`,
    `Pagamento: *${o.paymentMethod}*`
  ];
  if (o.favoriteTeam) lines.push(`Time do coração: *${o.favoriteTeam}*`);
  lines.push(
    ``,
    ...(o.items || []).map(i => {
      const meta = [i.subcategory, i.size].filter(Boolean).join(", ");
      return `• ${i.qty}x ${i.name} [${i.optionName}]${meta ? ` (${meta})` : ""} — ${formatBRL(i.qty * i.price)}`;
    }),
    ``
  );
  if (o.couponCode) lines.push(`Cupom (*${o.couponCode}*): -${formatBRL(o.discount || 0)}`);
  if (o.teamDiscount > 0) lines.push(`Desconto do time (*${o.favoriteTeam || "Time"}*): -${formatBRL(o.teamDiscount)}`);
  lines.push(`*Total: ${formatBRL(o.total)}*`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
}

async function initAdmin() {
  await loadAllFromSupabase();
  updateAdminAuthView();
}

initAdmin();