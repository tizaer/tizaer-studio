// CONFIGURACIÓN DE WHATSAPP (Cambia este número por el tuyo en formato internacional sin +)
const WHATSAPP_NUMBER = "584226007017";

// Opcional para pruebas en local: si quieres fijar un dominio base público en vez de 127.0.0.1,
// pon por ejemplo "https://tizaer.ifree.page/tizaer/". Déjalo vacío "" para usar window.location.href.
const PUBLIC_SHARE_BASE_URL = "";

const GAP_LOOKAHEAD = 3;

let __lastWhatsAppOrderRef = "";

function generateUniqueWhatsAppOrderRef(prefix = "TZR") {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const h = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  const ms = String(now.getMilliseconds()).padStart(3, "0");

  const cryptoObj = typeof window !== "undefined" && (window.crypto || window.msCrypto);
  let randPart = "";
  if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
    const arr = new Uint32Array(2);
    cryptoObj.getRandomValues(arr);
    randPart = `${arr[0].toString(36).toUpperCase().slice(0, 4)}${arr[1].toString(36).toUpperCase().slice(0, 4)}`;
  } else {
    randPart = `${Math.random().toString(36).toUpperCase().slice(2, 6)}${Math.random().toString(36).toUpperCase().slice(2, 6)}`;
  }

  let candidate = `${prefix}-${y}${m}${d}-${h}${min}${s}${ms}-${randPart}`;
  if (candidate === __lastWhatsAppOrderRef) {
    const extra = Math.floor(1000 + Math.random() * 9000);
    candidate = `${prefix}-${y}${m}${d}-${h}${min}${s}${ms}-${randPart}${extra}`;
  }
  __lastWhatsAppOrderRef = candidate;
  return candidate;
}

const GARMENT_TYPES = [
  {
    category: "oversize",
    filePrefix: "IMG.Oversize",
    idPrefix: "OVZ",
    label: "Oversize",
    tagBase: "OVERSIZE",
    defaultPrice: 25,
    currency: "USD",
    desc: "Caída amplia en hombros, cuello acanalado grueso y algodón premium de alto gramaje. Hecha por encargo."
  },
  {
    category: "boxy",
    filePrefix: "IMG.Boxyfit",
    idPrefix: "BOX",
    label: "Boxy Fit",
    tagBase: "BOXY FIT",
    defaultPrice: 26,
    currency: "USD",
    desc: "Corte cuadrado moderno con largo ajustado a la cintura y mangas anchas. Ideal para layering urbano."
  },
  {
    category: "slim",
    filePrefix: "IMG.Slimfit",
    idPrefix: "SLM",
    label: "Slim Fit",
    tagBase: "SLIM FIT",
    defaultPrice: 22,
    currency: "USD",
    desc: "Silueta entallada al cuerpo en tela rib elástica de alta recuperación con acabado minimalista."
  },
  {
    category: "hoodies",
    filePrefix: "IMG.Hoodie",
    idPrefix: "HOD",
    label: "Hoodie",
    tagBase: "HOODIE",
    defaultPrice: 42,
    currency: "USD",
    desc: "Capucha doble estructurada sin cordones, corte boxy-oversize y bolsillo canguro reforzado."
  },
  {
    category: "pullover",
    filePrefix: "IMG.Pullover",
    idPrefix: "PUL",
    label: "Pullover",
    tagBase: "PULLOVER",
    defaultPrice: 36,
    currency: "USD",
    desc: "Sudadera cuello redondo con puños y pretina de alta densidad. Personalizable en pecho o espalda."
  },
  {
    category: "monos",
    filePrefix: "IMG.Monos",
    idPrefix: "MON",
    label: "Mono Baggy",
    tagBase: "MONOS BAGGYS",
    defaultPrice: 38,
    currency: "USD",
    desc: "Pantalón mono corte súper ancho con caída recta sobre el calzado, pretina elástica y bolsillos profundos."
  }
];

const VARIANT_COLORS = [
  "Negro",
  "Blanco",
  "Beige",
  "Azul",
  "Rojo",
  "Rosado",
  "Gris",
  "Verde",
  "Marron",
  "Vinotinto",
  "Morado",
  "Amarillo",
  "Naranja"
];

const VARIANT_COLOR_HEX = {
  Negro: "#0B0C10",
  Blanco: "#F4F6FB",
  Beige: "#D6C3A5",
  Azul: "#0032E7",
  Rojo: "#D92638",
  Rosado: "#F28BAE",
  Gris: "#7B818F",
  Verde: "#1E7F4F",
  Marron: "#6E4730",
  Vinotinto: "#6A1527",
  Morado: "#6B2CF5",
  Amarillo: "#E8C538",
  Naranja: "#E86A24"
};

const COLOR_ACCENT_MAP = {
  Negro: { accent: "#3b66ff", soft: "rgba(59, 102, 255, 0.22)", glow: "rgba(59, 102, 255, 0.45)", tintOpacity: 0 },
  Blanco: { accent: "#eef2ff", soft: "rgba(238, 242, 255, 0.18)", glow: "rgba(238, 242, 255, 0.36)", tintOpacity: 0.26 },
  Beige: { accent: "#e6d2b0", soft: "rgba(214, 195, 165, 0.22)", glow: "rgba(214, 195, 165, 0.42)", tintOpacity: 0.28 },
  Azul: { accent: "#0032E7", soft: "rgba(0, 50, 231, 0.26)", glow: "rgba(0, 50, 231, 0.52)", tintOpacity: 0.3 },
  Rojo: { accent: "#ff3b4f", soft: "rgba(217, 38, 56, 0.24)", glow: "rgba(255, 59, 79, 0.48)", tintOpacity: 0.28 },
  Rosado: { accent: "#ff8fb8", soft: "rgba(242, 139, 174, 0.24)", glow: "rgba(255, 143, 184, 0.45)", tintOpacity: 0.28 },
  Gris: { accent: "#9aa2b4", soft: "rgba(123, 129, 143, 0.22)", glow: "rgba(154, 162, 180, 0.4)", tintOpacity: 0.25 },
  Verde: { accent: "#22c574", soft: "rgba(30, 127, 79, 0.25)", glow: "rgba(34, 197, 116, 0.46)", tintOpacity: 0.28 },
  Marron: { accent: "#a86f4c", soft: "rgba(110, 71, 48, 0.26)", glow: "rgba(168, 111, 76, 0.45)", tintOpacity: 0.28 },
  Vinotinto: { accent: "#a82440", soft: "rgba(106, 21, 39, 0.26)", glow: "rgba(168, 36, 64, 0.46)", tintOpacity: 0.28 },
  Morado: { accent: "#8c57ff", soft: "rgba(107, 44, 245, 0.25)", glow: "rgba(140, 87, 255, 0.48)", tintOpacity: 0.28 },
  Amarillo: { accent: "#f5d442", soft: "rgba(232, 197, 56, 0.24)", glow: "rgba(245, 212, 66, 0.45)", tintOpacity: 0.28 },
  Naranja: { accent: "#ff7e33", soft: "rgba(232, 106, 36, 0.25)", glow: "rgba(255, 126, 51, 0.48)", tintOpacity: 0.28 }
};

function getColorThemeByName(colorName, isOtherTone = false) {
  if (isOtherTone) {
    return {
      accent: "#4d7cff",
      soft: "rgba(0, 50, 231, 0.24)",
      glow: "rgba(77, 124, 255, 0.5)",
      tintOpacity: 0
    };
  }
  const clean = String(colorName || "").split("(")[0].trim();
  const key = Object.keys(COLOR_ACCENT_MAP).find(
    (k) => k.toLowerCase() === clean.toLowerCase()
  );
  return key ? COLOR_ACCENT_MAP[key] : COLOR_ACCENT_MAP.Negro;
}

function applyModalDynamicTheme(colorName, isOtherTone = false) {
  const modalBox = document.querySelector("#orderModal .modal-box");
  if (!modalBox) return;
  const theme = getColorThemeByName(colorName, isOtherTone);
  modalBox.style.setProperty("--modal-accent", theme.accent);
  modalBox.style.setProperty("--modal-accent-soft", theme.soft);
  modalBox.style.setProperty("--modal-accent-glow", theme.glow);
  modalBox.dataset.accentColor = theme.accent;
}

function triggerPreviewPulseAnimation() {
  const previewCard = document.getElementById("modalProductPreviewBox");
  if (!previewCard) return;
  previewCard.classList.remove("is-updating");
  void previewCard.offsetWidth;
  previewCard.classList.add("is-updating");
  window.clearTimeout(previewCard._pulseTimer);
  previewCard._pulseTimer = window.setTimeout(() => {
    previewCard.classList.remove("is-updating");
  }, 580);
}

function formatTotalPriceDisplay(itemOrVariant, qty = 1) {
  const safeQty = Math.max(1, parseInt(qty, 10) || 1);
  if (!itemOrVariant) return "";
  const unitVal = Number(itemOrVariant.price);
  if (!Number.isNaN(unitVal)) {
    const totalVal = unitVal * safeQty;
    const formattedTotal = Number.isInteger(totalVal) ? String(totalVal) : totalVal.toFixed(2);
    if (itemOrVariant.currency === "BCV") {
      return `${formattedTotal} BCV (×${safeQty})`;
    }
    return `$${formattedTotal} ${itemOrVariant.currency || "USD"} (×${safeQty})`;
  }
  return `${formatPriceDisplay(itemOrVariant)} (×${safeQty})`;
}

function updateModalSubtotalDisplay() {
  const subEl = document.getElementById("modalOrderSubtotalVal");
  if (!subEl) return;
  const activeVar = (modalPreviewSlides && modalPreviewSlides[modalPreviewIndex]) ||
    (selectedModalProduct ? (getActiveVariantForProduct(selectedModalProduct) || selectedModalProduct) : null);
  if (!activeVar) {
    subEl.textContent = `×${selectedModalQuantity}`;
    return;
  }
  subEl.textContent = formatTotalPriceDisplay(activeVar, selectedModalQuantity);
}

function setModalQuantityValue(nextQty) {
  const parsed = parseInt(nextQty, 10);
  const clamped = Number.isNaN(parsed) ? 1 : Math.min(99, Math.max(1, parsed));
  selectedModalQuantity = clamped;
  const inputEl = document.getElementById("modalQuantityInput");
  if (inputEl && Number(inputEl.value) !== clamped) {
    inputEl.value = String(clamped);
  }
  updateModalSubtotalDisplay();
  updateOrderHudTelemetry();
}

function updateOrderHudTelemetry() {
  const hudEl = document.getElementById("orderHudTelemetry");
  if (!hudEl || !selectedModalProduct) return;
  const cleanColor = String(selectedModalColor || "Negro").split("(")[0].trim().toUpperCase();
  hudEl.textContent = `${selectedModalProduct.id} // CANT. ${selectedModalQuantity} // ${cleanColor} // TALLA ${selectedModalSize}`;
}

function getColorHexByName(colorName) {
  if (!colorName) return "#0032E7";
  const key = Object.keys(VARIANT_COLOR_HEX).find(
    (k) => k.toLowerCase() === String(colorName).trim().toLowerCase()
  );
  return key ? VARIANT_COLOR_HEX[key] : "#0032E7";
}

const SUPPORTED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

let CATALOG_PRODUCTS = [];
const activeVariantByProductId = {};

