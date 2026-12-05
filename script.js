// =========================================================
// CONFIGURAÇÃO DO SUPABASE — PLÁCIDO BEBIDAS
// =========================================================
const SUPABASE_URL = "https://saqthyehjfjthnpatzia.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhcXRoeWVoamZqdGhucGF0emlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0NTQ2MzMsImV4cCI6MjExMjAzMDYzM30.dHzE7ohC4br4kUA_eBpZh5x1-f4n_sp_1So4VPuOBR0";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Altere para o número oficial da Plácido Bebidas com DDI + DDD
const WHATSAPP_NUMBER = "5535920021388";
const DEFAULT_ADMIN_PASSWORD = "placido123";
const DEFAULT_DRINKS_BANNER_SRC = "bebidas-fundo-azul.jpg";

const DEFAULT_FOOTER_SETTINGS = {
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
  {
    id: 1,
    name: "Spaten",
    category: "Cervejas",
    subcategory: "Spaten",
    size: "350ml",
    image: "",
    warmPrice: 5.50,
    icePrice: 6.50,
    promoPrice: 4.99,
    promoLabel: "Oferta da Semana"
  },
  {
    id: 2,
    name: "Jack Daniel's",
    category: "Whisky",
    subcategory: "Garrafa",
    size: "1L",
    image: "",
    warmPrice: 159.90,
    icePrice: 0,
    promoPrice: 0,
    promoLabel: ""
  },
  {
    id: 3,
    name: "Água S/Gas",
    category: "Não Alcoólicos",
    subcategory: "Água",
    size: "510ml",
    image: "",
    warmPrice: 2.00,
    icePrice: 2.50,
    promoPrice: 0,
    promoLabel: ""
  }
];

const DEFAULT_TEAMS_NAMES = [
  "Flamengo", "Palmeiras", "Cruzeiro", "Fluminense", "Athletico-PR",
  "Bahia", "Santos", "Atlético-MG", "Red Bull Bragantino", "Vasco",
  "São Paulo", "Coritiba", "Vitória", "Corinthians", "Mirassol",
  "Botafogo", "Internacional", "Grêmio", "Remo", "Chapecoense",
  "Santa Cruz", "Sport", "Náutico", "CSA", "CRB"
];

// Estado em memória sincronizado com o Supabase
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

let isAdminUnlocked = false;
let activeAdminTab = "overview";
let cart = [];
let appliedCouponCode = "";
let activeCategory = "Todos";
let activeSubcategory = "Todas";
let editingProductId = null;
let editingSubcatOriginal = null;

// =========================================================
// FUNÇÕES DE BANCO DE DADOS (SUPABASE)
// =========================================================

async function saveConfigKey(key, value) {
  const { error } = await sb.from("store_config").upsert({ key, value }, { onConflict: "key" });
  if (error) console.error(`Erro ao salvar configuração (${key}):`, error);
}

async function upsertProductDB(prod) {
  const row = {
    id: prod.id,
    name: prod.name,
    category: prod.category,
    subcategory: prod.subcategory || "",
    size: prod.size || "",
    image: prod.image || "",
    warm_price: Number(prod.warmPrice || 0),
    ice_price: Number(prod.icePrice || 0),
    promo_price: Number(prod.promoPrice || 0),
    promo_label: prod.promoLabel || ""
  };
  const { error } = await sb.from("products").upsert(row, { onConflict: "id" });
  if (error) console.error("Erro ao salvar produto:", error);
}

async function deleteProductDB(id) {
  const { error } = await sb.from("products").delete().eq("id", id);
  if (error) console.error("Erro ao excluir produto:", error);
}

async function insertOrderDB(order) {
  const row = {
    id: order.id,
    date: order.date,
    customer_name: order.customerName,
    customer_address: order.customerAddress,
    payment_method: order.paymentMethod,
    favorite_team: order.favoriteTeam || "",
    team_discount: Number(order.teamDiscount || 0),
    team_promo_message: order.teamPromoMessage || "",
    coupon_code: order.couponCode || "",
    discount: Number(order.discount || 0),
    subtotal: Number(order.subtotal || 0),
    items: order.items,
    total: Number(order.total || 0)
  };
  const { error } = await sb.from("orders").insert(row);
  if (error) console.error("Erro ao salvar pedido:", error);
}

async function clearOrdersDB() {
  const { error } = await sb.from("orders").delete().neq("id", "");
  if (error) console.error("Erro ao limpar pedidos:", error);
}