function checkImageExists(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

async function resolveFirstExistingExtension(basePathWithoutExt) {
  for (const ext of SUPPORTED_EXTENSIONS) {
    const candidateUrl = `${basePathWithoutExt}.${ext}`;
    if (await checkImageExists(candidateUrl)) {
      return candidateUrl;
    }
  }
  return null;
}

function parsePriceToken(priceToken, fallbackPrice, fallbackCurrency = "USD") {
  if (!priceToken) {
    return {
      price: fallbackPrice,
      currency: fallbackCurrency,
      priceLabel: fallbackCurrency === "BCV" ? `${fallbackPrice} BCV` : `$${fallbackPrice} ${fallbackCurrency}`
    };
  }

  const clean = String(priceToken).trim().toUpperCase();
  const match = clean.match(/^(\d+(?:[.,]\d+)?)\s*(BCV|USD|BS|\$)?$/i);
  if (!match) {
    return {
      price: fallbackPrice,
      currency: fallbackCurrency,
      priceLabel: fallbackCurrency === "BCV" ? `${fallbackPrice} BCV` : `$${fallbackPrice} ${fallbackCurrency}`
    };
  }

  const rawNum = match[1].replace(",", ".");
  const parsedNum = parseFloat(rawNum);
  const amount = Number.isNaN(parsedNum) ? fallbackPrice : parsedNum;
  const rawCurr = (match[2] || fallbackCurrency).toUpperCase();
  const currency = rawCurr === "$" ? "USD" : rawCurr;
  const priceLabel = currency === "BCV" ? `${amount} BCV` : `${amount} ${currency}`;

  return {
    price: amount,
    currency,
    priceLabel: currency === "USD" ? `$${amount} USD` : priceLabel
  };
}

function formatPriceDisplay(itemOrVariant) {
  if (!itemOrVariant) return "";
  if (itemOrVariant.priceLabel) return itemOrVariant.priceLabel;
  return itemOrVariant.currency === "BCV"
    ? `${itemOrVariant.price} BCV`
    : `$${itemOrVariant.price} USD`;
}

async function fetchDirectoryFileList() {
  try {
    const resp = await fetch("assets/", { cache: "no-store" });
    if (!resp.ok) return [];
    const contentType = resp.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return [];
    const html = await resp.text();
    const matches = [];
    const hrefRegex = /href=["']([^"']+\.(?:jpg|jpeg|png|webp))["']/gi;
    let m;
    while ((m = hrefRegex.exec(html)) !== null) {
      const rawHref = decodeURIComponent(m[1]);
      const baseName = rawHref.split("/").pop();
      if (baseName) matches.push(baseName);
    }
    return Array.from(new Set(matches));
  } catch (_) {
    return [];
  }
}

const PREFIX_ALIAS_MAP = {
  "img.oversize": "IMG.Oversize",
  "img.oversizes": "IMG.Oversize",
  "img.boxyfit": "IMG.Boxyfit",
  "img.boxy": "IMG.Boxyfit",
  "img.slimfit": "IMG.Slimfit",
  "img.slim": "IMG.Slimfit",
  "img.hoodie": "IMG.Hoodie",
  "img.hoodies": "IMG.Hoodie",
  "img.pullover": "IMG.Pullover",
  "img.pullovers": "IMG.Pullover",
  "img.monos": "IMG.Monos",
  "img.mono": "IMG.Monos",
  "img.monobaggy": "IMG.Monos"
};

function normalizeGarmentPrefix(rawPrefix) {
  if (!rawPrefix) return "";
  const clean = String(rawPrefix).trim().replace(/[_\s]+/g, ".");
  const lower = clean.toLowerCase();
  return PREFIX_ALIAS_MAP[lower] || clean;
}

function parseAssetFilename(filename) {
  const withoutExt = filename.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const hasCarouselTag = /(?:^|[-_\s.])carrusel(?:[-_\s.]|$)/i.test(withoutExt);
  const strippedWithoutExt = withoutExt.replace(/(?:^|[-_\s.])carrusel(?=($|[-_\s.]))/ig, "").replace(/--+/g, "-").replace(/^-|-$/g, "");
  const regex = /^(IMG\.[A-Za-z_]+)-(\d+)(?:-([A-Za-zÁÉÍÓÚáéíóúÑñ]+?)(\d*))?(?:-(\d+(?:[.,]\d+)?(?:BCV|USD|BS)?))?$/i;
  const match = strippedWithoutExt.match(regex);
  if (!match) return null;

  const filePrefix = normalizeGarmentPrefix(match[1]);
  const numStr = match[2].padStart(2, "0");
  const colorRaw = match[3] || "";
  const colorShotNum = match[4] || "";
  const priceToken = match[5] || "";

  const typeCfg = GARMENT_TYPES.find(
    (t) => t.filePrefix.toLowerCase() === filePrefix.toLowerCase()
  );
  if (!typeCfg) return null;

  const colorFormatted = colorRaw
    ? colorRaw.charAt(0).toUpperCase() + colorRaw.slice(1).toLowerCase()
    : "";

  const priceInfo = parsePriceToken(priceToken, typeCfg.defaultPrice, typeCfg.currency);

  return {
    typeCfg,
    numStr,
    productKey: `${typeCfg.filePrefix}-${numStr}`,
    isColorVariant: Boolean(colorFormatted),
    colorName: colorFormatted,
    shotNumber: colorShotNum,
    variantCode: colorFormatted ? `${colorFormatted}${colorShotNum || "1"}` : "BASE",
    variantLabel: colorFormatted ? (colorShotNum ? `${colorFormatted} #${colorShotNum}` : colorFormatted) : `#${numStr}`,
    price: priceInfo.price,
    currency: priceInfo.currency,
    priceLabel: priceInfo.priceLabel,
    hasExplicitPrice: Boolean(priceToken),
    isCarousel: hasCarouselTag,
    image: `assets/${filename}`
  };
}

async function discoverVariantsForProduct(typeCfg, numStr, dirFilesForProduct) {
  const variants = [];
  const seenUrls = new Set();

  if (dirFilesForProduct && dirFilesForProduct.length > 0) {
    for (const parsed of dirFilesForProduct) {
      if (!seenUrls.has(parsed.image)) {
        seenUrls.add(parsed.image);
        variants.push(parsed);
      }
    }
  }

  const basePrefix = `assets/${typeCfg.filePrefix}-${numStr}`;
  const baseUrl = await resolveFirstExistingExtension(basePrefix);
  if (baseUrl && !seenUrls.has(baseUrl)) {
    seenUrls.add(baseUrl);
    const pInfo = parsePriceToken("", typeCfg.defaultPrice, typeCfg.currency);
    variants.push({
      typeCfg,
      numStr,
      productKey: `${typeCfg.filePrefix}-${numStr}`,
      isColorVariant: false,
      colorName: "",
      shotNumber: "",
      variantCode: "BASE",
      variantLabel: "Principal",
      price: pInfo.price,
      currency: pInfo.currency,
      priceLabel: pInfo.priceLabel,
      hasExplicitPrice: false,
      isCarousel: false,
      image: baseUrl
    });
  }

  const baseCarouselUrl = await resolveFirstExistingExtension(`${basePrefix}-Carrusel`);
  if (baseCarouselUrl && !seenUrls.has(baseCarouselUrl)) {
    seenUrls.add(baseCarouselUrl);
    const pInfo = parsePriceToken("", typeCfg.defaultPrice, typeCfg.currency);
    variants.push({
      typeCfg,
      numStr,
      productKey: `${typeCfg.filePrefix}-${numStr}`,
      isColorVariant: false,
      colorName: "",
      shotNumber: "",
      variantCode: "CARRUSEL",
      variantLabel: "Carrusel",
      price: pInfo.price,
      currency: pInfo.currency,
      priceLabel: pInfo.priceLabel,
      hasExplicitPrice: false,
      isCarousel: true,
      image: baseCarouselUrl
    });
  }

  if (!dirFilesForProduct || dirFilesForProduct.length === 0) {
    await Promise.all(
      VARIANT_COLORS.map(async (color) => {
        let shot = 1;
        while (shot <= 6) {
          const variantBase = `assets/${typeCfg.filePrefix}-${numStr}-${color}${shot}`;
          let foundUrl = await resolveFirstExistingExtension(variantBase);
          if (!foundUrl && shot === 1) {
            foundUrl = await resolveFirstExistingExtension(`assets/${typeCfg.filePrefix}-${numStr}-${color}`);
          }
          if (foundUrl) {
            if (!seenUrls.has(foundUrl)) {
              seenUrls.add(foundUrl);
              const pInfo = parsePriceToken("", typeCfg.defaultPrice, typeCfg.currency);
              variants.push({
                typeCfg,
                numStr,
                productKey: `${typeCfg.filePrefix}-${numStr}`,
                isColorVariant: true,
                colorName: color,
                shotNumber: String(shot),
                variantCode: `${color}${shot}`,
                variantLabel: `${color} #${shot}`,
                price: pInfo.price,
                currency: pInfo.currency,
                priceLabel: pInfo.priceLabel,
                hasExplicitPrice: false,
                isCarousel: false,
                image: foundUrl
              });
            }
            shot += 1;
          } else {
            break;
          }
        }

        let cShot = 1;
        while (cShot <= 6) {
          const cVariantBase = `assets/${typeCfg.filePrefix}-${numStr}-${color}${cShot}-Carrusel`;
          let foundCarouselUrl = await resolveFirstExistingExtension(cVariantBase);
          if (!foundCarouselUrl && cShot === 1) {
            foundCarouselUrl = await resolveFirstExistingExtension(`assets/${typeCfg.filePrefix}-${numStr}-${color}-Carrusel`);
          }
          if (foundCarouselUrl) {
            if (!seenUrls.has(foundCarouselUrl)) {
              seenUrls.add(foundCarouselUrl);
              const pInfo = parsePriceToken("", typeCfg.defaultPrice, typeCfg.currency);
              variants.push({
                typeCfg,
                numStr,
                productKey: `${typeCfg.filePrefix}-${numStr}`,
                isColorVariant: true,
                colorName: color,
                shotNumber: String(cShot),
                variantCode: `${color}${cShot}-CARRUSEL`,
                variantLabel: `${color} #${cShot} (Carrusel)`,
                price: pInfo.price,
                currency: pInfo.currency,
                priceLabel: pInfo.priceLabel,
                hasExplicitPrice: false,
                isCarousel: true,
                image: foundCarouselUrl
              });
            }
            cShot += 1;
          } else {
            break;
          }
        }
      })
    );
  }

  variants.sort((a, b) => {
    if (!a.isColorVariant && b.isColorVariant) return -1;
    if (a.isColorVariant && !b.isColorVariant) return 1;
    return a.variantCode.localeCompare(b.variantCode, "es", { numeric: true });
  });

  return variants;
}

function buildProductObject(typeCfg, numStr, variants) {
  const effectiveVariants = variants && variants.length > 0
    ? variants
    : [{
        typeCfg,
        numStr,
        productKey: `${typeCfg.filePrefix}-${numStr}`,
        isColorVariant: false,
        colorName: "",
        shotNumber: "",
        variantCode: "BASE",
        variantLabel: "Principal",
        price: typeCfg.defaultPrice,
        currency: typeCfg.currency,
        priceLabel: `$${typeCfg.defaultPrice} ${typeCfg.currency}`,
        hasExplicitPrice: false,
        isCarousel: false,
        image: `assets/${typeCfg.filePrefix}-${numStr}.jpg`
      }];

  const carouselVariants = effectiveVariants.filter((v) => Boolean(v.isCarousel));
  const explicitPriceVariant = effectiveVariants.find((v) => v.hasExplicitPrice) || effectiveVariants[0];

  return {
    id: `${typeCfg.idPrefix}-${numStr}`,
    numStr,
    name: `${typeCfg.label} ${numStr}`,
    category: typeCfg.category,
    tag: `${typeCfg.tagBase} // ED. ${numStr}`,
    price: explicitPriceVariant.price,
    currency: explicitPriceVariant.currency,
    priceLabel: explicitPriceVariant.priceLabel,
    image: effectiveVariants[0].image,
    variants: effectiveVariants,
    carouselVariants,
    hasCarousel: carouselVariants.length > 0,
    desc: typeCfg.desc
  };
}

async function discoverCatalogProducts() {
  const dirFilenames = await fetchDirectoryFileList();
  const parsedByProductKey = new Map();

  for (const fname of dirFilenames) {
    const parsed = parseAssetFilename(fname);
    if (!parsed) continue;
    if (!parsedByProductKey.has(parsed.productKey)) {
      parsedByProductKey.set(parsed.productKey, []);
    }
    parsedByProductKey.get(parsed.productKey).push(parsed);
  }

  const allProducts = [];

  for (const typeCfg of GARMENT_TYPES) {
    const typeProducts = [];
    let currentNum = 1;
    let missesAfterLastFound = 0;
    let sawAnyFound = false;

    while (true) {
      const numStr = String(currentNum).padStart(2, "0");
      const pKey = `${typeCfg.filePrefix}-${numStr}`;
      const dirMatches = parsedByProductKey.get(pKey) || [];

      const variants = await discoverVariantsForProduct(typeCfg, numStr, dirMatches);

      if (variants.length > 0) {
        const prod = buildProductObject(typeCfg, numStr, variants);
        typeProducts.push(prod);
        activeVariantByProductId[prod.id] = 0;
        sawAnyFound = true;
        missesAfterLastFound = 0;
      } else {
        if (!sawAnyFound) {
          break;
        }
        missesAfterLastFound += 1;
        if (missesAfterLastFound > GAP_LOOKAHEAD) {
          break;
        }
      }

      currentNum += 1;
    }

    if (typeProducts.length === 0) {
      const fallbackProd = buildProductObject(typeCfg, "01", []);
      typeProducts.push(fallbackProd);
      activeVariantByProductId[fallbackProd.id] = 0;
    }

    allProducts.push(...typeProducts);
  }

  CATALOG_PRODUCTS = allProducts;
}

function findProductById(productId) {
  return CATALOG_PRODUCTS.find((p) => p.id === productId) || null;
}

function getActiveVariantForProduct(prod) {
  if (!prod || !prod.variants || prod.variants.length === 0) return null;
  const idx = Math.min(activeVariantByProductId[prod.id] || 0, prod.variants.length - 1);
  return prod.variants[idx];
}

function renderGarmentImage(imagePath, altText) {
  return `
    <img
      src="${imagePath}"
      alt="${altText}"
      class="garment-photo"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    />
    <div class="photo-placeholder-badge" style="display:none;">
      <span>[ COLOCA TU FOTO AQUÍ ]</span>
      <small style="color:#8E95A5; margin-top:4px;">${imagePath}</small>
    </div>
  `;
}

const CAROUSEL_SUBFOLDER = "assets/carrusel";
const CAROUSEL_MAX_ITEMS = 6;
let CAROUSEL_FOLDER_ITEMS = [];

function getCarouselSubfolderUrl(relPath) {
  const cleanRel = String(relPath || "").replace(/^\/+/, "");
  return `${CAROUSEL_SUBFOLDER}/${cleanRel}`;
}

function prettifyCarouselTitle(filename) {
  const base = String(filename || "").replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const parsed = parseAssetFilename(filename);
  if (parsed) {
    return `${parsed.typeCfg.label} ${parsed.numStr}${parsed.colorName ? " — " + parsed.colorName : ""}`;
  }
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function parseCarouselSubfolderFilename(filename) {
  const withoutExt = filename.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const parsedCatalog = parseAssetFilename(filename);
  const priceMatch = withoutExt.match(/-(\d+(?:[.,]\d+)?(?:BCV|USD|BS))$/i);
  const fallbackCfg = GARMENT_TYPES[0];
  const priceInfo = parsedCatalog
    ? {
        price: parsedCatalog.price,
        currency: parsedCatalog.currency,
        priceLabel: parsedCatalog.priceLabel
      }
    : parsePriceToken(priceMatch ? priceMatch[1] : "", fallbackCfg.defaultPrice, fallbackCfg.currency);

  const matchedProduct = parsedCatalog ? findProductById(`${parsedCatalog.typeCfg.idPrefix}-${parsedCatalog.numStr}`) : null;
  const prodId = matchedProduct ? matchedProduct.id : (parsedCatalog ? `${parsedCatalog.typeCfg.idPrefix}-${parsedCatalog.numStr}` : withoutExt.toUpperCase());
  const prodName = matchedProduct ? matchedProduct.name : prettifyCarouselTitle(filename);
  const prodTag = matchedProduct ? matchedProduct.tag : (parsedCatalog ? `${parsedCatalog.typeCfg.tagBase} // CARRUSEL` : "CARRUSEL // ASSETS/CARRUSEL");
  const prodDesc = matchedProduct ? matchedProduct.desc : fallbackCfg.desc;

  return {
    id: prodId,
    name: prodName,
    tag: prodTag,
    desc: prodDesc,
    image: getCarouselSubfolderUrl(filename),
    price: priceInfo.price,
    currency: priceInfo.currency,
    priceLabel: priceInfo.priceLabel,
    isCarousel: true,
    isColorVariant: parsedCatalog ? parsedCatalog.isColorVariant : false,
    colorName: parsedCatalog ? parsedCatalog.colorName : "",
    shotNumber: parsedCatalog ? parsedCatalog.shotNumber : "",
    variantLabel: parsedCatalog ? parsedCatalog.variantLabel : withoutExt
  };
}

async function fetchCarouselSubfolderFiles() {
  try {
    const resp = await fetch(`${CAROUSEL_SUBFOLDER}/`, { cache: "no-store" });
    if (!resp.ok) return [];
    const contentType = resp.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return [];
    const html = await resp.text();
    const matches = [];
    const hrefRegex = /href=["']([^"']+\.(?:jpg|jpeg|png|webp))["']/gi;
    let m;
    while ((m = hrefRegex.exec(html)) !== null) {
      const rawHref = decodeURIComponent(m[1]);
      const baseName = rawHref.split("/").pop();
      if (baseName) matches.push(baseName);
    }
    return Array.from(new Set(matches));
  } catch (_) {
    return [];
  }
}

async function discoverCarouselFolderItems() {
  const items = [];
  const seenUrls = new Set();
  const dirFiles = await fetchCarouselSubfolderFiles();

  for (const fname of dirFiles) {
    if (items.length >= CAROUSEL_MAX_ITEMS) break;
    const item = parseCarouselSubfolderFilename(fname);
    if (!seenUrls.has(item.image)) {
      seenUrls.add(item.image);
      items.push(item);
    }
  }

  if (items.length === 0) {
    for (let i = 1; i <= CAROUSEL_MAX_ITEMS; i += 1) {
      const numStr = String(i).padStart(2, "0");
      for (const typeCfg of GARMENT_TYPES) {
        const candidateBase = `${CAROUSEL_SUBFOLDER}/${typeCfg.filePrefix}-${numStr}`;
        const foundUrl = await resolveFirstExistingExtension(candidateBase);
        if (foundUrl && !seenUrls.has(foundUrl)) {
          seenUrls.add(foundUrl);
          const baseName = foundUrl.split("/").pop();
          items.push(parseCarouselSubfolderFilename(baseName));
          break;
        }
      }
      const genericFound = await resolveFirstExistingExtension(`${CAROUSEL_SUBFOLDER}/slide-${numStr}`);
      if (genericFound && !seenUrls.has(genericFound) && items.length < CAROUSEL_MAX_ITEMS) {
        seenUrls.add(genericFound);
        const baseName = genericFound.split("/").pop();
        items.push(parseCarouselSubfolderFilename(baseName));
      }
    }
  }

  if (items.length === 0) {
    const defaultNames = [
      "IMG.Oversize-01.jpg",
      "IMG.Boxyfit-01.jpg",
      "IMG.Slimfit-01.jpg",
      "IMG.Hoodie-01.jpg",
      "IMG.Pullover-01.jpg",
      "IMG.Monos-01.jpg"
    ];
    defaultNames.forEach((fname, idx) => {
      const cfg = GARMENT_TYPES[idx] || GARMENT_TYPES[0];
      items.push({
        id: `${cfg.idPrefix}-01`,
        name: `${cfg.label} 01`,
        tag: `${cfg.tagBase} // CARRUSEL`,
        desc: cfg.desc,
        image: getCarouselSubfolderUrl(fname),
        price: cfg.defaultPrice,
        currency: cfg.currency,
        priceLabel: `$${cfg.defaultPrice} ${cfg.currency}`,
        isCarousel: true,
        isColorVariant: false,
        colorName: "",
        shotNumber: "",
        variantLabel: "Carrusel"
      });
    });
  }

  CAROUSEL_FOLDER_ITEMS = items.slice(0, CAROUSEL_MAX_ITEMS);
  return CAROUSEL_FOLDER_ITEMS;
}

let currentSlide = 0;

function getCarouselItems() {
  return CAROUSEL_FOLDER_ITEMS.slice(0, CAROUSEL_MAX_ITEMS);
}

function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  const carouselItems = getCarouselItems();

  track.innerHTML = "";
  dotsContainer.innerHTML = "";

  carouselItems.forEach((item, idx) => {
    const displayPrice = formatPriceDisplay(item);
    const displayImage = item.image;

    const card = document.createElement("div");
    card.className = "carousel-card";
    card.dataset.index = idx;
    card.innerHTML = `
      <div class="carousel-card-top">
        <span>${item.id}</span>
        <span class="text-blue">${displayPrice}</span>
      </div>
      <div class="carousel-card-art">
        ${renderGarmentImage(displayImage, item.name)}
      </div>
      <div class="carousel-card-info">
        <h4>${item.name}</h4>
        <p>${item.tag}</p>
        <button class="card-mini-cta" onclick="event.stopPropagation(); openCarouselOrderModal('${item.id}')">
          ENCARGAR PIEZA ↗
        </button>
      </div>
    `;
    card.addEventListener("click", () => {
      currentSlide = idx;
      updateCarousel();
    });
    track.appendChild(card);

    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.ariaLabel = `Slide ${idx + 1}`;
    dot.addEventListener("click", () => {
      currentSlide = idx;
      updateCarousel();
    });
    dotsContainer.appendChild(dot);
  });

  if (currentSlide >= carouselItems.length) {
    currentSlide = 0;
  }
  updateCarousel();
}

function bindCarouselNavOnce() {
  document.getElementById("prevSlide").addEventListener("click", () => {
    const total = getCarouselItems().length;
    if (!total) return;
    currentSlide = (currentSlide - 1 + total) % total;
    updateCarousel();
  });

  document.getElementById("nextSlide").addEventListener("click", () => {
    const total = getCarouselItems().length;
    if (!total) return;
    currentSlide = (currentSlide + 1) % total;
    updateCarousel();
  });
}

function updateCarousel() {
  const cards = document.querySelectorAll(".carousel-card");
  const dots = document.querySelectorAll(".carousel-dot");
  const total = cards.length;

  cards.forEach((card, idx) => {
    let offset = idx - currentSlide;
    if (offset > Math.floor(total / 2)) offset -= total;
    if (offset < -Math.floor(total / 2)) offset += total;

    const absOffset = Math.abs(offset);
    card.classList.toggle("active", offset === 0);

    if (absOffset > 2) {
      card.style.opacity = "0";
      card.style.pointerEvents = "none";
      card.style.transform = `translateX(${offset * 240}px) translateZ(-350px) scale(0.6)`;
    } else {
      card.style.opacity = offset === 0 ? "1" : absOffset === 1 ? "0.78" : "0.42";
      card.style.pointerEvents = "auto";
      const translateX = offset * 245;
      const translateZ = -absOffset * 130;
      const rotateY = offset * -18;
      const scale = 1 - absOffset * 0.1;
      card.style.zIndex = 20 - absOffset;
      card.style.transform = `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
    }
  });

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
}

let currentFilter = "all";

function selectProductVariant(productId, variantIndex) {
  activeVariantByProductId[productId] = variantIndex;
  renderCatalog(currentFilter);
}

function renderCatalog(filter = "all") {
  currentFilter = filter;
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  const filteredProducts = filter === "all"
    ? CATALOG_PRODUCTS
    : CATALOG_PRODUCTS.filter((p) => p.category === filter);

  filteredProducts.forEach((item) => {
    const variants = item.variants || [];
    const activeIdx = Math.min(activeVariantByProductId[item.id] || 0, Math.max(0, variants.length - 1));
    const activeVar = variants[activeIdx] || item;

    const activeImage = activeVar.image || item.image;
    const activePriceDisplay = formatPriceDisplay(activeVar);

    const variantPillsHtml = variants.length > 1
      ? `
        <div class="card-color-swatches-row" aria-label="Seleccionar color de ${item.name}">
          ${variants.map((v, idx) => {
            const swatchHex = getColorHexByName(v.colorName);
            const isLight = ["blanco", "beige", "amarillo", "rosado"].includes((v.colorName || "").toLowerCase());
            return `
              <button
                type="button"
                class="card-color-circle ${idx === activeIdx ? "active" : ""} ${isLight ? "is-light" : ""}"
                style="--swatch-bg: ${swatchHex};"
                onclick="selectProductVariant('${item.id}', ${idx})"
                title="${v.variantLabel} — ${formatPriceDisplay(v)}"
                aria-label="${v.variantLabel}"
              ></button>
            `;
          }).join("")}
        </div>
      `
      : "";

    const variantCornerBadge = activeVar.isColorVariant
      ? `<span class="product-variant-badge">${activeVar.variantLabel}</span>`
      : "";

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-visual is-clickable" onclick="openOrderModal('${item.id}')" title="Haz clic para encargar ${item.name}">
          <span class="product-tag-corner">${item.tag}${variants.length > 1 ? ` (${variants.length} fotos)` : ""}</span>
          ${variantCornerBadge}
          ${renderGarmentImage(activeImage, `${item.name} ${activeVar.variantLabel || ""}`.trim())}
        </div>
        <div class="product-meta">
          <h3>${item.name}</h3>
          <span class="product-price">${activePriceDisplay}</span>
        </div>
        ${variantPillsHtml}
        <p class="product-desc">${item.desc}</p>
      </div>
      <div class="product-actions">
        <button type="button" class="btn-card-order" onclick="event.stopPropagation(); openOrderModal('${item.id}')">ENCARGAR</button>
        <button class="btn-card-custom" onclick="loadIntoCustomizer('${item.category}', '${item.name}')">PERSONALIZAR</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function initCatalogFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog(btn.dataset.filter);
    });
  });
}

const SIZE_GUIDE_DATA = {
  "oversize": {
    "title": "Oversize",
    "metrics": ["Ancho", "Largo", "Manga"],
    "sizes": {
      "XS": { "Ancho": "51 CM", "Largo": "62 CM", "Manga": "27 CM" },
      "S": { "Ancho": "53 CM", "Largo": "65 CM", "Manga": "28 CM" },
      "M": { "Ancho": "55 CM", "Largo": "68 CM", "Manga": "28 CM" },
      "L": { "Ancho": "59 CM", "Largo": "71 CM", "Manga": "32 CM" },
      "XL": { "Ancho": "63 CM", "Largo": "74 CM", "Manga": "34 CM" },
      "XXL": { "Ancho": "67 CM", "Largo": "77 CM", "Manga": "36 CM" }
    }
  },
  "boxy": {
    "title": "Boxy Fit",
    "metrics": ["Ancho", "Largo", "Manga"],
    "sizes": {
      "XS": { "Ancho": "61 CM", "Largo": "61 CM", "Manga": "23 CM" },
      "S": { "Ancho": "63 CM", "Largo": "63 CM", "Manga": "24 CM" },
      "M": { "Ancho": "65 CM", "Largo": "65 CM", "Manga": "25 CM" },
      "L": { "Ancho": "67 CM", "Largo": "67 CM", "Manga": "26 CM" },
      "XL": { "Ancho": "69 CM", "Largo": "69 CM", "Manga": "27 CM" },
      "XXL": { "Ancho": "71 CM", "Largo": "71 CM", "Manga": "28 CM" }
    }
  },
  "slim": {
    "title": "Slim Fit",
    "metrics": ["Ancho", "Largo", "Manga"],
    "sizes": {
      "XS": { "Ancho": "40 CM", "Largo": "63 CM", "Manga": "18.5 CM" },
      "S": { "Ancho": "42 CM", "Largo": "65 CM", "Manga": "19.2 CM" },
      "M": { "Ancho": "44 CM", "Largo": "67 CM", "Manga": "20 CM" },
      "L": { "Ancho": "46 CM", "Largo": "69 CM", "Manga": "20.8 CM" },
      "XL": { "Ancho": "48 CM", "Largo": "71 CM", "Manga": "21.6 CM" },
      "XXL": { "Ancho": "50 CM", "Largo": "73 CM", "Manga": "22.4 CM" }
    }
  },
  "hoodies": {
    "title": "Hoodie",
    "metrics": ["Ancho", "Largo", "Manga"],
    "sizes": {
      "XS": { "Ancho": "60 CM", "Largo": "60 CM", "Manga": "49 CM" },
      "S": { "Ancho": "62 CM", "Largo": "62 CM", "Manga": "50.5 CM" },
      "M": { "Ancho": "64 CM", "Largo": "64 CM", "Manga": "52 CM" },
      "L": { "Ancho": "66 CM", "Largo": "66 CM", "Manga": "53.5 CM" },
      "XL": { "Ancho": "68 CM", "Largo": "68 CM", "Manga": "55 CM" },
      "XXL": { "Ancho": "70 CM", "Largo": "70 CM", "Manga": "56.5 CM" }
    }
  },
  "pullover": {
    "title": "Pullover",
    "metrics": ["Ancho", "Largo", "Manga"],
    "sizes": {
      "XS": { "Ancho": "56 CM", "Largo": "59 CM", "Manga": "54 CM" },
      "S": { "Ancho": "60 CM", "Largo": "62 CM", "Manga": "52 CM" },
      "M": { "Ancho": "64 CM", "Largo": "65 CM", "Manga": "56 CM" },
      "L": { "Ancho": "68 CM", "Largo": "65 CM", "Manga": "58 CM" },
      "XL": { "Ancho": "72 CM", "Largo": "68 CM", "Manga": "60 CM" },
      "XXL": { "Ancho": "76 CM", "Largo": "71 CM", "Manga": "62 CM" }
    }
  },
  "monos": {
    "title": "Mono Baggy",
    "metrics": ["Cintura", "Largo", "Bota"],
    "sizes": {
      "XS": { "Cintura": "28 CM", "Largo": "90 CM", "Bota": "28 CM" },
      "S": { "Cintura": "30 CM", "Largo": "95 CM", "Bota": "30 CM" },
      "M": { "Cintura": "32 CM", "Largo": "1 MT", "Bota": "32 CM" },
      "L": { "Cintura": "34 CM", "Largo": "1.05 MT", "Bota": "34 CM" },
      "XL": { "Cintura": "36 CM", "Largo": "1.10 MT", "Bota": "36 CM" },
      "XXL": { "Cintura": "38 CM", "Largo": "1.15 MT", "Bota": "38 CM" }
    }
  }
};

function getSizeMeasurements(category, size) {
  const catGuide = SIZE_GUIDE_DATA[category] || SIZE_GUIDE_DATA.oversize;
  return catGuide.sizes[size] || catGuide.sizes.M;
}

function formatMeasurementsSummary(category, size) {
  const catGuide = SIZE_GUIDE_DATA[category] || SIZE_GUIDE_DATA.oversize;
  const measures = getSizeMeasurements(category, size);
  return catGuide.metrics.map((m) => `${m}: ${measures[m]}`).join(" • ");
}

function renderAllSizesTableHtml(category, activeSize) {
  const catGuide = SIZE_GUIDE_DATA[category] || SIZE_GUIDE_DATA.oversize;
  const order = ["XS", "S", "M", "L", "XL", "XXL"];
  const headers = ["Talla", ...catGuide.metrics];
  const rowsHtml = order.map((sz) => {
    const vals = catGuide.sizes[sz];
    const rowClass = sz === activeSize ? ' class="is-active-size"' : "";
    const cells = [sz, ...catGuide.metrics.map((m) => vals[m])].map((v) => `<td>${v}</td>`).join("");
    return `<tr${rowClass}>${cells}</tr>`;
  }).join("");

  return `
    <table class="size-guide-table">
      <thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;
}

function updateModalSizeGuide() {
  const category = selectedModalProduct ? selectedModalProduct.category : "oversize";
  const catGuide = SIZE_GUIDE_DATA[category] || SIZE_GUIDE_DATA.oversize;
  const measures = getSizeMeasurements(category, selectedModalSize);

  const titleEl = document.getElementById("modalSizeGuideTitle");
  const activeEl = document.getElementById("modalSizeGuideActive");
  const gridEl = document.getElementById("modalSizeGuideGrid");
  const tableWrapEl = document.getElementById("modalAllSizesTableWrap");

  if (titleEl) titleEl.textContent = `GUÍA DE TALLAS // ${catGuide.title.toUpperCase()}`;
  if (activeEl) activeEl.textContent = `TALLA ${selectedModalSize}`;
  if (gridEl) {
    gridEl.innerHTML = catGuide.metrics.map((metric) => `
      <div class="size-metric-card">
        <span class="size-metric-label">${metric}</span>
        <span class="size-metric-val">${measures[metric]}</span>
      </div>
    `).join("");
  }
  if (tableWrapEl) {
    tableWrapEl.innerHTML = renderAllSizesTableHtml(category, selectedModalSize);
  }
}

function updateCustomizerSizeGuide() {
  const inlineEl = document.getElementById("customSizeGuideInline");
  if (!inlineEl) return;
  const catGuide = SIZE_GUIDE_DATA[customState.shape] || SIZE_GUIDE_DATA.oversize;
  inlineEl.textContent = `Guía ${catGuide.title} (${customState.size}): ${formatMeasurementsSummary(customState.shape, customState.size)}`;
}

const FABRIC_COLOR_PALETTE = {
  "Negro": { fill: "#12141c", stroke: "rgba(244, 246, 251, 0.36)", detail: "rgba(255, 255, 255, 0.14)", textDefault: "#FFFFFF" },
  "Blanco": { fill: "#F4F6FB", stroke: "#181a22", detail: "rgba(12, 14, 20, 0.25)", textDefault: "#0032E7" },
  "Beige": { fill: "#D6C3A5", stroke: "#2b2419", detail: "rgba(25, 20, 14, 0.25)", textDefault: "#0c0c0f" },
  "Azul": { fill: "#0032E7", stroke: "#9ab3ff", detail: "rgba(255, 255, 255, 0.26)", textDefault: "#FFFFFF" },
  "Rojo": { fill: "#D92638", stroke: "#ffb3ba", detail: "rgba(255, 255, 255, 0.24)", textDefault: "#FFFFFF" },
  "Rosado": { fill: "#F28BAE", stroke: "#ffe1ec", detail: "rgba(20, 14, 18, 0.25)", textDefault: "#0c0c0f" }
};

const customState = {
  garment: "Franela Oversize",
  shape: "oversize",
  fabricColorName: "Negro",
  printZone: "Frontal",
  printSubText: "VISTA FRONTAL // EST. 2026",
  printColor: "#FFFFFF",
  printText: "TIZAER",
  placement: "Pecho Central",
  size: "M",
  uploadedImages: [],
  activeUploadedImageId: "",
  uploadedImageDataUrl: "",
  uploadedImageName: "",
  designScale: 100,
  designPosX: 0,
  designPosY: 0
};

function syncActiveUploadedImageState() {
  const list = Array.isArray(customState.uploadedImages) ? customState.uploadedImages : [];
  if (list.length === 0) {
    customState.activeUploadedImageId = "";
    customState.uploadedImageDataUrl = "";
    customState.uploadedImageName = "";
    return;
  }
  let active = list.find((item) => item.id === customState.activeUploadedImageId);
  if (!active) {
    active = list[list.length - 1];
    customState.activeUploadedImageId = active.id;
  }
  customState.uploadedImageDataUrl = active.dataUrl;
  customState.uploadedImageName = active.name;
}

function renderLoadedImagesVerificationScreen() {
  const screenEl = document.getElementById("loadedImagesScreen");
  const gridEl = document.getElementById("loadedImagesScreenGrid");
  const badgeEl = document.getElementById("loadedImagesCountBadge");
  const fileNameLabel = document.getElementById("customDesignFileName");
  const clearFileBtn = document.getElementById("clearCustomDesignBtn");

  syncActiveUploadedImageState();
  const list = Array.isArray(customState.uploadedImages) ? customState.uploadedImages : [];

  if (badgeEl) badgeEl.textContent = String(list.length);

  if (fileNameLabel) {
    if (list.length === 0) {
      fileNameLabel.textContent = "Sin imagen cargada";
    } else if (list.length === 1) {
      fileNameLabel.textContent = list[0].name;
    } else {
      fileNameLabel.textContent = `${list.length} imágenes cargadas (${customState.uploadedImageName})`;
    }
  }

  if (clearFileBtn) {
    clearFileBtn.hidden = list.length === 0;
  }

  if (!screenEl || !gridEl) return;

  if (list.length === 0) {
    screenEl.hidden = true;
    gridEl.innerHTML = "";
    return;
  }

  screenEl.hidden = false;
  gridEl.innerHTML = list.map((imgItem, idx) => {
    const isActive = imgItem.id === customState.activeUploadedImageId;
    const dimsText = imgItem.width && imgItem.height ? `${imgItem.width}×${imgItem.height}px` : "LISTA";
    return `
      <div class="loaded-image-verify-card ${isActive ? "is-active" : ""}" data-img-id="${imgItem.id}">
        <button type="button" class="loaded-image-select-btn" data-select-id="${imgItem.id}" title="Ver esta imagen en la prenda">
          <div class="loaded-image-thumb-wrap">
            <img src="${imgItem.dataUrl}" alt="${imgItem.name}" />
          </div>
          <div class="loaded-image-meta">
            <span class="loaded-image-idx">#${String(idx + 1).padStart(2, "0")} ${isActive ? "• ACTIVA" : ""}</span>
            <strong title="${imgItem.name}">${imgItem.name}</strong>
            <small>${dimsText}</small>
          </div>
        </button>
        <button type="button" class="loaded-image-remove-btn" data-remove-id="${imgItem.id}" aria-label="Quitar ${imgItem.name}">✕</button>
      </div>
    `;
  }).join("");

  gridEl.querySelectorAll("[data-select-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      customState.activeUploadedImageId = btn.dataset.selectId || "";
      renderLoadedImagesVerificationScreen();
      updateCustomizerPreview();
    });
  });

  gridEl.querySelectorAll("[data-remove-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetId = btn.dataset.removeId;
      customState.uploadedImages = customState.uploadedImages.filter((item) => item.id !== targetId);
      const fileInput = document.getElementById("customDesignFile");
      if (customState.uploadedImages.length === 0 && fileInput) {
        fileInput.value = "";
      }
      renderLoadedImagesVerificationScreen();
      updateCustomizerPreview();
    });
  });
}

function parseCmValue(valStr, fallbackCm) {
  if (!valStr) return fallbackCm;
  const cleaned = String(valStr).replace(",", ".").trim();
  const num = parseFloat(cleaned);
  if (Number.isNaN(num)) return fallbackCm;
  if (cleaned.toLowerCase().includes("mt") && num < 5) {
    return num * 100;
  }
  return num;
}

function buildGarmentSvgMarkup(shape, size, colorName, zone) {
  const palette = FABRIC_COLOR_PALETTE[colorName] || FABRIC_COLOR_PALETTE["Negro"];
  const catGuide = SIZE_GUIDE_DATA[shape] || SIZE_GUIDE_DATA.oversize;
  const measures = getSizeMeasurements(shape, size);

  const fill = palette.fill;
  const stroke = palette.stroke;
  const detail = palette.detail;

  if (shape === "monos") {
    const waistCm = parseCmValue(measures["Cintura"], 32);
    const lengthCm = parseCmValue(measures["Largo"], 100);
    const legCm = parseCmValue(measures["Bota"], 32);

    const waistW = Math.min(180, Math.max(115, waistCm * 3.4));
    const legW = Math.min(126, Math.max(76, legCm * 2.55));
    const pantsH = Math.min(250, Math.max(175, lengthCm * 2.15));

    const centerX = 180;
    const topY = 58;
    const waistbandH = 26;
    const crotchY = topY + waistbandH + Math.min(72, pantsH * 0.28);
    const bottomY = topY + pantsH;

    const leftOuterX = centerX - waistW / 2;
    const rightOuterX = centerX + waistW / 2;
    const leftInnerOuterX = centerX - waistW / 2 + legW;
    const rightInnerOuterX = centerX + waistW / 2 - legW;
    const leftHemInnerX = centerX - 10;
    const rightHemInnerX = centerX + 10;

    const isBack = zone === "Trasero";
    const isSide = zone === "Manga izquierda" || zone === "Manga derecha";

    const pathD = [
      `M ${leftOuterX.toFixed(1)} ${topY}`,
      `L ${rightOuterX.toFixed(1)} ${topY}`,
      `L ${rightInnerOuterX.toFixed(1)} ${bottomY}`,
      `L ${rightHemInnerX.toFixed(1)} ${bottomY}`,
      `L ${(centerX + 4).toFixed(1)} ${crotchY.toFixed(1)}`,
      `L ${(centerX - 4).toFixed(1)} ${crotchY.toFixed(1)}`,
      `L ${leftHemInnerX.toFixed(1)} ${bottomY}`,
      `L ${leftInnerOuterX.toFixed(1)} ${bottomY}`,
      `Z`
    ].join(" ");

    return `
      <path d="${pathD}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
      <rect x="${leftOuterX.toFixed(1)}" y="${topY}" width="${waistW.toFixed(1)}" height="${waistbandH}" fill="${detail}" stroke="${stroke}" stroke-width="1.4" />
      ${!isBack ? `
        <line x1="${centerX}" y1="${topY + waistbandH}" x2="${centerX}" y2="${crotchY.toFixed(1)}" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="4 3" />
        <path d="M ${(leftOuterX + 6).toFixed(1)} ${topY + waistbandH + 10} L ${(leftOuterX + 34).toFixed(1)} ${topY + waistbandH + 46}" stroke="${stroke}" stroke-width="1.4" fill="none" />
        <path d="M ${(rightOuterX - 6).toFixed(1)} ${topY + waistbandH + 10} L ${(rightOuterX - 34).toFixed(1)} ${topY + waistbandH + 46}" stroke="${stroke}" stroke-width="1.4" fill="none" />
      ` : `
        <rect x="${(leftOuterX + 12).toFixed(1)}" y="${topY + waistbandH + 12}" width="32" height="36" fill="${detail}" stroke="${stroke}" stroke-width="1.2" />
        <rect x="${(rightOuterX - 44).toFixed(1)}" y="${topY + waistbandH + 12}" width="32" height="36" fill="${detail}" stroke="${stroke}" stroke-width="1.2" />
      `}
      ${isSide ? `
        <rect x="${(leftOuterX + 4).toFixed(1)}" y="${(topY + pantsH * 0.45).toFixed(1)}" width="18" height="44" fill="${detail}" stroke="${stroke}" stroke-width="1.2" />
      ` : ""}
      <text x="${centerX}" y="${topY - 14}" text-anchor="middle" fill="#7ea0ff" font-family="Space Mono, monospace" font-size="10">CINTURA: ${measures["Cintura"]}</text>
      <text x="${centerX}" y="${bottomY + 18}" text-anchor="middle" fill="#7ea0ff" font-family="Space Mono, monospace" font-size="10">LARGO: ${measures["Largo"]} • BOTA: ${measures["Bota"]}</text>
    `;
  }

  const widthCm = parseCmValue(measures["Ancho"], 55);
  const lengthCm = parseCmValue(measures["Largo"], 68);
  const sleeveCm = parseCmValue(measures["Manga"], 28);

  const isLongSleeve = shape === "hoodies" || shape === "pullover";
  const bodyW = Math.min(220, Math.max(116, widthCm * 2.85));
  const bodyH = Math.min(215, Math.max(142, lengthCm * 2.55));
  const sleeveSpan = isLongSleeve
    ? Math.min(72, Math.max(42, sleeveCm * 1.05))
    : Math.min(58, Math.max(24, sleeveCm * 1.45));

  const centerX = 180;
  const topY = 66;
  const bottomY = topY + bodyH;
  const leftEdge = centerX - bodyW / 2;
  const rightEdge = centerX + bodyW / 2;

  const isBack = zone === "Trasero";
  const highlightLeftSleeve = zone === "Manga izquierda";
  const highlightRightSleeve = zone === "Manga derecha";

  const shoulderDrop = shape === "oversize" || shape === "boxy" || shape === "hoodies" ? 10 : 5;
  const sleeveTipY = isLongSleeve ? bottomY - 12 : topY + Math.min(82, sleeveSpan * 1.35);
  const sleeveDropY = isLongSleeve ? topY + 56 : topY + Math.min(96, sleeveSpan * 1.65);

  const leftSleeveTipX = leftEdge - sleeveSpan;
  const rightSleeveTipX = rightEdge + sleeveSpan;

  const neckHalfW = shape === "slim" ? 24 : 30;
  const neckDepth = isBack ? 10 : (shape === "hoodies" ? 16 : 22);

  const shirtPath = [
    `M ${(centerX - neckHalfW).toFixed(1)} ${topY}`,
    `Q ${centerX} ${(topY + neckDepth).toFixed(1)} ${(centerX + neckHalfW).toFixed(1)} ${topY}`,
    `L ${rightEdge.toFixed(1)} ${(topY + shoulderDrop).toFixed(1)}`,
    `L ${rightSleeveTipX.toFixed(1)} ${sleeveTipY.toFixed(1)}`,
    `L ${(rightEdge + 4).toFixed(1)} ${sleeveDropY.toFixed(1)}`,
    `L ${rightEdge.toFixed(1)} ${(topY + sleeveDropY - topY + 12).toFixed(1)}`,
    `L ${rightEdge.toFixed(1)} ${bottomY.toFixed(1)}`,
    `L ${leftEdge.toFixed(1)} ${bottomY.toFixed(1)}`,
    `L ${leftEdge.toFixed(1)} ${(topY + sleeveDropY - topY + 12).toFixed(1)}`,
    `L ${(leftEdge - 4).toFixed(1)} ${sleeveDropY.toFixed(1)}`,
    `L ${leftSleeveTipX.toFixed(1)} ${sleeveTipY.toFixed(1)}`,
    `L ${leftEdge.toFixed(1)} ${(topY + shoulderDrop).toFixed(1)}`,
    `Z`
  ].join(" ");

  const hoodMarkup = shape === "hoodies"
    ? `<path d="M ${(centerX - neckHalfW - 8).toFixed(1)} ${topY} Q ${centerX} ${(topY - 34).toFixed(1)} ${(centerX + neckHalfW + 8).toFixed(1)} ${topY} Q ${centerX} ${(topY + 12).toFixed(1)} ${(centerX - neckHalfW - 8).toFixed(1)} ${topY}" fill="${detail}" stroke="${stroke}" stroke-width="1.8" />`
    : `<path d="M ${(centerX - neckHalfW).toFixed(1)} ${topY} Q ${centerX} ${(topY + neckDepth).toFixed(1)} ${(centerX + neckHalfW).toFixed(1)} ${topY}" fill="none" stroke="${stroke}" stroke-width="2.4" />`;

  const pocketMarkup = (shape === "hoodies" && !isBack)
    ? `<path d="M ${(centerX - bodyW * 0.27).toFixed(1)} ${(bottomY - 46).toFixed(1)} L ${(centerX + bodyW * 0.27).toFixed(1)} ${(bottomY - 46).toFixed(1)} L ${(centerX + bodyW * 0.32).toFixed(1)} ${(bottomY - 8).toFixed(1)} L ${(centerX - bodyW * 0.32).toFixed(1)} ${(bottomY - 8).toFixed(1)} Z" fill="${detail}" stroke="${stroke}" stroke-width="1.3" />`
    : "";

  const sleeveHighlightMarkup = `
    ${highlightLeftSleeve ? `<line x1="${leftEdge.toFixed(1)}" y1="${(topY + shoulderDrop + 4).toFixed(1)}" x2="${leftSleeveTipX.toFixed(1)}" y2="${sleeveTipY.toFixed(1)}" stroke="#0032E7" stroke-width="3" />` : ""}
    ${highlightRightSleeve ? `<line x1="${rightEdge.toFixed(1)}" y1="${(topY + shoulderDrop + 4).toFixed(1)}" x2="${rightSleeveTipX.toFixed(1)}" y2="${sleeveTipY.toFixed(1)}" stroke="#0032E7" stroke-width="3" />` : ""}
  `;

  return `
    <path d="${shirtPath}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round" />
    ${hoodMarkup}
    ${pocketMarkup}
    ${sleeveHighlightMarkup}
    <line x1="${leftEdge.toFixed(1)}" y1="${topY - 10}" x2="${rightEdge.toFixed(1)}" y2="${topY - 10}" stroke="#7ea0ff" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${centerX}" y="${topY - 16}" text-anchor="middle" fill="#7ea0ff" font-family="Space Mono, monospace" font-size="10">${catGuide.title.toUpperCase()} • ANCHO: ${measures["Ancho"]}</text>
    <text x="${centerX}" y="${bottomY + 18}" text-anchor="middle" fill="#7ea0ff" font-family="Space Mono, monospace" font-size="10">LARGO: ${measures["Largo"]} • MANGA: ${measures["Manga"]}</text>
  `;
}