async function upsertCouponDB(coupon) {
  const row = {
    id: coupon.id,
    code: coupon.code,
    type: coupon.type,
    value: Number(coupon.value),
    min_order: Number(coupon.minOrder || 0),
    active: Boolean(coupon.active)
  };
  const { error } = await sb.from("coupons").upsert(row, { onConflict: "id" });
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
        promoLabel: r.promo_label || ""
      }));
    } else if (!prodRes.error) {
      for (const p of DEFAULT_PRODUCTS) {
        await upsertProductDB(p);
      }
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

// =========================================================
// FUNÇÕES DE INTERFACE E REGRAS DE NEGÓCIO
// =========================================================

function formatBRL(val) {
  return Number(val || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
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
  renderCouponBannerOnStore();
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

  const newCoupon = {
    id: Date.now(),
    code,
    type,
    value,
    minOrder,
    active: true
  };

  coupons.unshift(newCoupon);
  await upsertCouponDB(newCoupon);

  document.getElementById("newCouponCode").value = "";
  document.getElementById("newCouponValue").value = "";
  document.getElementById("newCouponMinOrder").value = "";

  renderCouponsTable();
  renderCouponBannerOnStore();
  renderCart();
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
  renderCouponBannerOnStore();
  renderCart();
}

async function deleteCoupon(couponId) {
  const target = coupons.find(c => c.id === couponId);
  if (target && appliedCouponCode === target.code) {
    appliedCouponCode = "";
    document.getElementById("couponCodeInput").value = "";
  }
  coupons = coupons.filter(c => c.id !== couponId);
  await deleteCouponDB(couponId);
  renderCouponsTable();
  renderCouponBannerOnStore();
  renderCart();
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

/* Desconto por time do coração */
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
  updateTeamSelectionPreview();
  renderCart();
  alert("Configuração de desconto do time salva!");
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

/* Times do coração */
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
  populateTeamSelect();
  renderAdminTeamsGrid();
  alert("Símbolo do time atualizado!");
}

async function clearTeamCrest(teamId) {
  teams = teams.map(t => t.id === teamId ? { ...t, image: "" } : t);
  await saveConfigKey("teams", teams);
  populateTeamSelect();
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

/* Banner inicial grande entre Hero e Lista de Bebidas */
function updateHeroBannerPreview() {
  const url = document.getElementById("heroBannerUrlInput")?.value.trim() || "";
  const wrap = document.getElementById("heroBannerPreviewWrap");
  const img = document.getElementById("heroBannerPreviewImg");
  if (!wrap || !img) return;

  if (!url) {
    wrap.style.display = "none";
    img.src = "";
    return;
  }
  img.src = url;
  wrap.style.display = "flex";
}

function handleHeroBannerUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const inputEl = document.getElementById("heroBannerUrlInput");
    if (inputEl) inputEl.value = String(reader.result || "");
    updateHeroBannerPreview();
  };
  reader.readAsDataURL(file);
}

async function clearHeroBanner() {
  footerSettings.heroBannerImage = "";
  footerSettings.heroBannerTitle = "";
  footerSettings.heroBannerSubtitle = "";
  const urlInput = document.getElementById("heroBannerUrlInput");
  const fileInput = document.getElementById("heroBannerFileInput");
  const titleInput = document.getElementById("heroBannerTitleInput");
  const subInput = document.getElementById("heroBannerSubtitleInput");
  if (urlInput) urlInput.value = "";
  if (fileInput) fileInput.value = "";
  if (titleInput) titleInput.value = "";
  if (subInput) subInput.value = "";
  await saveConfigKey("footerSettings", footerSettings);
  renderFooterAndBanner();
  updateHeroBannerPreview();
}

/* Prévias e uploads do Rodapé e Redes Sociais */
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
    { key: "instagram", inputId: "socialInstagramImgUrl", imgId: "adminPreviewInstagram", textId: "adminPreviewTextInstagram" },
    { key: "x", inputId: "socialXImgUrl", imgId: "adminPreviewX", textId: "adminPreviewTextX" },
    { key: "whatsapp", inputId: "socialWhatsappImgUrl", imgId: "adminPreviewWhatsapp", textId: "adminPreviewTextWhatsapp" }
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

function renderSocialLinksBar() {
  const items = [
    {
      key: "instagram",
      linkId: "socialLinkInstagram",
      imgId: "socialImgInstagram",
      fallbackId: "socialFallbackInstagram",
      defaultHref: DEFAULT_SOCIAL_LINKS.instagram.url
    },
    {
      key: "x",
      linkId: "socialLinkX",
      imgId: "socialImgX",
      fallbackId: "socialFallbackX",
      defaultHref: DEFAULT_SOCIAL_LINKS.x.url
    },
    {
      key: "whatsapp",
      linkId: "socialLinkWhatsapp",
      imgId: "socialImgWhatsapp",
      fallbackId: "socialFallbackWhatsapp",
      defaultHref: `https://wa.me/${WHATSAPP_NUMBER}`
    }
  ];

  items.forEach(item => {
    const data = socialLinks[item.key] || {};
    const linkEl = document.getElementById(item.linkId);
    const imgEl = document.getElementById(item.imgId);
    const fallbackEl = document.getElementById(item.fallbackId);
    if (!linkEl || !imgEl || !fallbackEl) return;

    const href = String(data.url || "").trim() || item.defaultHref;
    linkEl.href = href;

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
  renderSocialLinksBar();
  alert("Redes sociais salvas com sucesso!");
}

/* Banner inicial, Rodapé em azul médio, imagem das bebidas e logo P&B */
function renderFooterAndBanner() {
  const promoSection = document.getElementById("promoHeroSection");
  const promoImg = document.getElementById("promoHeroImg");
  const promoCaptionWrap = document.getElementById("promoHeroCaptionWrap");
  const promoTitleEl = document.getElementById("promoHeroTitle");
  const promoSubtitleEl = document.getElementById("promoHeroSubtitle");

  const activeHeroSrc = String(footerSettings.heroBannerImage || "").trim();
  if (promoSection && promoImg) {
    if (activeHeroSrc) {
      promoSection.style.display = "block";
      promoImg.src = activeHeroSrc;
      promoImg.onerror = () => { promoSection.style.display = "none"; };

      const hasHeroTitle = Boolean(String(footerSettings.heroBannerTitle || "").trim());
      const hasHeroSub = Boolean(String(footerSettings.heroBannerSubtitle || "").trim());
      if (promoCaptionWrap && promoTitleEl && promoSubtitleEl) {
        if (hasHeroTitle || hasHeroSub) {
          promoCaptionWrap.style.display = "block";
          promoTitleEl.textContent = footerSettings.heroBannerTitle || "";
          promoSubtitleEl.textContent = footerSettings.heroBannerSubtitle || "";
        } else {
          promoCaptionWrap.style.display = "none";
        }
      }
    } else {
      promoSection.style.display = "none";
      promoImg.src = "";
    }
  }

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

function populateFooterAdminInputs() {
  document.getElementById("heroBannerUrlInput").value = footerSettings.heroBannerImage || "";
  document.getElementById("heroBannerTitleInput").value = footerSettings.heroBannerTitle || "";
  document.getElementById("heroBannerSubtitleInput").value = footerSettings.heroBannerSubtitle || "";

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
  updateHeroBannerPreview();
  updateFooterBannerPreview();
  updateFooterBwPreview();
  updateSocialPreviews();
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
  renderFooterAndBanner();
  updateFooterBannerPreview();
}

async function saveFooterSettings() {
  footerSettings = {
    heroBannerImage: document.getElementById("heroBannerUrlInput").value.trim(),
    heroBannerTitle: document.getElementById("heroBannerTitleInput").value.trim(),
    heroBannerSubtitle: document.getElementById("heroBannerSubtitleInput").value.trim(),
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
  renderFooterAndBanner();
  alert("Configurações do banner e do rodapé salvas com sucesso!");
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

/* Navegação por Abas no Painel de Controle */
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

/* Autenticação do Acesso */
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

/* Logo no topo e rodapé P&B */
function applyBrandLogo() {
  const img = document.getElementById("brandLogoImg");
  const fallback = document.getElementById("brandFallback");
  const input = document.getElementById("brandLogoInput");

  if (input) input.value = brandLogoUrl;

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

  renderFooterAndBanner();
  updateFooterBwPreview();
}

async function saveBrandLogo() {
  brandLogoUrl = document.getElementById("brandLogoInput").value.trim();
  footerBwLogoUrl = document.getElementById("footerBwLogoUrlInput")?.value.trim() || "";
  await Promise.all([
    saveConfigKey("brandLogoUrl", brandLogoUrl),
    saveConfigKey("footerBwLogoUrl", footerBwLogoUrl)
  ]);
  applyBrandLogo();
  alert("Logos salvas com sucesso!");
}

async function clearBrandLogo() {
  brandLogoUrl = "";
  footerBwLogoUrl = "";
  await Promise.all([
    saveConfigKey("brandLogoUrl", ""),
    saveConfigKey("footerBwLogoUrl", "")
  ]);
  const bwInput = document.getElementById("footerBwLogoUrlInput");
  if (bwInput) bwInput.value = "";
  applyBrandLogo();
}

function switchView(view) {
  const isAdmin = view === "admin";
  document.getElementById("storeView").style.display = isAdmin ? "none" : "block";
  document.getElementById("adminView").classList.toggle("active", isAdmin);
  document.getElementById("btnViewStore").classList.toggle("btn-primary", !isAdmin);
  document.getElementById("btnViewAdmin").classList.toggle("active", isAdmin);
  if (isAdmin) updateAdminAuthView();
}

/* Categorias e Subcategorias na Loja */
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

/* Subcategorias e Imagens de Marca no Painel */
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
      subcategoriesMap[origCat] = origList.map(s =>
        s.name === oldName ? { name: newName, image: newImage } : s
      );
    } else {
      subcategoriesMap[origCat] = origList.filter(s => s.name !== oldName);
      if (!subcategoriesMap[origCat].length) {
        subcategoriesMap[origCat] = [{ name: "Geral", image: "" }];
      }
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

    if (activeSubcategory === oldName) activeSubcategory = newName;

    for (const up of updatedProducts) {
      await upsertProductDB(up);
    }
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

  renderCategories();
  populateProductSubcategories(document.getElementById("newProdSubcategory").value);
  renderSubcatManagerList();
  renderProducts();
  renderAdmin();
}

async function deleteSubcategory(cat, subName) {
  const list = subcategoriesMap[cat] || [];
  if (list.length <= 1) return alert("Cada categoria precisa manter pelo menos uma subcategoria.");

  const inUse = products.some(p => p.category === cat && p.subcategory === subName);
  if (inUse) return alert("Existem produtos usando essa subcategoria. Edite esses produtos antes de excluir.");

  subcategoriesMap[cat] = list.filter(s => s.name !== subName);
  await saveConfigKey("subcategories", subcategoriesMap);
  if (activeSubcategory === subName) activeSubcategory = "Todas";
  renderCategories();
  populateProductSubcategories();
  renderSubcatManagerList();
  renderProducts();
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

/* Preços e Produtos na Loja */
function buildPriceRowsHtml(p) {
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
    const hasPromo = p.promoPrice > 0;
    const imgHtml = p.image
      ? `<img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><span class="no-img-placeholder" style="display:none;">Sem imagem</span>`
      : `<span class="no-img-placeholder">Sem imagem</span>`;

    return `
      <article class="product-card">
        <div class="product-img-wrap">
          ${imgHtml}
          ${hasPromo ? `<span class="promo-ribbon">${p.promoLabel || "Oferta da Semana"}</span>` : ""}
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

/* Carrinho e WhatsApp */
function addToCart(productId, optionName, unitPrice) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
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
  const finalTotal = Math.max(0, afterCoupon - teamCalc.discount);

  document.getElementById("cartCountBadge").textContent = `${totalUnits} ${totalUnits === 1 ? "item" : "itens"}`;
  document.getElementById("cartSubtotal").textContent = formatBRL(subtotalValue);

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

  document.getElementById("cartTotal").textContent = formatBRL(finalTotal);

  if (!cart.length) {
    container.innerHTML = `<div class="empty">Seu carrinho está vazio.</div>`;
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
  const method = document.getElementById("paymentMethod").value;
  document.getElementById("trocoWrap").style.display = method === "Dinheiro" ? "block" : "none";
}

async function sendOrderToWhatsApp() {
  if (!cart.length) return alert("Adicione pelo menos um produto ao carrinho antes de enviar.");

  const customerName = document.getElementById("customerName").value.trim();
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const trocoValue = document.getElementById("trocoValue").value.trim();
  const favoriteTeam = document.getElementById("favoriteTeamSelect").value;

  if (!customerName || !customerAddress) {
    return alert("Preencha o nome do cliente e o endereço de entrega.");
  }

  const subtotalValue = cart.reduce((acc, i) => acc + i.qty * i.price, 0);
  const couponCalc = calculateCouponDiscount(subtotalValue);
  const afterCoupon = Math.max(0, subtotalValue - couponCalc.discount);
  const teamCalc = calculateTeamDiscount(favoriteTeam, afterCoupon);
  const finalTotal = Math.max(0, afterCoupon - teamCalc.discount);

  const paymentLabel = paymentMethod === "Dinheiro" && trocoValue
    ? `${paymentMethod} (Troco: ${trocoValue})`
    : paymentMethod;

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

  orders.unshift(order);
  await insertOrderDB(order);
  updateOrdersBadge();

  const lines = [
    `*NOVO PEDIDO — PLÁCIDO BEBIDAS*`,
    `Pedido: *#${order.id}*`,
    `Cliente: *${customerName}*`,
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

  lines.push(``, `*Total: ${formatBRL(finalTotal)}*`);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank");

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

function updateOrdersBadge() {
  document.getElementById("adminOrdersBadge").textContent = orders.length;
}

/* Gráficos Mais Vendidas e Menos Vendidas */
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

/* Produtos no Painel */
function clearProductForm() {
  ["newProdName", "newProdSize", "newProdImage", "newProdWarm", "newProdIce", "newProdPromo", "newProdPromoLabel"]
    .forEach(id => { document.getElementById(id).value = ""; });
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

  if (!name) return alert("Informe o nome do produto.");
  if (!category || !subcategory) return alert("Selecione a categoria e a subcategoria do produto.");
  if (warmPrice <= 0 && icePrice <= 0 && promoPrice <= 0) {
    return alert("Informe pelo menos um preço (Quente, Gelada ou Promocional).");
  }

  let savedObj = null;

  if (editingProductId !== null) {
    const index = products.findIndex(p => p.id === editingProductId);
    if (index !== -1) {
      savedObj = {
        ...products[index],
        name, category, subcategory, size, image,
        warmPrice, icePrice, promoPrice, promoLabel
      };
      products[index] = savedObj;
    }
  } else {
    savedObj = {
      id: Date.now(),
      name, category, subcategory, size, image,
      warmPrice, icePrice, promoPrice, promoLabel
    };
    products.unshift(savedObj);
  }

  if (savedObj) await upsertProductDB(savedObj);
  clearProductForm();
  renderProducts();
  renderAdmin();
}

async function deleteProduct(id) {
  if (editingProductId === id) clearProductForm();
  products = products.filter(p => p.id !== id);
  await deleteProductDB(id);
  renderProducts();
  renderAdmin();
}

async function clearOrders() {
  if (!orders.length) return;
  if (confirm("Deseja apagar o histórico de pedidos salvos no banco de dados?")) {
    orders = [];
    await clearOrdersDB();
    updateOrdersBadge();
    renderAdmin();
  }
}

function renderAdmin() {
  updateOrdersBadge();
  applyBrandLogo();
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
          <strong>#${o.id} • ${o.customerName}</strong>
          <p>${o.date}</p>
          <p><strong>Endereço:</strong> ${o.customerAddress}</p>
          ${o.favoriteTeam ? `<p><strong>Time:</strong> ${o.favoriteTeam}</p>` : ""}
        </div>
        <div>
          <strong>Pedido:</strong>
          ${o.items.map(i => {
            const meta = [i.subcategory, i.size].filter(Boolean).join(", ");
            return `<p>${i.qty}x ${i.name} [${i.optionName}]${meta ? ` (${meta})` : ""} — ${formatBRL(i.qty * i.price)}</p>`;
          }).join("")}
        </div>
        <div>
          <p><strong>Pagamento:</strong> ${o.paymentMethod}</p>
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
      <td>${p.warmPrice > 0 ? formatBRL(p.warmPrice) : "—"}</td>
      <td>${p.icePrice > 0 ? formatBRL(p.icePrice) : "—"}</td>
      <td>${p.promoPrice > 0 ? `${formatBRL(p.promoPrice)} (${p.promoLabel || "Promo"})` : "—"}</td>
      <td>
        <div class="table-actions">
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
    ...o.items.map(i => {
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

// =========================================================
// INICIALIZAÇÃO ASSÍNCRONA COM SUPABASE
// =========================================================
async function initApp() {
  await loadAllFromSupabase();
  applyBrandLogo();
  switchView("store");
  renderCouponBannerOnStore();
  populateTeamSelect();
  renderCategories();
  populateSubcatAdminSelects("Cervejas");
  renderProducts();
  renderCart();
  updateOrdersBadge();
}

initApp();