function getZoneBaseOffset(zone, shape) {
  if (zone === "Manga izquierda") {
    return shape === "monos" ? { x: -46, y: 12 } : { x: -102, y: 8 };
  }
  if (zone === "Manga derecha") {
    return shape === "monos" ? { x: 46, y: 12 } : { x: 102, y: 8 };
  }
  if (zone === "Trasero") {
    return { x: 0, y: -12 };
  }
  return { x: 0, y: -6 };
}

function syncCustomizerTopHud() {
  const siluetaEl = document.getElementById("cyberLabHudSilueta");
  const colorEl = document.getElementById("cyberLabHudColor");
  const tallaEl = document.getElementById("cyberLabHudTalla");
  if (siluetaEl) siluetaEl.textContent = String(customState.shape || "oversize").toUpperCase();
  if (colorEl) colorEl.textContent = String(customState.fabricColorName || "Negro").toUpperCase();
  if (tallaEl) tallaEl.textContent = String(customState.size || "M").toUpperCase();
}

function updateCustomizerPreview() {
  const svgEl = document.getElementById("garmentDiagramSvg");
  if (svgEl) {
    svgEl.innerHTML = buildGarmentSvgMarkup(
      customState.shape,
      customState.size,
      customState.fabricColorName,
      customState.printZone
    );
  }

  const captionEl = document.getElementById("blueprintScaleCaption");
  const catGuide = SIZE_GUIDE_DATA[customState.shape] || SIZE_GUIDE_DATA.oversize;
  if (captionEl) {
    captionEl.textContent = `MEDIDAS ${catGuide.title.toUpperCase()} (${customState.size}): ${formatMeasurementsSummary(customState.shape, customState.size)}`;
  }

  const uploadedImgEl = document.getElementById("customUploadedImg");
  const graphicEl = document.getElementById("previewGraphicText");
  const subEl = document.getElementById("previewSubText");
  const designEl = document.getElementById("designElement");

  const palette = FABRIC_COLOR_PALETTE[customState.fabricColorName] || FABRIC_COLOR_PALETTE["Negro"];
  const activeTextColor = customState.printColor || palette.textDefault;

  if (uploadedImgEl) {
    if (customState.uploadedImageDataUrl) {
      uploadedImgEl.src = customState.uploadedImageDataUrl;
      uploadedImgEl.hidden = false;
    } else {
      uploadedImgEl.removeAttribute("src");
      uploadedImgEl.hidden = true;
    }
  }

  if (graphicEl) {
    const trimmed = customState.printText.trim();
    graphicEl.textContent = trimmed || (customState.uploadedImageDataUrl ? "" : "TIZAER");
    graphicEl.style.display = graphicEl.textContent ? "block" : "none";
    graphicEl.style.color = activeTextColor;
  }

  if (subEl) {
    subEl.textContent = customState.printSubText;
    subEl.style.color = activeTextColor;
    subEl.style.opacity = "0.85";
  }

  if (designEl) {
    const baseOff = getZoneBaseOffset(customState.printZone, customState.shape);
    const fineX = (customState.designPosX / 35) * 45;
    const fineY = (customState.designPosY / 35) * 55;
    const scaleFactor = customState.designScale / 100;
    designEl.style.transform = `translate(calc(-50% + ${(baseOff.x + fineX).toFixed(1)}px), calc(-50% + ${(baseOff.y + fineY).toFixed(1)}px)) scale(${scaleFactor.toFixed(2)})`;
  }

  document.getElementById("hudCode").textContent = `SPEC // ${customState.shape.toUpperCase()}`;
  document.getElementById("customPrice").textContent = "POR WHATSAPP";
  syncCustomizerTopHud();
  document.getElementById("summarySpecText").textContent =
    `${customState.garment} • ${customState.fabricColorName} • ${customState.printZone} (${customState.placement}) • Talla ${customState.size}`;
}

function buildCustomOrderPayload() {
  const notes = document.getElementById("customNotes").value.trim();

  const orderRef = generateUniqueWhatsAppOrderRef("TZA-LAB");
  let msg = `🧪 *COTIZACIÓN CUSTOM LAB — TIZAER STUDIO* ⚡\n✨ *Quiero cotizar una prenda PERSONALIZADA:*\n\n`;
  msg += `🔖 *Referencia:* ${orderRef}\n`;
  msg += `👕 *Prenda / Corte:* ${customState.garment}\n`;
  msg += `🎨 *Color de tela:* ${customState.fabricColorName}\n`;
  msg += `🖨️ *Zona de estampado:* ${customState.printZone}\n`;
  msg += `🔤 *Texto:* "${customState.printText || "Sin texto"}"\n`;
  msg += `🖼️ *Imagen cargada:* ${customState.uploadedImageName || "No (se enviará o indicará por chat)"}\n`;
  msg += `🎚️ *Ajuste diseño:* Tamaño ${customState.designScale}% • X ${customState.designPosX}% • Y ${customState.designPosY}%\n`;
  msg += `📍 *Ubicación:* ${customState.placement}\n`;
  msg += `📐 *Talla:* ${customState.size}\n`;
  msg += `💬 *Precio:* A indicar por WhatsApp\n`;
  if (notes) msg += `📝 *Nota:* ${notes}\n`;

  const customDesignFile = customState.uploadedImageDataUrl
    ? dataUrlToShareFile(customState.uploadedImageDataUrl, customState.uploadedImageName || `diseno-${customState.shape}.png`)
    : null;

  return {
    message: msg,
    imagePath: "",
    fileBaseName: `personalizado-${customState.shape}-${customState.size}`,
    prebuiltFile: customDesignFile
  };
}

function initCustomizer() {
  document.querySelectorAll("#customGarmentType .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#customGarmentType .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      customState.garment = btn.dataset.val;
      customState.shape = btn.dataset.shape;
      updateCustomizerPreview();
      updateCustomizerSizeGuide();
    });
  });

  document.querySelectorAll("#customFabricColor .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      document.querySelectorAll("#customFabricColor .swatch").forEach((s) => s.classList.remove("active"));
      swatch.classList.add("active");
      customState.fabricColorName = swatch.dataset.name;
      const pal = FABRIC_COLOR_PALETTE[customState.fabricColorName];
      if (pal) {
        customState.printColor = pal.textDefault;
      }
      document.getElementById("selectedColorName").textContent = `Seleccionado: ${customState.fabricColorName}`;
      updateCustomizerPreview();
    });
  });

  document.querySelectorAll("#customPrintZone .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#customPrintZone .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      customState.printZone = btn.dataset.zone;
      customState.printSubText = btn.dataset.sub || "EST. 2026 // RAW";
      updateCustomizerPreview();
    });
  });

  const fileInput = document.getElementById("customDesignFile");
  const clearFileBtn = document.getElementById("clearCustomDesignBtn");
  const clearAllBtn = document.getElementById("clearAllLoadedImagesBtn");

  function resetAllUploadedImages() {
    customState.uploadedImages = [];
    customState.activeUploadedImageId = "";
    customState.uploadedImageDataUrl = "";
    customState.uploadedImageName = "";
    if (fileInput) fileInput.value = "";
    renderLoadedImagesVerificationScreen();
    updateCustomizerPreview();
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const files = Array.from((e.target && e.target.files) || []);
      if (files.length === 0) return;

      Promise.all(
        files.map((file, i) => new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => {
            const dataUrl = ev.target && typeof ev.target.result === "string" ? ev.target.result : "";
            if (!dataUrl) {
              resolve(null);
              return;
            }
            const probe = new Image();
            probe.onload = () => resolve({
              id: `img-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
              name: file.name,
              dataUrl,
              width: probe.naturalWidth || 0,
              height: probe.naturalHeight || 0
            });
            probe.onerror = () => resolve({
              id: `img-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
              name: file.name,
              dataUrl,
              width: 0,
              height: 0
            });
            probe.src = dataUrl;
          };
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        }))
      ).then((loadedItems) => {
        const validItems = loadedItems.filter(Boolean);
        if (validItems.length === 0) return;
        customState.uploadedImages = [...customState.uploadedImages, ...validItems];
        customState.activeUploadedImageId = validItems[validItems.length - 1].id;
        renderLoadedImagesVerificationScreen();
        updateCustomizerPreview();
      });
    });
  }

  if (clearFileBtn) {
    clearFileBtn.addEventListener("click", resetAllUploadedImages);
  }

  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", resetAllUploadedImages);
  }

  const scaleRange = document.getElementById("designScaleRange");
  const posXRange = document.getElementById("designPosXRange");
  const posYRange = document.getElementById("designPosYRange");

  if (scaleRange) {
    scaleRange.addEventListener("input", (e) => {
      customState.designScale = Number(e.target.value);
      const valEl = document.getElementById("designScaleVal");
      if (valEl) valEl.textContent = `${customState.designScale}%`;
      updateCustomizerPreview();
    });
  }

  if (posXRange) {
    posXRange.addEventListener("input", (e) => {
      customState.designPosX = Number(e.target.value);
      const valEl = document.getElementById("designPosXVal");
      if (valEl) valEl.textContent = `${customState.designPosX}%`;
      updateCustomizerPreview();
    });
  }

  if (posYRange) {
    posYRange.addEventListener("input", (e) => {
      customState.designPosY = Number(e.target.value);
      const valEl = document.getElementById("designPosYVal");
      if (valEl) valEl.textContent = `${customState.designPosY}%`;
      updateCustomizerPreview();
    });
  }

  document.getElementById("customTextInput").addEventListener("input", (e) => {
    customState.printText = e.target.value;
    updateCustomizerPreview();
  });

  document.getElementById("customPlacement").addEventListener("change", (e) => {
    customState.placement = e.target.value;
    updateCustomizerPreview();
  });

  document.querySelectorAll("#customSizeSelector .size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#customSizeSelector .size-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      customState.size = btn.dataset.size;
      updateCustomizerPreview();
      updateCustomizerSizeGuide();
    });
  });
  updateCustomizerSizeGuide();

  document.getElementById("sendCustomWhatsApp").addEventListener("click", () => {
    const payload = buildCustomOrderPayload();
    redirectToWhatsApp(payload.message, payload.imagePath, payload.fileBaseName, payload.prebuiltFile);
  });

  updateCustomizerPreview();
}

function loadIntoCustomizer(category, name) {
  customState.shape = category;
  customState.garment = name;

  document.querySelectorAll("#customGarmentType .pill-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.shape === category);
  });

  updateCustomizerPreview();
  updateCustomizerSizeGuide();
  document.getElementById("customizer").scrollIntoView({ behavior: "smooth" });
}

let sizesModalActiveSize = "M";

function renderSizesModalContent(category, size) {
  const catGuide = SIZE_GUIDE_DATA[category] || SIZE_GUIDE_DATA.oversize;
  const measures = getSizeMeasurements(category, size);

  const titleEl = document.getElementById("sizesModalTitle");
  const gridEl = document.getElementById("sizesModalSelectedGrid");
  const tableEl = document.getElementById("sizesModalFullTable");

  if (titleEl) {
    titleEl.textContent = `TALLAS COMPLETAS // ${catGuide.title.toUpperCase()}`;
  }
  if (gridEl) {
    gridEl.innerHTML = catGuide.metrics.map((metric) => `
      <div class="size-metric-card">
        <span class="size-metric-label">${metric} (${size})</span>
        <span class="size-metric-val">${measures[metric]}</span>
      </div>
    `).join("");
  }
  if (tableEl) {
    tableEl.innerHTML = renderAllSizesTableHtml(category, size);
  }
}

function openSizesModal() {
  const modal = document.getElementById("sizesModal");
  if (!modal) return;
  const category = selectedModalProduct ? selectedModalProduct.category : "oversize";
  sizesModalActiveSize = selectedModalSize || "M";

  document.querySelectorAll("#sizesModalSelector .size-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === sizesModalActiveSize);
  });

  renderSizesModalContent(category, sizesModalActiveSize);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function initSizesModal() {
  const modal = document.getElementById("sizesModal");
  const closeBtn = document.getElementById("closeSizesModal");
  const applyBtn = document.getElementById("applySizesModalBtn");
  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  document.querySelectorAll("#sizesModalSelector .size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#sizesModalSelector .size-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      sizesModalActiveSize = btn.dataset.size;
      const category = selectedModalProduct ? selectedModalProduct.category : "oversize";
      renderSizesModalContent(category, sizesModalActiveSize);
    });
  });

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      selectedModalSize = sizesModalActiveSize;
      document.querySelectorAll("#modalSizeSelector .size-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.size === selectedModalSize);
      });
      updateModalSizeGuide();
      updateOrderHudTelemetry();
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
  }
}

let selectedModalProduct = null;
let selectedModalSize = "M";
let selectedModalColor = "Negro";
let selectedModalDotBg = "#0B0C10";
let selectedModalIsOtherTone = false;
let modalPreviewSlides = [];
let modalPreviewIndex = 0;
let selectedDeliveryMethod = "";
let selectedDeliveryType = "";
let selectedModalQuantity = 1;
let selectedModalCustomerName = "";

function getSlidesForModalColor(prod) {
  if (!prod) return [];
  const variants = prod.variants || [];
  if (variants.length === 0) return [prod];
  return variants;
}

function findSlideIndexForColor(slides, colorLabel) {
  if (!slides || slides.length === 0) return -1;
  const cleanColor = String(colorLabel || "").split("(")[0].trim().toLowerCase();
  if (!cleanColor) return -1;
  return slides.findIndex((v) => (v.colorName || "").trim().toLowerCase() === cleanColor);
}

function syncColorCardsToName(colorName, isOtherTone = false) {
  const cleanColor = String(colorName || "").split("(")[0].trim().toLowerCase();
  const cards = document.querySelectorAll("#modalColorSelector .color-option-card");
  const otherBtn = document.getElementById("modalOtherToneBtn");
  const otherNotice = document.getElementById("modalOtherToneNotice");
  const badgeText = document.getElementById("modalColorSelectedText");
  const badgeDot = document.getElementById("modalColorLiveDot");
  const badgePill = document.getElementById("modalColorLiveBadge");

  if (isOtherTone) {
    cards.forEach((c) => c.classList.remove("active"));
    if (otherBtn) otherBtn.classList.add("active");
    if (otherNotice) otherNotice.hidden = false;
    selectedModalColor = "Otro tono (a consultar por mensaje)";
    selectedModalDotBg = "conic-gradient(#0032E7, #D92638, #F28BAE, #D6C3A5, #FFFFFF, #0032E7)";
    if (badgeText) badgeText.textContent = selectedModalColor;
    if (badgeDot) {
      badgeDot.style.background = selectedModalDotBg;
      badgeDot.style.boxShadow = "0 0 10px #0032E7";
    }
    if (badgePill) badgePill.style.borderColor = "#0032E7";
    applyModalDynamicTheme(selectedModalColor, true);
    updateOrderHudTelemetry();
    return;
  }

  if (otherBtn) otherBtn.classList.remove("active");
  if (otherNotice) otherNotice.hidden = true;

  let matchedCard = null;
  cards.forEach((card) => {
    const isMatch = !card.disabled && card.dataset.color.trim().toLowerCase() === cleanColor;
    card.classList.toggle("active", isMatch);
    if (isMatch) matchedCard = card;
  });

  if (matchedCard) {
    selectedModalColor = matchedCard.dataset.color;
    selectedModalDotBg = matchedCard.dataset.hex;
    const accent = matchedCard.dataset.accent || "#0032E7";
    if (badgeText) badgeText.textContent = selectedModalColor;
    if (badgeDot) {
      badgeDot.style.background = selectedModalDotBg;
      badgeDot.style.boxShadow = `0 0 10px ${accent}`;
    }
    if (badgePill) badgePill.style.borderColor = accent;
    applyModalDynamicTheme(selectedModalColor, false);
  } else if (colorName) {
    const formatted = colorName.charAt(0).toUpperCase() + colorName.slice(1).toLowerCase();
    selectedModalColor = formatted;
    selectedModalDotBg = getColorHexByName(formatted);
    if (badgeText) badgeText.textContent = selectedModalColor;
    if (badgeDot) {
      badgeDot.style.background = selectedModalDotBg;
      badgeDot.style.boxShadow = "0 0 10px #0032E7";
    }
    if (badgePill) badgePill.style.borderColor = "#0032E7";
    applyModalDynamicTheme(selectedModalColor, false);
  }
  updateOrderHudTelemetry();
}

let isSyncingPreviewScroll = false;

function syncModalPreviewMeta() {
  const previewDot = document.getElementById("modalPreviewDot");
  const previewLabel = document.getElementById("modalPreviewLabel");
  const modalTitle = document.getElementById("modalProductName");
  const modalPrice = document.getElementById("modalProductPrice");
  const previewSpecTag = document.getElementById("modalPreviewSpecTag");
  const prevBtn = document.getElementById("modalPreviewPrevBtn");
  const nextBtn = document.getElementById("modalPreviewNextBtn");
  const counterEl = document.getElementById("modalPreviewCounter");
  const controlsWrap = document.getElementById("modalPreviewControls");
  const dotsWrap = document.getElementById("modalPreviewDots");

  if (!selectedModalProduct) return;

  const slides = modalPreviewSlides.length > 0 ? modalPreviewSlides : [selectedModalProduct];
  if (modalPreviewIndex >= slides.length) modalPreviewIndex = 0;
  if (modalPreviewIndex < 0) modalPreviewIndex = slides.length - 1;

  const activeVar = slides[modalPreviewIndex];
  const allVariants = selectedModalProduct.variants || [];
  const globalIdx = allVariants.indexOf(activeVar);
  if (globalIdx >= 0) {
    activeVariantByProductId[selectedModalProduct.id] = globalIdx;
  }

  if (activeVar && activeVar.colorName && !selectedModalIsOtherTone) {
    syncColorCardsToName(activeVar.colorName, false);
  }

  const cleanColorName = String(selectedModalColor || "Negro").split("(")[0].trim();
  const displayBadgeText = activeVar.isColorVariant && activeVar.shotNumber && slides.length > 1
    ? `${cleanColorName} #${activeVar.shotNumber}`
    : selectedModalColor;

  if (previewDot) previewDot.style.background = selectedModalDotBg;
  if (previewLabel) previewLabel.textContent = displayBadgeText;
  if (previewSpecTag) {
    previewSpecTag.textContent = `${selectedModalProduct.tag} • TALLA ${selectedModalSize}`;
  }

  if (modalTitle) {
    modalTitle.textContent = activeVar.isColorVariant
      ? `${selectedModalProduct.name} — ${activeVar.variantLabel}`
      : `${selectedModalProduct.name} — ${selectedModalColor}`;
  }

  if (modalPrice) {
    modalPrice.textContent = `${formatPriceDisplay(activeVar)} (Por encargo)`;
  }

  const hasMultipleSlides = slides.length > 1;
  if (prevBtn) {
    prevBtn.hidden = !hasMultipleSlides;
    prevBtn.disabled = !hasMultipleSlides;
  }
  if (nextBtn) {
    nextBtn.hidden = !hasMultipleSlides;
    nextBtn.disabled = !hasMultipleSlides;
  }
  if (counterEl) {
    counterEl.hidden = !hasMultipleSlides;
    counterEl.textContent = `${modalPreviewIndex + 1} / ${slides.length}`;
  }

  if (controlsWrap) {
    controlsWrap.hidden = !hasMultipleSlides;
  }

  if (dotsWrap && hasMultipleSlides) {
    dotsWrap.querySelectorAll(".modal-preview-thumb-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === modalPreviewIndex);
    });
  }

  renderLoadedPhotosGrid(slides, modalPreviewIndex);
  updateModalSubtotalDisplay();
  updateOrderHudTelemetry();
}

function scrollToModalSlide(index, smooth = true) {
  const track = document.getElementById("modalPreviewTrack");
  const slides = modalPreviewSlides.length > 0 ? modalPreviewSlides : [selectedModalProduct];
  if (!slides.length) return;

  modalPreviewIndex = (index + slides.length) % slides.length;
  syncModalPreviewMeta();
  triggerPreviewPulseAnimation();

  if (track && track.clientWidth > 0) {
    isSyncingPreviewScroll = true;
    track.scrollTo({
      left: modalPreviewIndex * track.clientWidth,
      behavior: smooth ? "smooth" : "auto"
    });
    window.clearTimeout(track._scrollSyncTimer);
    track._scrollSyncTimer = window.setTimeout(() => {
      isSyncingPreviewScroll = false;
    }, 320);
  }
}

function renderLoadedPhotosGrid(slides, activeIdx) {
  const panelEl = document.getElementById("modalLoadedPhotosPanel");
  const countEl = document.getElementById("modalLoadedPhotosCount");
  const gridEl = document.getElementById("modalLoadedPhotosGrid");
  if (!panelEl || !countEl || !gridEl) return;

  const list = Array.isArray(slides) && slides.length > 0
    ? slides
    : (selectedModalProduct ? [selectedModalProduct] : []);

  panelEl.hidden = false;
  countEl.textContent = `${list.length} ${list.length === 1 ? "FOTO CARGADA" : "FOTOS CARGADAS"}`;

  gridEl.innerHTML = list.map((item, idx) => {
    const src = item.image || (selectedModalProduct && selectedModalProduct.image) || "";
    const label = item.variantLabel || `Foto ${idx + 1}`;
    const isSel = idx === activeIdx;
    return `
      <button
        type="button"
        class="loaded-photo-tile ${isSel ? "active" : ""}"
        data-photo-idx="${idx}"
        title="${label}"
      >
        <img src="${src}" alt="${label}" onerror="this.style.display='none';" />
        <span>${label}</span>
      </button>
    `;
  }).join("");

  gridEl.querySelectorAll(".loaded-photo-tile").forEach((tile) => {
    tile.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetIdx = Number(tile.dataset.photoIdx) || 0;
      selectedModalIsOtherTone = false;
      scrollToModalSlide(targetIdx, true);
    });
  });
}

function renderModalPreviewSlide() {
  const track = document.getElementById("modalPreviewTrack");
  const dotsWrap = document.getElementById("modalPreviewDots");
  if (!selectedModalProduct || !track) return;

  const slides = modalPreviewSlides.length > 0 ? modalPreviewSlides : [selectedModalProduct];
  if (modalPreviewIndex >= slides.length) modalPreviewIndex = 0;
  if (modalPreviewIndex < 0) modalPreviewIndex = slides.length - 1;

  const cleanColorName = String(selectedModalColor || "Negro").split("(")[0].trim();
  const colorTheme = getColorThemeByName(cleanColorName, selectedModalIsOtherTone);
  const tintOverlayBg = getColorHexByName(cleanColorName);

  track.innerHTML = slides.map((slideVar, idx) => {
    const imgSrc = slideVar.image || selectedModalProduct.image;
    const altLabel = slideVar.isColorVariant ? slideVar.variantLabel : selectedModalColor;
    const hasExactColorMatch = !selectedModalIsOtherTone &&
      (slideVar.colorName || "").trim().toLowerCase() === cleanColorName.toLowerCase();
    const showTint = !hasExactColorMatch && !selectedModalIsOtherTone && Boolean(tintOverlayBg) && colorTheme.tintOpacity > 0;

    return `
      <div class="modal-preview-slide" data-slide-index="${idx}">
        <div class="modal-preview-frame">
          <img src="${imgSrc}" alt="${selectedModalProduct.name} — ${altLabel}" class="modal-preview-img" draggable="false" />
          ${showTint ? `<div class="modal-preview-tint" style="background:${tintOverlayBg}; opacity:${colorTheme.tintOpacity};"></div>` : ""}
          <div class="modal-preview-aura"></div>
        </div>
      </div>
    `;
  }).join("");

  if (dotsWrap) {
    if (slides.length > 1) {
      dotsWrap.innerHTML = slides.map((s, idx) => {
        const labelText = s.variantLabel || `#${idx + 1}`;
        return `
          <button
            type="button"
            class="modal-preview-thumb-btn ${idx === modalPreviewIndex ? "active" : ""}"
            data-slide-idx="${idx}"
            aria-label="Seleccionar imagen ${idx + 1} de ${slides.length}: ${labelText}"
          >
            <img src="${s.image || selectedModalProduct.image}" alt="${labelText}" onerror="this.style.display='none';" />
            <span>${labelText}</span>
          </button>
        `;
      }).join("");

      dotsWrap.querySelectorAll(".modal-preview-thumb-btn").forEach((thumbBtn) => {
        thumbBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const targetIdx = Number(thumbBtn.dataset.slideIdx) || 0;
          scrollToModalSlide(targetIdx, true);
        });
      });
    } else {
      dotsWrap.innerHTML = "";
    }
  }

  renderLoadedPhotosGrid(slides, modalPreviewIndex);
  syncModalPreviewMeta();
  triggerPreviewPulseAnimation();
  requestAnimationFrame(() => {
    if (track.clientWidth > 0) {
      track.scrollLeft = modalPreviewIndex * track.clientWidth;
    }
  });
}

function stepModalPreviewSlide(delta) {
  if (!modalPreviewSlides || modalPreviewSlides.length <= 1) return;
  selectedModalIsOtherTone = false;
  scrollToModalSlide(modalPreviewIndex + delta, true);
}

function initModalPreviewGallery() {
  const track = document.getElementById("modalPreviewTrack");
  const prevBtn = document.getElementById("modalPreviewPrevBtn");
  const nextBtn = document.getElementById("modalPreviewNextBtn");

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stepModalPreviewSlide(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stepModalPreviewSlide(1);
    });
  }

  if (track) {
    track.addEventListener("scroll", () => {
      if (isSyncingPreviewScroll || !track.clientWidth) return;
      const newIdx = Math.round(track.scrollLeft / track.clientWidth);
      if (newIdx !== modalPreviewIndex && newIdx >= 0 && newIdx < modalPreviewSlides.length) {
        modalPreviewIndex = newIdx;
        syncModalPreviewMeta();
      }
    }, { passive: true });

    track.addEventListener("wheel", (e) => {
      if (modalPreviewSlides.length <= 1 || !track.clientWidth) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 8) return;
      e.preventDefault();
      window.clearTimeout(track._wheelStepTimer);
      track._wheelStepTimer = window.setTimeout(() => {
        stepModalPreviewSlide(delta > 0 ? 1 : -1);
      }, 45);
    }, { passive: false });

    let isDragging = false;
    let dragStartX = 0;
    let dragStartScrollLeft = 0;

    track.addEventListener("mousedown", (e) => {
      if (modalPreviewSlides.length <= 1) return;
      isDragging = true;
      track.classList.add("is-dragging");
      dragStartX = e.pageX - track.offsetLeft;
      dragStartScrollLeft = track.scrollLeft;
    });

    track.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - dragStartX) * 1.25;
      track.scrollLeft = dragStartScrollLeft - walk;
    });

    const endMouseDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove("is-dragging");
      if (track.clientWidth > 0) {
        const nearest = Math.round(track.scrollLeft / track.clientWidth);
        scrollToModalSlide(nearest, true);
      }
    };

    track.addEventListener("mouseup", endMouseDrag);
    track.addEventListener("mouseleave", endMouseDrag);
  }
}

function updateModalVisualPreview(colorLabel, dotBackground, isOtherTone = false) {
  selectedModalDotBg = dotBackground || "#0B0C10";
  selectedModalIsOtherTone = Boolean(isOtherTone);

  if (!selectedModalProduct) return;

  modalPreviewSlides = getSlidesForModalColor(selectedModalProduct);

  const colorMatchIdx = !isOtherTone ? findSlideIndexForColor(modalPreviewSlides, colorLabel) : -1;
  if (colorMatchIdx >= 0) {
    modalPreviewIndex = colorMatchIdx;
  } else {
    const previousActiveVar = modalPreviewSlides[modalPreviewIndex] || getActiveVariantForProduct(selectedModalProduct);
    const preservedIdx = previousActiveVar ? modalPreviewSlides.indexOf(previousActiveVar) : -1;
    modalPreviewIndex = preservedIdx >= 0 ? preservedIdx : 0;
  }

  renderModalPreviewSlide();
}

function setModalColorState(colorLabel, dotBackground, accentColor, isOtherTone = false) {
  selectedModalColor = colorLabel;
  const badgeText = document.getElementById("modalColorSelectedText");
  const badgeDot = document.getElementById("modalColorLiveDot");
  const badgePill = document.getElementById("modalColorLiveBadge");
  const otherBtn = document.getElementById("modalOtherToneBtn");
  const otherNotice = document.getElementById("modalOtherToneNotice");

  if (badgeText) badgeText.textContent = colorLabel;
  if (badgeDot) {
    badgeDot.style.background = dotBackground;
    badgeDot.style.boxShadow = `0 0 10px ${accentColor || "#0032E7"}`;
  }
  if (badgePill && accentColor) {
    badgePill.style.borderColor = accentColor;
  }
  if (otherBtn) {
    otherBtn.classList.toggle("active", isOtherTone);
  }
  if (otherNotice) {
    otherNotice.hidden = !isOtherTone;
  }

  applyModalDynamicTheme(colorLabel, isOtherTone);
  updateModalVisualPreview(colorLabel, dotBackground, isOtherTone);
  updateOrderHudTelemetry();
}

function getAvailableColorsForProduct(prod) {
  if (!prod || !prod.variants) return new Set();
  const colors = new Set();
  prod.variants.forEach((v) => {
    if (v.colorName) {
      colors.add(v.colorName.trim().toLowerCase());
    }
  });
  return colors;
}

function initModalColorSelector() {
  const cards = document.querySelectorAll("#modalColorSelector .color-option-card");
  const otherToneBtn = document.getElementById("modalOtherToneBtn");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (card.disabled || card.classList.contains("is-locked")) return;
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      setModalColorState(card.dataset.color, card.dataset.hex, card.dataset.accent, false);
    });
  });

  if (otherToneBtn) {
    otherToneBtn.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("active"));
      setModalColorState(
        "Otro tono (a consultar por mensaje)",
        "conic-gradient(#0032E7, #D92638, #F28BAE, #D6C3A5, #FFFFFF, #0032E7)",
        "#0032E7",
        true
      );
    });
  }
}

function hideAllDeliverySubforms() {
  const mrwBox = document.getElementById("mrwFieldsBox");
  const otherBox = document.getElementById("otherWestFieldsBox");
  if (mrwBox) {
    mrwBox.hidden = true;
    mrwBox.style.display = "none";
  }
  if (otherBox) {
    otherBox.hidden = true;
    otherBox.style.display = "none";
  }
}

function showOnlyDeliverySubform(type) {
  const mrwBox = document.getElementById("mrwFieldsBox");
  const otherBox = document.getElementById("otherWestFieldsBox");

  hideAllDeliverySubforms();

  if (type === "mrw" && mrwBox) {
    mrwBox.hidden = false;
    mrwBox.style.display = "flex";
  } else if (type === "other" && otherBox) {
    otherBox.hidden = false;
    otherBox.style.display = "flex";
  }
}

function resetDeliveryState() {
  selectedDeliveryMethod = "";
  selectedDeliveryType = "";

  const panel = document.getElementById("deliveryOptionsPanel");
  const toggleBtn = document.getElementById("deliveryToggleBtn");
  const titleEl = document.getElementById("deliverySelectedTitle");
  const subEl = document.getElementById("deliverySelectedSub");
  const errEl = document.getElementById("deliveryErrorMsg");

  if (panel) {
    panel.hidden = true;
    panel.style.display = "none";
  }
  if (toggleBtn) {
    toggleBtn.classList.remove("open", "has-selection");
    toggleBtn.setAttribute("aria-expanded", "false");
  }
  if (titleEl) titleEl.textContent = "SELECCIONAR ENTREGA";
  if (subEl) subEl.textContent = "Elige punto de retiro en Barquisimeto o envío nacional MRW";

  hideAllDeliverySubforms();

  if (errEl) {
    errEl.hidden = true;
    errEl.textContent = "";
  }

  document.querySelectorAll("#deliveryOptionsPanel .delivery-option-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
}

function initDeliverySelector() {
  const toggleBtn = document.getElementById("deliveryToggleBtn");
  const panel = document.getElementById("deliveryOptionsPanel");
  const optionBtns = document.querySelectorAll("#deliveryOptionsPanel .delivery-option-btn");
  const titleEl = document.getElementById("deliverySelectedTitle");
  const subEl = document.getElementById("deliverySelectedSub");
  const errEl = document.getElementById("deliveryErrorMsg");

  if (!toggleBtn || !panel) return;

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyHidden = panel.hidden || panel.style.display === "none";
    panel.hidden = !isCurrentlyHidden;
    panel.style.display = isCurrentlyHidden ? "flex" : "none";
    toggleBtn.classList.toggle("open", isCurrentlyHidden);
    toggleBtn.setAttribute("aria-expanded", String(isCurrentlyHidden));
    if (errEl) errEl.hidden = true;
  });

  optionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const clickedMethod = btn.dataset.delivery;
      const clickedType = btn.dataset.type;

      if (selectedDeliveryMethod === clickedMethod) {
        resetDeliveryState();
        return;
      }

      optionBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      selectedDeliveryMethod = clickedMethod;
      selectedDeliveryType = clickedType;

      panel.hidden = true;
      panel.style.display = "none";
      toggleBtn.classList.remove("open");
      toggleBtn.classList.add("has-selection");
      toggleBtn.setAttribute("aria-expanded", "false");

      if (titleEl) titleEl.textContent = `ENTREGA: ${selectedDeliveryMethod.toUpperCase()}`;

      showOnlyDeliverySubform(selectedDeliveryType);

      if (selectedDeliveryType === "mrw") {
        if (subEl) subEl.textContent = "Envío nacional • Cobro en Destino";
      } else if (selectedDeliveryType === "other") {
        if (subEl) subEl.textContent = "Retiro en zona Oeste (especificar punto)";
      } else {
        if (subEl) subEl.textContent = "Entrega personal acordada • Barquisimeto";
      }

      if (errEl) {
        errEl.hidden = true;
        errEl.textContent = "";
      }
    });
  });
}

function showDeliveryError(message) {
  const errEl = document.getElementById("deliveryErrorMsg");
  if (!errEl) return;
  errEl.textContent = message;
  errEl.hidden = false;
}

function openCarouselOrderModal(productId) {
  const carouselItem = CAROUSEL_FOLDER_ITEMS.find((c) => c.id === productId);
  const prod = findProductById(productId);

  if (prod && carouselItem) {
    const matchedIdx = Array.isArray(prod.variants)
      ? prod.variants.findIndex((v) => v.image === carouselItem.image)
      : -1;
    if (matchedIdx >= 0) {
      activeVariantByProductId[prod.id] = matchedIdx;
    } else if (Array.isArray(prod.variants)) {
      const folderVariant = {
        typeCfg: GARMENT_TYPES.find((t) => t.category === prod.category) || GARMENT_TYPES[0],
        numStr: prod.numStr || "01",
        productKey: prod.id,
        isColorVariant: Boolean(carouselItem.colorName),
        colorName: carouselItem.colorName || "",
        shotNumber: carouselItem.shotNumber || "",
        variantCode: "CARRUSEL",
        variantLabel: "Carrusel (assets/carrusel)",
        price: carouselItem.price ?? prod.price,
        currency: carouselItem.currency || prod.currency || "USD",
        priceLabel: carouselItem.priceLabel || prod.priceLabel,
        hasExplicitPrice: Boolean(carouselItem.priceLabel),
        isCarousel: true,
        image: carouselItem.image
      };
      prod.variants = [folderVariant, ...prod.variants];
      activeVariantByProductId[prod.id] = 0;
    }
    openOrderModal(productId);
    return;
  }

  if (prod) {
    openOrderModal(productId);
    return;
  }

  if (carouselItem) {
    const syntheticProd = {
      id: carouselItem.id,
      numStr: "01",
      name: carouselItem.name,
      category: "oversize",
      tag: carouselItem.tag,
      price: carouselItem.price,
      currency: carouselItem.currency || "USD",
      priceLabel: carouselItem.priceLabel,
      image: carouselItem.image,
      variants: [carouselItem],
      carouselVariants: [carouselItem],
      hasCarousel: true,
      desc: carouselItem.desc
    };
    CATALOG_PRODUCTS = [syntheticProd, ...CATALOG_PRODUCTS];
    activeVariantByProductId[syntheticProd.id] = 0;
    openOrderModal(syntheticProd.id);
  }
}

function openOrderModal(productId) {
  const prod = findProductById(productId);
  if (!prod) return;

  selectedModalProduct = prod;
  selectedModalSize = "M";

  const activeVar = getActiveVariantForProduct(prod) || prod;
  const defaultColor = activeVar.colorName || "Negro";
  selectedModalColor = defaultColor;

  document.querySelectorAll("#modalSizeSelector .size-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.size === selectedModalSize);
  });

  const availableColors = getAvailableColorsForProduct(prod);
  const hasExplicitColorVariants = availableColors.size > 0;

  const colorCards = document.querySelectorAll("#modalColorSelector .color-option-card");
  colorCards.forEach((c) => {
    c.classList.remove("active");
    const cardColorLower = c.dataset.color.toLowerCase();
    const isAvailable = !hasExplicitColorVariants || availableColors.has(cardColorLower);
    const smallEl = c.querySelector(".swatch-meta small");

    c.disabled = !isAvailable;
    c.classList.toggle("is-locked", !isAvailable);
    c.setAttribute("aria-disabled", String(!isAvailable));

    if (smallEl) {
      if (!isAvailable) {
        smallEl.textContent = "NO DISPONIBLE";
      } else if (hasExplicitColorVariants) {
        smallEl.textContent = "DISPONIBLE";
      } else {
        smallEl.textContent = "POR DEFECTO";
      }
    }
  });

  let matchedCard = null;
  colorCards.forEach((c) => {
    if (c.disabled) return;
    const isMatch = c.dataset.color.toLowerCase() === defaultColor.toLowerCase();
    c.classList.toggle("active", isMatch);
    if (isMatch) matchedCard = c;
  });

  if (!matchedCard) {
    matchedCard = Array.from(colorCards).find((c) => !c.disabled) || null;
    if (matchedCard) matchedCard.classList.add("active");
  }

  if (matchedCard) {
    setModalColorState(matchedCard.dataset.color, matchedCard.dataset.hex, matchedCard.dataset.accent, false);
  } else if (activeVar.colorName) {
    const hex = getColorHexByName(activeVar.colorName);
    setModalColorState(activeVar.colorName, hex, "#0032E7", false);
  } else {
    colorCards[0].disabled = false;
    colorCards[0].classList.remove("is-locked");
    colorCards[0].classList.add("active");
    setModalColorState("Negro", "#0B0C10", "#0032E7", false);
  }

  resetDeliveryState();

  selectedModalCustomerName = "";
  const customerNameEl = document.getElementById("modalCustomerFullName");
  if (customerNameEl) customerNameEl.value = "";

  setModalQuantityValue(1);

  const notesEl = document.getElementById("modalNotes");
  if (notesEl) notesEl.value = "";

  const displayTitle = activeVar.isColorVariant
    ? `${prod.name} — ${activeVar.variantLabel}`
    : prod.name;
  const displayPrice = formatPriceDisplay(activeVar);

  modalPreviewSlides = prod.variants && prod.variants.length > 0 ? prod.variants : [prod];
  const activeIdxInSlides = modalPreviewSlides.indexOf(activeVar);
  modalPreviewIndex = activeIdxInSlides >= 0 ? activeIdxInSlides : 0;
  renderModalPreviewSlide();

  document.getElementById("modalProductName").textContent = displayTitle;
  document.getElementById("modalProductDesc").textContent = prod.desc;
  document.getElementById("modalProductPrice").textContent = `${displayPrice} (Por encargo)`;

  const previewCard = document.getElementById("modalProductPreviewBox");
  const toggleZoomBtn = document.getElementById("togglePreviewZoomBtn");
  if (previewCard) previewCard.classList.remove("is-expanded-view");
  if (toggleZoomBtn) toggleZoomBtn.textContent = "VER IMAGEN DENTRO";

  const tableWrapEl = document.getElementById("modalAllSizesTableWrap");
  const toggleAllBtn = document.getElementById("toggleAllSizesBtn");
  if (tableWrapEl) tableWrapEl.hidden = true;
  if (toggleAllBtn) toggleAllBtn.textContent = "VER TABLA COMPLETA DE TALLAS (XS - XXL)";

  updateModalSizeGuide();
  updateModalSubtotalDisplay();
  updateOrderHudTelemetry();

  document.getElementById("orderModal").classList.add("open");
}

function openQuickOrder(label) {
  const target = CATALOG_PRODUCTS.find((p) => p.category === "oversize") || CATALOG_PRODUCTS[0];
  if (target) {
    openOrderModal(target.id);
    if (label && label !== "Consulta General") {
      document.getElementById("modalNotes").value = `Consulta desde: ${label}`;
    }
  }
}

function toAbsoluteShareUrl(pathOrUrl) {
  if (!pathOrUrl) return "";
  if (/^(https?:|data:|blob:)/i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const cleanPath = String(pathOrUrl).replace(/^\/+/, "");
  const trimmedBase = String(PUBLIC_SHARE_BASE_URL || "").trim();
  if (trimmedBase) {
    const normalizedBase = trimmedBase.endsWith("/") ? trimmedBase : `${trimmedBase}/`;
    return `${normalizedBase}${cleanPath}`;
  }
  try {
    return new URL(cleanPath, window.location.href).href;
  } catch (_) {
    return cleanPath;
  }
}

function dataUrlToShareFile(dataUrl, fileName) {
  try {
    const parts = String(dataUrl).split(",");
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/data:([^;]+);base64/i);
    const mimeType = mimeMatch ? mimeMatch[1] : "image/png";
    const binaryStr = atob(parts[1]);
    const len = binaryStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i += 1) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
    return new File([bytes], fileName, { type: mimeType });
  } catch (_) {
    return null;
  }
}

async function resolveShareableImageFile(imagePath, fileBaseName = "prenda-tizaer", prebuiltFile = null) {
  if (prebuiltFile instanceof File) {
    return prebuiltFile;
  }
  if (!imagePath) return null;

  if (/^data:image\//i.test(imagePath)) {
    return dataUrlToShareFile(imagePath, `${fileBaseName}.png`);
  }

  try {
    const absUrl = toAbsoluteShareUrl(imagePath);
    const resp = await fetch(absUrl, { cache: "no-store" });
    if (!resp.ok) return null;
    const blob = await resp.blob();
    if (!blob || !blob.type.startsWith("image/")) return null;
    const ext = (blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg").split("+")[0];
    return new File([blob], `${fileBaseName}.${ext}`, { type: blob.type });
  } catch (_) {
    return null;
  }
}

function buildWhatsAppWebUrl(message) {
  const cleanPhone = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

async function redirectToWhatsApp(message, imagePath = "", fileBaseName = "prenda-tizaer", prebuiltFile = null) {
  const waUrl = buildWhatsAppWebUrl(message);

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    imagePath
  ) {
    const shareFile = await resolveShareableImageFile(imagePath, fileBaseName, prebuiltFile);
    if (shareFile && typeof navigator.canShare === "function" && navigator.canShare({ files: [shareFile] })) {
      try {
        await navigator.share({
          title: "TIZAER STUDIO — Pedido",
          text: message,
          files: [shareFile]
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") {
          return;
        }
      }
    }
  }

  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function buildModalOrderPayload() {
  if (!selectedModalProduct) return { error: "Selecciona una prenda." };

  const customerInput = document.getElementById("modalCustomerFullName");
  const fullName = customerInput ? customerInput.value.trim() : selectedModalCustomerName.trim();
  if (!fullName) {
    if (customerInput) customerInput.focus();
    return { error: "Ingresa tu nombre y apellido para continuar con el pedido." };
  }
  selectedModalCustomerName = fullName;

  const qtyInput = document.getElementById("modalQuantityInput");
  const rawQty = qtyInput ? parseInt(qtyInput.value, 10) : selectedModalQuantity;
  const qty = Number.isNaN(rawQty) ? 1 : Math.min(99, Math.max(1, rawQty));
  setModalQuantityValue(qty);

  if (!selectedDeliveryMethod) {
    return { error: "Selecciona un método de entrega (CC. Metrópolis, CC. Ciudad Crepuscular, CC. Cosmos, MRW u Otros en Oeste)." };
  }

  if (selectedDeliveryType === "mrw") {
    const nombre = document.getElementById("mrwNombre").value.trim();
    const apellido = document.getElementById("mrwApellido").value.trim();
    const cedula = document.getElementById("mrwCedula").value.trim();
    const telefono = document.getElementById("mrwTelefono").value.trim();
    const correo = document.getElementById("mrwCorreo").value.trim();
    const agencia = document.getElementById("mrwAgencia").value.trim();

    if (!nombre || !apellido || !cedula || !telefono || !correo || !agencia) {
      return { error: "Completa todos los datos obligatorios de envío MRW (Nombre, Apellido, Cédula, Teléfono, Correo y Agencia)." };
    }
  } else if (selectedDeliveryType === "other") {
    const puntoOeste = document.getElementById("otherWestLocation").value.trim();
    if (!puntoOeste) {
      return { error: "Indica el lugar del Oeste donde podrás retirar tu pedido." };
    }
  }

  const activeVar = (modalPreviewSlides && modalPreviewSlides[modalPreviewIndex]) ||
    getActiveVariantForProduct(selectedModalProduct) ||
    selectedModalProduct;
  const extraNotes = document.getElementById("modalNotes").value.trim();

  const variantText = activeVar.isColorVariant ? ` (${activeVar.variantLabel})` : "";
  const activePriceStr = formatPriceDisplay(activeVar);
  const totalPriceStr = formatTotalPriceDisplay(activeVar, qty);

  const orderRef = generateUniqueWhatsAppOrderRef("TZA-ORD");
  const selectedImagePath = activeVar.image || selectedModalProduct.image || "";
  const resolvedImageUrl = toAbsoluteShareUrl(selectedImagePath);

  let msg = `⚡ *NUEVO PEDIDO — TIZAER STUDIO* ⚡\n🛒 *¡Quiero encargar esta prenda del catálogo!*\n\n`;
  msg += `🔖 *Referencia:* ${orderRef}\n`;
  msg += `👤 *Cliente (Nombre y Apellido):* ${fullName}\n`;
  msg += `👕 *Prenda:* ${selectedModalProduct.name} (${selectedModalProduct.id})${variantText}\n`;
  msg += `🔢 *Cantidad:* ${qty}\n`;
  msg += `📐 *Talla:* ${selectedModalSize}\n`;
  msg += `🎨 *Color preferido:* ${selectedModalColor}\n`;
  msg += `💵 *Precio unitario:* ${activePriceStr}\n`;
  msg += `💰 *Subtotal estimado:* ${totalPriceStr}\n`;
  msg += `🚚 *Entrega:* ${selectedDeliveryMethod}\n`;
  if (selectedDeliveryType === "mrw") {
    const nombre = document.getElementById("mrwNombre").value.trim();
    const apellido = document.getElementById("mrwApellido").value.trim();
    const cedula = document.getElementById("mrwCedula").value.trim();
    const telefono = document.getElementById("mrwTelefono").value.trim();
    const correo = document.getElementById("mrwCorreo").value.trim();
    const agencia = document.getElementById("mrwAgencia").value.trim();
    msg += `📦 *Destinatario MRW:* ${nombre} ${apellido}\n`;
    msg += `🪪 *Cédula:* ${cedula}\n`;
    msg += `📱 *Teléfono:* ${telefono}\n`;
    msg += `✉️ *Correo:* ${correo}\n`;
    msg += `🏢 *Agencia MRW:* ${agencia}\n`;
    msg += `💳 *Modalidad de envío:* Cobro en Destino\n`;
  } else if (selectedDeliveryType === "other") {
    const puntoOeste = document.getElementById("otherWestLocation").value.trim();
    msg += `📍 *Punto de retiro (Oeste):* ${puntoOeste}\n`;
  }
  if (extraNotes) {
    msg += `📝 *Notas adicionales:* ${extraNotes}\n`;
  }
  if (resolvedImageUrl) {
    msg += `🔗 *Prendra:* ${resolvedImageUrl}\n`;
  }

  return {
    message: msg,
    imagePath: selectedImagePath,
    fileBaseName: `${selectedModalProduct.id}-${selectedModalSize}`
  };
}

function initModal() {
  const modal = document.getElementById("orderModal");
  const closeBtn = document.getElementById("closeModal");
  const confirmBtn = document.getElementById("confirmModalWhatsApp");
  const toggleAllBtn = document.getElementById("toggleAllSizesBtn");
  const tableWrapEl = document.getElementById("modalAllSizesTableWrap");
  const toggleZoomBtn = document.getElementById("togglePreviewZoomBtn");
  const previewCard = document.getElementById("modalProductPreviewBox");
  const customerNameInput = document.getElementById("modalCustomerFullName");
  const qtyInput = document.getElementById("modalQuantityInput");
  const qtyDecBtn = document.getElementById("modalQtyDecreaseBtn");
  const qtyIncBtn = document.getElementById("modalQtyIncreaseBtn");

  if (customerNameInput) {
    customerNameInput.addEventListener("input", (e) => {
      selectedModalCustomerName = e.target.value;
    });
  }

  if (qtyDecBtn) {
    qtyDecBtn.addEventListener("click", () => {
      setModalQuantityValue(selectedModalQuantity - 1);
    });
  }

  if (qtyIncBtn) {
    qtyIncBtn.addEventListener("click", () => {
      setModalQuantityValue(selectedModalQuantity + 1);
    });
  }

  if (qtyInput) {
    qtyInput.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      if (!Number.isNaN(val)) {
        selectedModalQuantity = Math.min(99, Math.max(1, val));
        updateModalSubtotalDisplay();
        updateOrderHudTelemetry();
      }
    });
    qtyInput.addEventListener("blur", () => {
      setModalQuantityValue(qtyInput.value);
    });
  }

  initModalColorSelector();
  initModalPreviewGallery();
  initDeliverySelector();

  if (toggleZoomBtn && previewCard) {
    toggleZoomBtn.addEventListener("click", () => {
      const expanded = previewCard.classList.toggle("is-expanded-view");
      toggleZoomBtn.textContent = expanded ? "REDUCIR IMAGEN" : "VER IMAGEN DENTRO";
    });
  }

  if (toggleAllBtn && tableWrapEl) {
    toggleAllBtn.addEventListener("click", () => {
      const isHidden = tableWrapEl.hidden;
      tableWrapEl.hidden = !isHidden;
      toggleAllBtn.textContent = isHidden
        ? "OCULTAR TABLA COMPLETA"
        : "VER TABLA COMPLETA DE TALLAS (XS - XXL)";
    });
  }

  document.querySelectorAll("#modalSizeSelector .size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#modalSizeSelector .size-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedModalSize = btn.dataset.size;
      updateModalSizeGuide();
      syncModalPreviewMeta();
      updateOrderHudTelemetry();
    });
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  confirmBtn.addEventListener("click", () => {
    const payload = buildModalOrderPayload();
    if (payload.error) {
      showDeliveryError(payload.error);
      return;
    }
    redirectToWhatsApp(payload.message, payload.imagePath, payload.fileBaseName);
  });
}

function formatEstimatedLeadTimeDate(daysAhead = 7) {
  const target = new Date();
  target.setDate(target.getDate() + daysAhead);
  const dd = String(target.getDate()).padStart(2, "0");
  const mm = String(target.getMonth() + 1).padStart(2, "0");
  const yyyy = target.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function hydrateLeadTimeDates() {
  const formatted = formatEstimatedLeadTimeDate(7);
  const aboutBadge = document.getElementById("aboutEstimatedDateBadge");
  const aboutText = document.getElementById("aboutEstimatedDateText");
  const splashEta = document.getElementById("entrySplashEta");
  if (aboutBadge) aboutBadge.textContent = `ESTIMADA (+7 DÍAS): ${formatted}`;
  if (aboutText) aboutText.textContent = `${formatted} (1 semana de confección)`;
  if (splashEta) splashEta.textContent = `ENTREGA (+7 DÍAS): ${formatted}`;
}

function dismissEntrySplashScreen() {
  const splash = document.getElementById("entrySplashScreen");
  document.body.classList.remove("welcome-locked");
  if (!splash) return;
  if (splash.classList.contains("is-dismissed")) return;

  splash.classList.add("is-fading-out");
  window.setTimeout(() => {
    splash.classList.add("is-dismissed");
  }, 700);
}

function initEntrySplashScreen() {
  hydrateLeadTimeDates();
  const enterBtn = document.getElementById("enterTizaerStudioBtn");
  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      dismissEntrySplashScreen();
    });
  }
}

function openAboutModal() {
  const aboutModal = document.getElementById("aboutWelcomeModal");
  if (!aboutModal) return;
  hydrateLeadTimeDates();
  const waLink = document.getElementById("aboutWhatsAppDirectLink");
  if (waLink) {
    const cleanPhone = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const helloMsg = encodeURIComponent("Hola TIZAER STUDIO! Quiero consultar información y hacer un pedido.");
    waLink.href = `https://wa.me/${cleanPhone}?text=${helloMsg}`;
  }
  aboutModal.classList.add("open");
  aboutModal.setAttribute("aria-hidden", "false");
}

function closeAboutModal() {
  const aboutModal = document.getElementById("aboutWelcomeModal");
  if (!aboutModal) return;
  aboutModal.classList.remove("open");
  aboutModal.setAttribute("aria-hidden", "true");
}

function initAboutModal() {
  const aboutModal = document.getElementById("aboutWelcomeModal");
  const closeBtn = document.getElementById("closeAboutModal");
  const enterBtn = document.getElementById("enterStoreFromAboutBtn");
  const navBtn = document.getElementById("openAboutModalBtn");
  const footerBtn = document.getElementById("footerAboutBtn");

  if (!aboutModal) return;

  if (closeBtn) closeBtn.addEventListener("click", closeAboutModal);
  if (enterBtn) enterBtn.addEventListener("click", closeAboutModal);
  if (navBtn) navBtn.addEventListener("click", openAboutModal);
  if (footerBtn) footerBtn.addEventListener("click", openAboutModal);

  aboutModal.addEventListener("click", (e) => {
    if (e.target === aboutModal) closeAboutModal();
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initEntrySplashScreen();
  bindCarouselNavOnce();
  initCatalogFilters();
  initCustomizer();
  initModal();
  initSizesModal();
  initAboutModal();

  await discoverCatalogProducts();
  await discoverCarouselFolderItems();

  initCarousel();
  renderCatalog("all");
});
