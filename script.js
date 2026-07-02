// Datos referenciales obtenidos del catálogo público de laptops para construir el landing.
const exchangeRate = 3.3127;

let products = [
  {
    brand: "HP",
    code: "021062",
    sku: "HP715-FB3093DX",
    stock: 14,
    cpu: "AMD Ryzen 7",
    ram: "16GB DDR5 - 5600",
    storage: "512GB SSD M.2",
    priceUsd: 1147,
    discountUsd: 52,
    image:
      "assets/hp-victus-15-fb3093dx-ryzen-7.png",
    name:
      "Laptop HP Ryzen 7 7445HS Victus 15-FB3093DX Gaming, 15.6 FHD 144Hz, RAM 16GB, SSD 512GB, RTX 4050 6GB",
  },
  {
    brand: "ASUS",
    code: "022207",
    sku: "90NB13Y1-M02EA0",
    stock: 9,
    cpu: "INTEL Core 5",
    ram: "16GB DDR5",
    storage: "512GB SSD M.2",
    priceUsd: 635,
    discountUsd: 30,
    image:
      "assets/asus-vivobook-core-5-120u.png",
    name:
      "Laptop ASUS Core 5 120U Vivobook 15 X1504VA-BQ4609, 15.6 FHD, RAM 16GB, SSD 512GB, Quiet Blue",
  },
  {
    brand: "DELL",
    code: "022148",
    sku: "40VPG",
    stock: 9,
    cpu: "INTEL Core 7",
    ram: "16GB DDR5 - 5600",
    storage: "512GB SSD M.2",
    priceUsd: 1219,
    discountUsd: 60,
    image:
      "assets/dell-pro-pc16250-core-ultra-7.png",
    name:
      "Laptop Dell Pro Core Ultra 7-150U PC16250, pantalla 16, RAM 16GB, SSD 512GB, Windows 11 Pro",
  },
  {
    brand: "LENOVO",
    code: "020384",
    sku: "21KY000NLM",
    stock: 6,
    cpu: "INTEL Core Ultra 7",
    ram: "32GB DDR5 - 5600",
    storage: "1TB SSD M.2",
    priceUsd: 2488,
    discountUsd: 48,
    image:
      "assets/lenovo-thinkpad-p16v-gen-2-core-ultra-7.png",
    name:
      "Laptop Lenovo Core Ultra 7 155H ThinkPad P16V Gen 2, pantalla 16 WUXGA, RAM 32GB, SSD 1TB, RTX 1000 Ada",
  },
  {
    brand: "LENOVO",
    code: "022045",
    sku: "83KU0013US",
    stock: 5,
    cpu: "AMD Ryzen AI 7",
    ram: "16GB DDR5 - 7500",
    storage: "1TB SSD M.2",
    priceUsd: 985,
    discountUsd: 62,
    image:
      "assets/lenovo-ideapad-16akp10-ryzen-ai-7.png",
    name:
      "Laptop Lenovo 2-in-1 Ryzen AI 7 350 Ideapad 16AKP10, pantalla táctil 16 WUXGA, RAM 16GB, SSD 1TB",
  },
  {
    brand: "LENOVO",
    code: "021088",
    sku: "83K100KFLM",
    stock: 5,
    cpu: "INTEL Core i7",
    ram: "24GB DDR5 - 4800",
    storage: "512GB SSD M.2",
    priceUsd: 930,
    discountUsd: 29,
    image:
      "assets/lenovo-ideapad-slim-3-i7-13620h.png",
    name:
      "Laptop Lenovo Core i7-13620H Ideapad Slim 3 15IRH10, pantalla 15.3, RAM 24GB, SSD 512GB",
  },
  {
    brand: "ACER",
    code: "022273",
    sku: "NHU1PAA003",
    stock: 4,
    cpu: "INTEL Core i7",
    ram: "16GB DDR4",
    storage: "512GB SSD M.2",
    priceUsd: 1380,
    discountUsd: 65,
    image:
      "assets/acer-nitro-core-i7-13620h.png",
    name:
      "Laptop Acer Core i7-13620H Nitro V ANV15-52-778V, 15.6 FHD 165Hz, RAM 16GB, SSD 512GB, RTX 5050 8GB",
  },
  {
    brand: "LENOVO",
    code: "019339",
    sku: "82S9012QLM",
    stock: 1,
    cpu: "INTEL Core i5",
    ram: "8GB DDR4 - 3200",
    storage: "512GB SSD M.2",
    priceUsd: 875,
    discountUsd: 68,
    image:
      "assets/lenovo-ideapad-gaming-3-i5-12450h.png",
    name:
      "Laptop Lenovo Core i5-12450H Ideapad Gaming 3, 15.6 FHD 120Hz, RAM 8GB, SSD 512GB, RTX 3050 4GB",
  },
  {
    brand: "GIGABYTE",
    code: "014205",
    sku: "U4 UD-70US823SO",
    stock: 1,
    cpu: "INTEL Core i7",
    ram: "16GB DDR4 - 3200",
    storage: "512GB SSD M.2",
    priceUsd: 1232,
    discountUsd: 33,
    image:
      "assets/gigabyte-u4-core-i7-1195g7.png",
    name:
      "Laptop Gigabyte Core i7-1195G7 U4 Gamer, pantalla 14 FHD, RAM 16GB, SSD 512GB, Windows 11",
  },
  {
    brand: "TECLAST",
    code: "013776",
    sku: "6940709683439",
    stock: 1,
    cpu: "INTEL Core i3",
    ram: "12GB DDR4",
    storage: "256GB SSD",
    priceUsd: 405,
    discountUsd: 35,
    image:
      "assets/teclast-f15-pro-core-i3-1005g1.png",
    name:
      "Laptop Teclast Core i3 1005G1 F15 Pro, pantalla 15.6 HD, RAM 12GB, SSD 256GB, Windows 10",
  },
  {
    brand: "HP",
    code: "022294",
    sku: "D31TFLA#ABM",
    stock: 28,
    cpu: "INTEL Core Ultra 5",
    ram: "24GB DDR5 - 5600",
    storage: "512GB SSD M.2",
    priceUsd: 750,
    discountUsd: 0,
    image:
      "assets/hp-core-ultra-5-225u-ai-15-fd2362la.png",
    name:
      "Laptop HP Core Ultra 5 225U AI 15-FD2362LA, pantalla 15.6 FHD, RAM 24GB, SSD 512GB",
  },
  {
    brand: "LENOVO",
    code: "021962",
    sku: "83GW005GLD",
    stock: 27,
    cpu: "INTEL Core i7",
    ram: "8GB DDR5 - 5200",
    storage: "512GB SSD M.2",
    priceUsd: 755,
    discountUsd: 0,
    image:
      "assets/lenovo-v15-g4-irl-i7-13620h.png",
    name:
      "Laptop Lenovo Core i7-13620H V15 G4 IRL, pantalla 15.6, RAM 8GB, SSD 512GB, sin sistema",
  },
];

const productGrid = document.querySelector("#productGrid");
const brandFilters = document.querySelector("#brandFilters");
const cpuFilters = document.querySelector("#cpuFilters");
const ramFilters = document.querySelector("#ramFilters");
const storageFilters = document.querySelector("#storageFilters");
const videoFilters = document.querySelector("#videoFilters");
const resolutionFilters = document.querySelector("#resolutionFilters");
const screenFilters = document.querySelector("#screenFilters");
const searchInput = document.querySelector("#searchInput");
const searchForm = document.querySelector("#searchForm");
const sortSelect = document.querySelector("#sortSelect");
const priceRange = document.querySelector("#priceRange");
const activeSummary = document.querySelector("#activeSummary");
const categoryButton = document.querySelector("#categoryButton");
const mobileFilterButton = document.querySelector("#mobileFilterButton");
const filtersPanel = document.querySelector("#filtersPanel");
const merlyWidget = document.querySelector("#merlyWidget");
const merlyChat = document.querySelector("#merlyChat");
const openMerly = document.querySelector("#openMerly");
const closeMerly = document.querySelector("#closeMerly");
const merlyMessages = document.querySelector("#merlyMessages");
const merlyOptions = document.querySelector("#merlyOptions");
const merlyForm = document.querySelector("#merlyForm");
const merlyInput = document.querySelector("#merlyInput");
const trackOrderButton = document.querySelector("#trackOrderButton");
const openNlpAdmin = document.querySelector("#openNlpAdmin");
const closeNlpAdmin = document.querySelector("#closeNlpAdmin");
const nlpAdminDialog = document.querySelector("#nlpAdminDialog");
const refreshNlpQuestions = document.querySelector("#refreshNlpQuestions");
const newNlpAnswer = document.querySelector("#newNlpAnswer");
const nlpQuestionList = document.querySelector("#nlpQuestionList");
const nlpAnswerForm = document.querySelector("#nlpAnswerForm");
const nlpLearningId = document.querySelector("#nlpLearningId");
const nlpQuestionInput = document.querySelector("#nlpQuestionInput");
const nlpCategoryInput = document.querySelector("#nlpCategoryInput");
const nlpAnswerInput = document.querySelector("#nlpAnswerInput");
const nlpAdminStatus = document.querySelector("#nlpAdminStatus");
const MERLY_RESPONSE_DELAY = 2000;
let merlyIsThinking = false;
let merlyLastBotResponse = "";
let merlyWhatsAppNumber = "";
const MERLY_SALE_INITIAL = {
  stage: "search",
  selectedProduct: null,
  recommendations: [],
  paymentMethod: null,
  customerName: "",
  customerPhone: "",
  deliveryType: "",
  district: "",
  address: "",
  order: null,
};
let MERLY_SALE = { ...MERLY_SALE_INITIAL, recommendations: [] };

const state = {
  search: "",
  brands: new Set(),
  cpus: new Set(),
  rams: new Set(),
  storages: new Set(),
  videos: new Set(),
  resolutions: new Set(),
  screens: new Set(),
  maxPrice: Number(priceRange.value),
  sort: "relevance",
};

async function loadProductsFromApi() {
  if (window.location.protocol === "file:") return;

  try {
    const response = await fetch("/api/laptops", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const apiProducts = await response.json();
    if (Array.isArray(apiProducts) && apiProducts.length) {
      products = apiProducts;
    }
  } catch (error) {
    console.warn("No se pudo cargar SQL Server. Usando el catalogo local.", error);
  }
}

async function loadPublicConfig() {
  if (window.location.protocol === "file:") return;
  try {
    const response = await fetch("/api/config", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const config = await response.json();
    merlyWhatsAppNumber = String(config.whatsappNumber || "").replace(/\D/g, "");
  } catch (error) {
    console.warn("No se pudo cargar la configuración pública.", error);
  }
}

const PERFIL_USUARIO_INICIAL = {
  presupuesto: null,
  uso_principal: [],
  marca_preferida: null,
  procesador_deseado: null,
  ram_deseada: null,
  almacenamiento_deseado: null,
  tarjeta_grafica: null,
  bateria: null,
  peso: null,
  pantalla: null,
  observaciones: null,
};

let PERFIL_USUARIO = { ...PERFIL_USUARIO_INICIAL, uso_principal: [] };

const usePatterns = [
  { value: "estudios", words: ["estudio", "estudiar", "clases", "universidad", "colegio"] },
  { value: "programación", words: ["programacion", "programar", "codigo", "desarrollo", "software"] },
  { value: "diseño gráfico", words: ["diseno grafico", "diseño grafico", "photoshop", "illustrator", "adobe"] },
  { value: "arquitectura", words: ["arquitectura", "autocad", "revit", "sketchup", "planos"] },
  { value: "videojuegos", words: ["videojuegos", "gaming", "juegos", "jugar", "gamer"] },
  { value: "oficina", words: ["oficina", "trabajo", "trabajar", "laboral", "excel", "word", "trabajo administrativo", "documentos"] },
  { value: "edición de video", words: ["edicion de video", "editar video", "premiere", "after effects", "render"] },
  { value: "uso general", words: ["uso general", "general", "internet", "navegar", "basico"] },
];

const knownBrands = [];
const outsideCatalogBrands = [
  "Apple",
  "Alienware",
  "Huawei",
  "LG",
  "Microsoft",
  "MSI",
  "Razer",
  "Samsung",
  "Surface",
  "Toshiba",
  "Vaio",
];
const brandCandidateStopwords = new Set([
  "alguna",
  "algun",
  "catalogo",
  "computadora",
  "computadoras",
  "disponible",
  "disponibles",
  "el",
  "en",
  "hay",
  "la",
  "laptop",
  "laptops",
  "las",
  "los",
  "marca",
  "marcas",
  "modelo",
  "modelos",
  "notebook",
  "para",
  "precio",
  "stock",
  "tienen",
  "una",
  "venden",
]);

function catalogBrands() {
  return uniqueValues("brand");
}

function catalogBrandList() {
  return catalogBrands().join(", ");
}

function findCatalogBrand(message) {
  const text = normalize(message);
  const words = new Set(text.split(/\s+/).filter(Boolean));
  return catalogBrands().find((brand) => {
    const normalizedBrand = normalize(brand);
    return normalizedBrand.includes(" ") ? text.includes(normalizedBrand) : words.has(normalizedBrand);
  }) || null;
}

function displayBrandName(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  if (text.length <= 3) return text.toUpperCase();
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function detectUnsupportedBrand(message) {
  const text = normalize(message);
  if (text.includes("indiferente") || text.includes("cualquier marca") || text.includes("sin marca")) {
    return null;
  }

  const commonBrand = outsideCatalogBrands.find((brand) => text.includes(normalize(brand)));
  if (commonBrand && !catalogBrands().some((brand) => normalize(brand) === normalize(commonBrand))) {
    return commonBrand;
  }

  const explicitBrand = text.match(/\bmarca\s+(?:de\s+)?([a-z0-9]+)/);
  const candidate = explicitBrand?.[1];
  if (candidate && !brandCandidateStopwords.has(candidate)) {
    return displayBrandName(candidate);
  }

  return null;
}

function pen(valueUsd) {
  return valueUsd * exchangeRate;
}

function formatPen(value) {
  return `S/ ${value.toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatUsd(value) {
  return `$ ${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function productVideoCard(product) {
  const match = String(product.name || "").match(/\bRTX\s*\d{3,4}(?:\s*(?:Ada|\d+\s*GB))?/i);
  if (!match) return "Integrada";
  return match[0]
    .replace(/\s+/g, " ")
    .replace(/\brtx\b/i, "RTX")
    .replace(/\bgb\b/i, "GB")
    .trim();
}

function productResolution(product) {
  const text = normalize(product.name);
  if (text.includes("wuxga")) return "WUXGA";
  if (text.includes("fhd")) return "FHD";
  if (/\bhd\b/.test(text)) return "HD";
  return "No especificada";
}

function productScreenSize(product) {
  const text = normalize(product.name).replace(/,/g, ".");
  const fromScreenText = text.match(/pantalla(?: tactil)?\s*(13(?:\.\d+)?|14(?:\.\d+)?|15(?:\.\d+)?|16(?:\.\d+)?|17(?:\.\d+)?)/);
  const fromResolutionText = text.match(/\b(13(?:\.\d+)?|14(?:\.\d+)?|15(?:\.\d+)?|16(?:\.\d+)?|17(?:\.\d+)?)\s*(?:fhd|hd|wuxga|pulg)/);
  const size = fromScreenText?.[1] || fromResolutionText?.[1];
  return size ? `${size} pulgadas` : "No especificada";
}

function filterValue(product, key) {
  const accessors = {
    brand: (item) => item.brand,
    cpu: (item) => item.cpu,
    ram: (item) => item.ram,
    storage: (item) => item.storage,
    video: productVideoCard,
    resolution: productResolution,
    screen: productScreenSize,
  };
  return accessors[key]?.(product) || "";
}

function storageFilterRank(value) {
  const text = normalize(value);
  if (text.includes("1tb")) return 1024;
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function screenFilterRank(value) {
  const match = String(value).match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 99;
}

function videoFilterRank(value) {
  if (value === "Integrada") return 0;
  const match = String(value).match(/\d+/);
  return match ? Number(match[0]) : 9999;
}

function resolutionFilterRank(value) {
  return ["HD", "FHD", "WUXGA", "No especificada"].indexOf(value);
}

function sortFilterValues(key, values) {
  const sorters = {
    storage: (a, b) => storageFilterRank(a) - storageFilterRank(b),
    video: (a, b) => videoFilterRank(a) - videoFilterRank(b),
    resolution: (a, b) => resolutionFilterRank(a) - resolutionFilterRank(b),
    screen: (a, b) => screenFilterRank(a) - screenFilterRank(b),
  };
  return [...values].sort(sorters[key] || ((a, b) => String(a).localeCompare(String(b), "es")));
}

function uniqueValues(key) {
  return sortFilterValues(key, [...new Set(products.map((item) => filterValue(item, key)).filter(Boolean))]);
}

function countBy(key, value) {
  return products.filter((item) => filterValue(item, key) === value).length;
}

function renderFilterList(container, values, key, targetSet) {
  if (!container) return;

  container.innerHTML = values
    .map(
      (value) => `
        <label class="check-item">
          <input type="checkbox" data-filter="${key}" value="${value}" />
          <span>${value}</span>
          <span class="count">${countBy(key, value)}</span>
        </label>
      `
    )
    .join("");

  container.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) {
        targetSet.add(input.value);
      } else {
        targetSet.delete(input.value);
      }
      renderProducts();
    });
  });
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function productMatches(product) {
  const haystack = normalize(
    `${product.brand} ${product.name} ${product.cpu} ${product.ram} ${product.storage} ${product.sku} ${productVideoCard(product)} ${productResolution(product)} ${productScreenSize(product)}`
  );
  const priceOk = pen(product.priceUsd) <= state.maxPrice;
  const searchOk = !state.search || haystack.includes(normalize(state.search));
  const brandOk = !state.brands.size || state.brands.has(product.brand);
  const cpuOk = !state.cpus.size || state.cpus.has(product.cpu);
  const ramOk = !state.rams.size || state.rams.has(product.ram);
  const storageOk = !state.storages.size || state.storages.has(product.storage);
  const videoOk = !state.videos.size || state.videos.has(productVideoCard(product));
  const resolutionOk = !state.resolutions.size || state.resolutions.has(productResolution(product));
  const screenOk = !state.screens.size || state.screens.has(productScreenSize(product));

  return priceOk && searchOk && brandOk && cpuOk && ramOk && storageOk && videoOk && resolutionOk && screenOk;
}

function sortProducts(items) {
  const sorted = [...items];
  if (state.sort === "priceAsc") sorted.sort((a, b) => pen(a.priceUsd) - pen(b.priceUsd));
  if (state.sort === "priceDesc") sorted.sort((a, b) => pen(b.priceUsd) - pen(a.priceUsd));
  if (state.sort === "discountDesc") sorted.sort((a, b) => b.discountUsd - a.discountUsd);
  return sorted;
}

function renderProducts() {
  const filtered = sortProducts(products.filter(productMatches));
  const activeFilters = [
    state.search && `búsqueda "${state.search}"`,
    state.brands.size && `${state.brands.size} marca(s)`,
    state.cpus.size && `${state.cpus.size} CPU`,
    state.rams.size && `${state.rams.size} RAM`,
    state.storages.size && `${state.storages.size} almacenamiento(s)`,
    state.videos.size && `${state.videos.size} tarjeta(s) de video`,
    state.resolutions.size && `${state.resolutions.size} resolucion(es)`,
    state.screens.size && `${state.screens.size} pantalla(s)`,
    `hasta ${formatPen(state.maxPrice)}`,
  ].filter(Boolean);

  activeSummary.textContent = `${filtered.length} producto(s) visibles. Filtros: ${activeFilters.join(", ")}.`;

  if (!filtered.length) {
    productGrid.innerHTML = `
      <div class="no-results">
        <h3>No encontramos laptops con esos filtros</h3>
        <p>Prueba ampliar el precio máximo o quitar alguna marca seleccionada.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map(productCard).join("");
}

function renderAllFilters() {
  state.brands.clear();
  state.cpus.clear();
  state.rams.clear();
  state.storages.clear();
  state.videos.clear();
  state.resolutions.clear();
  state.screens.clear();
  renderFilterList(brandFilters, uniqueValues("brand"), "brand", state.brands);
  renderFilterList(cpuFilters, uniqueValues("cpu"), "cpu", state.cpus);
  renderFilterList(ramFilters, uniqueValues("ram"), "ram", state.rams);
  renderFilterList(storageFilters, uniqueValues("storage"), "storage", state.storages);
  renderFilterList(videoFilters, uniqueValues("video"), "video", state.videos);
  renderFilterList(resolutionFilters, uniqueValues("resolution"), "resolution", state.resolutions);
  renderFilterList(screenFilters, uniqueValues("screen"), "screen", state.screens);
}

async function initializeCatalog() {
  await Promise.all([loadProductsFromApi(), loadPublicConfig()]);
  renderAllFilters();
  renderProducts();
}

function productCard(product) {
  const salePen = pen(product.priceUsd);
  const oldPen = pen(product.priceUsd + product.discountUsd);
  const discount = product.discountUsd > 0 ? `<span class="discount">-$ ${product.discountUsd.toFixed(2)}</span>` : "";
  const oldPrice = product.discountUsd > 0 ? `<div class="old-price">${formatPen(oldPen)}</div>` : "";

  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>

      <div class="brand-row">
        <span>${product.brand}</span>
        <span>${product.cpu}</span>
      </div>

      <div class="product-code">
        <span>CÓD: ${product.code}</span>
        <span>STOCK: ${product.stock > 10 ? "10+" : product.stock}</span>
      </div>

      <h3 class="product-name">${product.name}</h3>

      <div class="price-block">
        ${oldPrice}
        <div class="price-row">
          <strong class="price">${formatPen(salePen)}</strong>
          ${discount}
        </div>
        <p class="usd-price">o ${formatUsd(product.priceUsd)}</p>
      </div>

      <div class="benefits">
        <div class="benefit">
          <span aria-hidden="true">▣</span>
          <span>Recoge <strong>GRATIS</strong> en tienda</span>
        </div>
        <div class="benefit">
          <span aria-hidden="true">▱</span>
          <span class="delivery-chip">Delivery en 24 horas a tu domicilio</span>
        </div>
      </div>
    </article>
  `;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.search = searchInput.value.trim();
  renderProducts();
});

searchInput.addEventListener("input", () => {
  state.search = searchInput.value.trim();
  renderProducts();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderProducts();
});

priceRange.addEventListener("input", () => {
  state.maxPrice = Number(priceRange.value);
  renderProducts();
});

function syncFilterToggleState() {
  const collapsesOnThisViewport = window.matchMedia("(max-width: 900px)").matches;
  const isOpen = !collapsesOnThisViewport || filtersPanel.classList.contains("is-visible");
  categoryButton?.setAttribute("aria-expanded", String(isOpen));
  mobileFilterButton?.setAttribute("aria-expanded", String(isOpen));
}

function focusCategoryFilters() {
  filtersPanel.classList.add("is-visible", "is-highlighted");
  syncFilterToggleState();
  filtersPanel.focus({ preventScroll: true });
  filtersPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => filtersPanel.classList.remove("is-highlighted"), 1100);
}

categoryButton?.addEventListener("click", focusCategoryFilters);
window.addEventListener("resize", syncFilterToggleState);
syncFilterToggleState();

mobileFilterButton.addEventListener("click", () => {
  filtersPanel.classList.toggle("is-visible");
  syncFilterToggleState();
});

document.querySelectorAll(".filter-heading").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".filter-group");
    if (group?.querySelector(".filter-body")) {
      group.classList.toggle("is-open");
    }
  });
});

document.querySelectorAll(".filter-search").forEach((input) => {
  input.addEventListener("input", () => {
    const list = input.closest(".filter-body")?.querySelector(".check-list");
    if (!list) return;
    const query = normalize(input.value);
    list.querySelectorAll(".check-item").forEach((item) => {
      item.hidden = query && !normalize(item.textContent).includes(query);
    });
  });
});

function addMerlyMessage(type, content) {
  const message = document.createElement("div");
  message.className = `merly-message ${type}`;

  if (type === "user") {
    message.textContent = content;
  } else {
    message.innerHTML = `<strong>Merly</strong>${content}`;
  }

  merlyMessages.appendChild(message);
  merlyMessages.scrollTop = merlyMessages.scrollHeight;
  return message;
}

function setMerlyThinking(isThinking) {
  merlyIsThinking = isThinking;
  merlyInput.disabled = isThinking;
  merlyForm.querySelector("button").disabled = isThinking;
  merlyOptions.querySelectorAll("button").forEach((button) => {
    button.disabled = isThinking;
  });
}

function showMerlyLoading() {
  return addMerlyMessage(
    "bot is-loading",
    '<span class="typing-dots" aria-label="Merly está escribiendo"><i></i><i></i><i></i></span>'
  );
}

function removeMerlyLoading(message) {
  if (message && message.parentNode) {
    message.remove();
  }
}

function renderMerlyOptions(options, handler = answerMerly) {
  merlyOptions.innerHTML = "";
  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "merly-chip";
    button.textContent = option;
    button.addEventListener("click", () => handler(option));
    merlyOptions.appendChild(button);
  });
}

function startMerly() {
  merlyInput.disabled = false;
  merlyForm.querySelector("button").disabled = false;
  merlyInput.placeholder = "Ejemplo: laptop para estudiar y programar con S/ 2500";
  addMerlyMessage(
    "bot",
    "Hola, soy Merly. Cuéntame qué necesitas: presupuesto, uso principal, marca preferida o si quieres buena batería. Iré actualizando tu perfil con cada mensaje."
  );
  renderMerlyOptions([
    "Tengo S/ 2500 para estudiar",
    "Quiero programar y buena batería",
    "Prefiero Lenovo",
    "Necesito gráfica dedicada",
  ]);
}

function resetProfile() {
  PERFIL_USUARIO = { ...PERFIL_USUARIO_INICIAL, uso_principal: [] };
  MERLY_SALE = { ...MERLY_SALE_INITIAL, recommendations: [] };
}

function parseBudget(value) {
  const raw = String(value || "");
  const budgets = [...raw.matchAll(/\d[\d.,]*/g)]
    .filter((match) => {
      const before = raw[match.index - 1] || "";
      const after = raw[match.index + match[0].length] || "";
      return !/[a-z]/i.test(before) && !/[a-z]/i.test(after);
    })
    .map((match) => Number(match[0].replace(/[^\d]/g, "")))
    .filter((number) => number >= 1000 && number <= 50000);
  if (!budgets.length) return null;

  const text = normalize(raw);
  const hasMoneyContext = /(presupuesto|soles|aprox|hasta|maximo|tengo|cuento con|dispongo|invertir)/.test(text) || raw.toLowerCase().includes("s/");
  const isBareAmount = /^(?:aprox(?:imadamente)?\s+)?(?:s\s+)?\d[\d\s.,]*(?:\s+soles)?$/.test(text);
  const mentionsLaptop = /\b(laptop|computadora|notebook)\b/.test(text);
  return hasMoneyContext || isBareAmount || mentionsLaptop ? budgets[budgets.length - 1] : null;
}

function addUniqueUse(use) {
  if (!PERFIL_USUARIO.uso_principal.includes(use)) {
    PERFIL_USUARIO.uso_principal.push(use);
  }
}

function detectUses(message) {
  const text = normalize(message);
  usePatterns.forEach((pattern) => {
    if (pattern.words.some((word) => text.includes(normalize(word)))) {
      addUniqueUse(pattern.value);
    }
  });
}

function detectBrand(message) {
  const text = normalize(message);
  if (text.includes("indiferente") || text.includes("cualquier marca") || text.includes("sin marca")) {
    PERFIL_USUARIO.marca_preferida = null;
    return;
  }

  const catalogBrands = [...new Set([...knownBrands, ...uniqueValues("brand")])];
  const brand = catalogBrands.find((item) => text.includes(normalize(item)));

  if (brand) {
    PERFIL_USUARIO.marca_preferida = brand;
  } else if (text.includes("marca")) {
    PERFIL_USUARIO.marca_preferida = "otra";
  }
}

function detectProcessor(message) {
  const text = normalize(message);
  const processors = [
    ["core ultra 7", "Intel Core Ultra 7"],
    ["core ultra 5", "Intel Core Ultra 5"],
    ["core i7", "Intel Core i7"],
    ["i7", "Intel Core i7"],
    ["core i5", "Intel Core i5"],
    ["i5", "Intel Core i5"],
    ["core i3", "Intel Core i3"],
    ["i3", "Intel Core i3"],
    ["ryzen 7", "AMD Ryzen 7"],
    ["ryzen ai 7", "AMD Ryzen AI 7"],
    ["ryzen 5", "AMD Ryzen 5"],
  ];
  const found = processors.find(([keyword]) => text.includes(keyword));
  if (found) PERFIL_USUARIO.procesador = found[1];
}

function detectRam(message) {
  const text = normalize(message);
  const match = text.match(/\b(8|12|16|24|32)\s*gb\b/);
  if (match) PERFIL_USUARIO.ram = `${match[1]} GB`;
}

function detectStorage(message) {
  const text = normalize(message);
  if (text.includes("1tb") || text.includes("1 tb")) PERFIL_USUARIO.almacenamiento = "SSD 1 TB";
  if (text.includes("512gb") || text.includes("512 gb")) PERFIL_USUARIO.almacenamiento = "SSD 512 GB";
  if (text.includes("256gb") || text.includes("256 gb")) PERFIL_USUARIO.almacenamiento = "SSD 256 GB";
}

function detectGpuBatteryWeightAndScreen(message) {
  const text = normalize(message);

  if (text.includes("no necesito grafica") || text.includes("sin grafica") || text.includes("integrada")) {
    PERFIL_USUARIO.tarjeta_grafica = false;
  } else if (text.includes("grafica") || text.includes("rtx") || text.includes("gaming") || text.includes("render")) {
    PERFIL_USUARIO.tarjeta_grafica = true;
  }

  if (text.includes("bateria") || text.includes("autonomia") || text.includes("dure bastante")) {
    PERFIL_USUARIO.bateria = "buena duración";
  }

  if (text.includes("liviana") || text.includes("ligera") || text.includes("poco peso") || text.includes("transportar")) {
    PERFIL_USUARIO.peso = "liviana";
  }

  const screenMatch = text.match(/\b(13|14|15\.6|15,6|16|17)\b/);
  if (screenMatch && (text.includes("pantalla") || text.includes("pulg"))) {
    PERFIL_USUARIO.pantalla = `${screenMatch[1].replace(",", ".")} pulgadas`;
  } else if (text.includes("pantalla grande")) {
    PERFIL_USUARIO.pantalla = "15.6 a 16 pulgadas";
  } else if (text.includes("pantalla pequena") || text.includes("pantalla pequeña")) {
    PERFIL_USUARIO.pantalla = "13 a 14 pulgadas";
  }
}

function inferProfileSpecs() {
  const uses = PERFIL_USUARIO.uso_principal;
  const needsHigh = uses.some((use) =>
    ["videojuegos", "arquitectura", "edición de video", "diseño gráfico"].includes(use)
  );
  const needsMedium = uses.some((use) => ["programación", "estudios"].includes(use));

  if (needsHigh) {
    PERFIL_USUARIO.nivel_rendimiento = "alto";
  } else if (needsMedium && PERFIL_USUARIO.nivel_rendimiento !== "alto") {
    PERFIL_USUARIO.nivel_rendimiento = "medio";
  } else if (!PERFIL_USUARIO.nivel_rendimiento) {
    PERFIL_USUARIO.nivel_rendimiento = "básico";
  }

  if (PERFIL_USUARIO.nivel_rendimiento === "alto") {
    PERFIL_USUARIO.procesador = "Intel Core i7, Core Ultra 7 o AMD Ryzen 7";
  } else if (!PERFIL_USUARIO.procesador && PERFIL_USUARIO.nivel_rendimiento === "medio") {
    PERFIL_USUARIO.procesador = "Intel Core i5 o AMD Ryzen 5";
  } else if (!PERFIL_USUARIO.procesador) {
    PERFIL_USUARIO.procesador = "Intel Core i3, Core i5 básico o Ryzen 3";
  }

  if (PERFIL_USUARIO.nivel_rendimiento === "alto" && (!PERFIL_USUARIO.ram || PERFIL_USUARIO.ram === "16 GB")) {
    PERFIL_USUARIO.ram = "16 GB mínimo, ideal 32 GB";
  } else if (!PERFIL_USUARIO.ram) {
    PERFIL_USUARIO.ram = "16 GB";
  }

  if (PERFIL_USUARIO.nivel_rendimiento === "alto" && (!PERFIL_USUARIO.almacenamiento || PERFIL_USUARIO.almacenamiento === "SSD 512 GB")) {
    PERFIL_USUARIO.almacenamiento = "SSD 1 TB";
  } else if (!PERFIL_USUARIO.almacenamiento) {
    PERFIL_USUARIO.almacenamiento = "SSD 512 GB";
  }

  if (PERFIL_USUARIO.tarjeta_grafica === null && needsHigh) {
    PERFIL_USUARIO.tarjeta_grafica = true;
  }
}

function updateUserProfile(message) {
  const budget = parseBudget(message);
  const text = normalize(message);

  if (budget) PERFIL_USUARIO.presupuesto = budget;
  if (text.includes("rendimiento alto")) PERFIL_USUARIO.nivel_rendimiento = "alto";
  if (text.includes("rendimiento medio")) PERFIL_USUARIO.nivel_rendimiento = "medio";
  if (text.includes("basico") || text.includes("básico")) PERFIL_USUARIO.nivel_rendimiento = "básico";

  detectUses(message);
  detectBrand(message);
  detectProcessor(message);
  detectRam(message);
  detectStorage(message);
  detectGpuBatteryWeightAndScreen(message);
  inferProfileSpecs();
}

function profileLine() {
  const profile = PERFIL_USUARIO;
  return [
    profile.presupuesto ? `presupuesto ${formatPen(profile.presupuesto)}` : null,
    profile.uso_principal.length ? `uso ${profile.uso_principal.join(" y ")}` : null,
    profile.marca_preferida ? `marca ${profile.marca_preferida}` : null,
    profile.nivel_rendimiento ? `rendimiento ${profile.nivel_rendimiento}` : null,
    profile.procesador ? `procesador sugerido ${profile.procesador}` : null,
    profile.ram ? `RAM ${profile.ram}` : null,
    profile.almacenamiento ? `almacenamiento ${profile.almacenamiento}` : null,
    profile.bateria ? "buena batería" : null,
    profile.peso ? "laptop liviana" : null,
    profile.tarjeta_grafica === true ? "gráfica dedicada" : null,
  ]
    .filter(Boolean)
    .join(", ");
}

function nextMissingQuestion() {
  if (!PERFIL_USUARIO.presupuesto) return "¿Cuál es tu presupuesto máximo en soles?";
  if (!PERFIL_USUARIO.uso_principal.length) {
    return "¿Para qué usarás principalmente la laptop: estudios, programación, diseño, arquitectura, videojuegos, oficina, edición de video o uso general?";
  }
  return "";
}

function productRamNumber(product) {
  const match = product.ram.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function productStorageNumber(product) {
  const text = normalize(product.storage);
  if (text.includes("1tb")) return 1024;
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function productHasDedicatedGpu(product) {
  return normalize(product.name).includes("rtx");
}

function productMatchesUse(product) {
  const text = normalize(`${product.name} ${product.cpu} ${product.ram} ${product.storage}`);
  const uses = PERFIL_USUARIO.uso_principal;
  let score = 0;

  if (uses.includes("videojuegos")) score += text.includes("gaming") || text.includes("rtx") ? 28 : 4;
  if (uses.includes("arquitectura")) score += text.includes("rtx") || text.includes("i7") || text.includes("ryzen 7") ? 26 : 6;
  if (uses.includes("edición de video")) score += text.includes("rtx") || productRamNumber(product) >= 16 ? 24 : 6;
  if (uses.includes("diseño gráfico")) score += text.includes("rtx") || productRamNumber(product) >= 16 ? 22 : 8;
  if (uses.includes("programación")) score += productRamNumber(product) >= 16 || text.includes("i7") || text.includes("ryzen 7") ? 22 : 10;
  if (uses.includes("estudios")) score += product.priceUsd <= 1000 || productRamNumber(product) >= 16 ? 18 : 8;
  if (uses.includes("oficina")) score += product.priceUsd <= 850 && !productHasDedicatedGpu(product) ? 18 : 8;
  if (uses.includes("uso general")) score += product.priceUsd <= 850 ? 18 : 8;

  return score || 8;
}

function profileScore(product) {
  const price = pen(product.priceUsd);
  const budget = PERFIL_USUARIO.presupuesto || 4500;
  const underBudget = price <= budget;
  const priceScore = underBudget ? 34 : Math.max(0, 34 - ((price - budget) / budget) * 42);
  const brandScore = PERFIL_USUARIO.marca_preferida
    ? product.brand === PERFIL_USUARIO.marca_preferida
      ? 18
      : 0
    : 8;
  const gpuScore =
    PERFIL_USUARIO.tarjeta_grafica === true
      ? productHasDedicatedGpu(product)
        ? 18
        : -14
      : productHasDedicatedGpu(product)
        ? 2
        : 8;
  const ramScore = productRamNumber(product) >= 16 ? 12 : 4;
  const storageScore = productStorageNumber(product) >= 512 ? 10 : 3;
  const mobilityScore = PERFIL_USUARIO.peso && normalize(product.name).includes("gaming") ? -6 : 4;
  const batteryScore = PERFIL_USUARIO.bateria && productHasDedicatedGpu(product) ? -4 : 4;

  return {
    ...product,
    merlyScore: Math.round(priceScore + productMatchesUse(product) + brandScore + gpuScore + ramScore + storageScore + mobilityScore + batteryScore),
    underBudget,
  };
}

function recommendationReason(product) {
  const reasons = [];
  if (product.underBudget) reasons.push("se ajusta a tu presupuesto");
  if (PERFIL_USUARIO.marca_preferida && product.brand === PERFIL_USUARIO.marca_preferida) {
    reasons.push(`coincide con la marca ${product.brand}`);
  }
  if (productRamNumber(product) >= 16) reasons.push("tiene buena memoria RAM");
  if (productStorageNumber(product) >= 512) reasons.push("incluye almacenamiento SSD adecuado");
  if (PERFIL_USUARIO.tarjeta_grafica && productHasDedicatedGpu(product)) reasons.push("tiene tarjeta gráfica dedicada");
  return reasons.length ? reasons.join(", ") : "es la opción más cercana dentro del catálogo";
}

function buildRecommendations() {
  let recommendations = products
    .map(profileScore)
    .sort((a, b) => b.merlyScore - a.merlyScore)
    .slice(0, 3);

  if (!recommendations.some((product) => product.underBudget)) {
    recommendations = products
      .map(profileScore)
      .sort((a, b) => pen(a.priceUsd) - pen(b.priceUsd))
      .slice(0, 3);
  }

  return recommendations;
}

function recommendationCards(recommendations) {
  return recommendations
    .map((product) => {
      const budgetNote = product.underBudget ? "" : " Está por encima del presupuesto, pero es la opción más cercana.";
      return `
        <div class="merly-reco-card">
          <b>${product.brand} - ${product.name.split(",")[0]}</b>
          <span>${formatPen(pen(product.priceUsd))} | ${product.cpu} | ${product.ram}</span>
          <span>La recomiendo porque ${recommendationReason(product)}.${budgetNote}</span>
        </div>
      `;
    })
    .join("");
}

async function saveMerlyLearning(message, recommendations = [], options = {}) {
  if (window.location.protocol === "file:") return;

  const profile = options.perfil || PERFIL_USUARIO;
  const payload = {
    mensaje: message,
    presupuesto: profile.presupuesto,
    uso_principal: profile.uso_principal.join(", "),
    marca_preferida: profile.marca_preferida,
    tipo_mensaje: options.tipoMensaje || null,
    respuesta_merly: options.respuestaMerly || "",
    perfil: profile,
    recomendaciones: recommendations.map((product) => ({
      sku: product.sku,
      brand: product.brand,
      name: product.name,
      score: product.merlyScore,
      priceUsd: product.priceUsd,
    })),
  };

  try {
    await fetch("/api/consultas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.warn("No se pudo guardar el aprendizaje de Merly.", error);
  }
}

async function askMerlyNlp(message, messageType) {
  if (window.location.protocol === "file:") return null;

  try {
    const response = await fetch("/api/merly/responder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mensaje: message,
        tipoMensaje: messageType,
        perfil: PERFIL_USUARIO,
        ultimaRespuesta: merlyLastBotResponse,
      }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn("No se pudo consultar el motor NLP de Merly.", error);
    return null;
  }
}

function answerMerly(value) {
  const cleanValue = value.trim();
  if (!cleanValue || merlyIsThinking) return;

  if (normalize(cleanValue).includes("nueva consulta") || normalize(cleanValue).includes("reiniciar")) {
    saveMerlyLearning(cleanValue, [], {
      tipoMensaje: "reinicio",
      respuestaMerly: "Nueva consulta iniciada.",
    });
    restartMerly();
    return;
  }

  addMerlyMessage("user", cleanValue);
  updateUserProfile(cleanValue);
  merlyInput.value = "";

  const missingQuestion = nextMissingQuestion();
  if (missingQuestion) {
    addMerlyMessage("bot", `He actualizado tu perfil${profileLine() ? `: ${profileLine()}` : ""}. ${missingQuestion}`);
    renderMerlyOptions(["S/ 2500", "S/ 3500", "Estudios", "Programación", "Gaming"]);
    return;
  }

  const recommendations = buildRecommendations();
  saveMerlyLearning(cleanValue, recommendations);
  addMerlyMessage(
    "bot",
    `Perfecto. He actualizado tu perfil: ${profileLine()}. Te recomendaría estas opciones:<div class="merly-reco">${recommendationCards(recommendations)}</div><br>Según tus necesidades, presupuesto y preferencias, esta laptop es una buena opción para ti porque se ajusta al uso que le darás y ofrece un equilibrio adecuado entre rendimiento, almacenamiento y precio.`
  );
  renderMerlyOptions(["Prefiero Lenovo", "Buena batería", "Laptop liviana", "Nueva consulta"]);
}

function restartMerly() {
  resetProfile();
  merlyMessages.innerHTML = "";
  startMerly();
}

function openMerlyChat() {
  merlyChat.hidden = false;
  merlyWidget.classList.add("is-open");
  if (!merlyMessages.children.length) startMerly();
  window.setTimeout(() => merlyInput.focus(), 80);
}

function closeMerlyChat() {
  merlyChat.hidden = true;
  merlyWidget.classList.remove("is-open");
}

// Motor conversacional final de Merly: recomienda laptops y consulta conocimiento NLP guardado en SQL Server.
function addMerlyMessage(type, content) {
  if (type !== "user" && !String(type).includes("is-loading")) {
    merlyLastBotResponse = content;
  }
  const message = document.createElement("div");
  message.className = `merly-message ${type}`;

  if (type === "user") {
    message.textContent = content;
  } else {
    message.innerHTML = `<strong>Merly ❤️</strong>${content}`;
  }

  merlyMessages.appendChild(message);
  merlyMessages.scrollTop = merlyMessages.scrollHeight;
  return message;
}

function resetProfile() {
  PERFIL_USUARIO = { ...PERFIL_USUARIO_INICIAL, uso_principal: [] };
  MERLY_SALE = { ...MERLY_SALE_INITIAL, recommendations: [] };
}

function startMerly() {
  merlyInput.disabled = false;
  merlyForm.querySelector("button").disabled = false;
  merlyInput.placeholder = "Ejemplo: quiero una laptop para estudiar";
  addMerlyMessage(
    "bot",
    "Hola, soy Merly ❤️. Con gusto te ayudo a elegir una laptop según el uso que le darás y tu presupuesto."
  );
  renderMerlyOptions(["Para estudiar", "Para trabajar", "Para programar", "Para gaming", "Comparar laptops", "Consultar pedido"]);
}

function isGreetingOnly(message) {
  const text = normalize(message).replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
  const greetings = [
    "hola",
    "holaa",
    "hola merly",
    "hola que tal",
    "hola merly que tal",
    "que tal",
    "buenas",
    "buenas merly",
    "buenos dias",
    "buenas tardes",
    "buenas noches",
    "como estas",
    "hola como estas",
    "hola merly como estas",
  ];

  return greetings.includes(text);
}

function parseBudget(value) {
  const raw = String(value || "");
  const budgets = [...raw.matchAll(/\d[\d.,]*/g)]
    .filter((match) => {
      const before = raw[match.index - 1] || "";
      const after = raw[match.index + match[0].length] || "";
      return !/[a-z]/i.test(before) && !/[a-z]/i.test(after);
    })
    .map((match) => Number(match[0].replace(/[^\d]/g, "")))
    .filter((number) => number >= 1000 && number <= 50000);
  if (!budgets.length) return null;

  const text = normalize(raw);
  const hasMoneyContext = /(presupuesto|soles|aprox|hasta|maximo|tengo|cuento con|dispongo|invertir)/.test(text) || raw.toLowerCase().includes("s/");
  const isBareAmount = /^(?:aprox(?:imadamente)?\s+)?(?:s\s+)?\d[\d\s.,]*(?:\s+soles)?$/.test(text);
  const mentionsLaptop = /\b(laptop|computadora|notebook)\b/.test(text);
  return hasMoneyContext || isBareAmount || mentionsLaptop ? budgets[budgets.length - 1] : null;
}

function extractExplicitProfile(message) {
  const text = normalize(message);
  const extracted = {
    presupuesto: parseBudget(message),
    uso_principal: [],
    marca_preferida: null,
    marca_no_disponible: null,
    procesador_deseado: null,
    ram_deseada: null,
    almacenamiento_deseado: null,
    tarjeta_grafica: null,
    bateria: null,
    peso: null,
    pantalla: null,
    observaciones: null,
  };

  usePatterns.forEach((pattern) => {
    if (pattern.words.some((word) => text.includes(normalize(word)))) {
      extracted.uso_principal.push(pattern.value);
    }
  });

  const unsupportedBrand = detectUnsupportedBrand(message);
  const brand = findCatalogBrand(message);
  if (unsupportedBrand) {
    extracted.marca_no_disponible = unsupportedBrand;
  } else if (brand) {
    extracted.marca_preferida = brand;
  }
  if (text.includes("indiferente") || text.includes("cualquier marca") || text.includes("sin marca")) {
    extracted.marca_preferida = "";
    extracted.marca_no_disponible = null;
  }

  const processors = [
    ["core ultra 7", "Intel Core Ultra 7"],
    ["core ultra 5", "Intel Core Ultra 5"],
    ["core i7", "Intel Core i7"],
    ["i7", "Intel Core i7"],
    ["core i5", "Intel Core i5"],
    ["i5", "Intel Core i5"],
    ["core i3", "Intel Core i3"],
    ["i3", "Intel Core i3"],
    ["ryzen ai 7", "AMD Ryzen AI 7"],
    ["ryzen 7", "AMD Ryzen 7"],
    ["ryzen 5", "AMD Ryzen 5"],
  ];
  const processor = processors.find(([keyword]) => text.includes(keyword));
  if (processor) extracted.procesador_deseado = processor[1];

  const ram = text.match(/\b(8|12|16|24|32)\s*gb\b/);
  if (ram && text.includes("ram")) extracted.ram_deseada = `${ram[1]} GB`;

  if (text.includes("1tb") || text.includes("1 tb")) extracted.almacenamiento_deseado = "SSD 1 TB";
  if (text.includes("512gb") || text.includes("512 gb")) extracted.almacenamiento_deseado = "SSD 512 GB";
  if (text.includes("256gb") || text.includes("256 gb")) extracted.almacenamiento_deseado = "SSD 256 GB";

  if (text.includes("no necesito grafica") || text.includes("sin grafica dedicada")) {
    extracted.tarjeta_grafica = false;
  } else if (text.includes("grafica") || text.includes("gráfica") || text.includes("rtx") || text.includes("tarjeta de video")) {
    extracted.tarjeta_grafica = true;
  }

  if (text.includes("bateria") || text.includes("batería") || text.includes("autonomia") || text.includes("autonomía")) {
    extracted.bateria = "buena duración";
  }

  if (text.includes("liviana") || text.includes("ligera") || text.includes("poco peso") || text.includes("transportar")) {
    extracted.peso = "liviana";
  }

  const screen = text.match(/\b(13|14|15\.6|15,6|16|17)\b/);
  if (screen && (text.includes("pantalla") || text.includes("pulg"))) {
    extracted.pantalla = `${screen[1].replace(",", ".")} pulgadas`;
  } else if (text.includes("pantalla grande")) {
    extracted.pantalla = "pantalla grande";
  }

  if (text.includes("quiero") || text.includes("necesito") || text.includes("busco")) {
    extracted.observaciones = message;
  }

  return extracted;
}

function explicitFieldCount(data) {
  return [
    data.presupuesto,
    data.uso_principal.length,
    data.marca_preferida !== null,
    data.procesador_deseado,
    data.ram_deseada,
    data.almacenamiento_deseado,
    data.tarjeta_grafica !== null,
    data.bateria,
    data.peso,
    data.pantalla,
  ].filter(Boolean).length;
}

function classifyMessage(message, extracted) {
  const text = normalize(message);
  const count = explicitFieldCount(extracted);

  if (isGreetingOnly(message)) return "saludo";
  if (isNlpQuestion(message)) return "pregunta_nlp";
  if (extracted.marca_no_disponible) return "marca_no_disponible";
  if (/(podemos|quieres|vamos)\s+(salir|comer|cenar|pasear|tomar|vernos)/.test(text)) return "social_invitacion";
  if (text.includes("como estas") || text.includes("tu dia") || text.includes("como va")) return "social_estado";
  if (
    text.includes("cumpleanos") ||
    text.includes("cuando naciste") ||
    text.includes("cuantos anos tienes") ||
    text.includes("que edad tienes") ||
    text.includes("donde vives") ||
    text.includes("quien eres")
  ) {
    return "pregunta_personal";
  }
  if (text.includes("gracias") || text.includes("muchas gracias")) return "agradecimiento";
  if (text.includes("como van las recomendaciones") || text.includes("recomendaciones") || text.includes("que recomiendas")) {
    return "pregunta_recomendaciones";
  }
  if (text.includes("precio") || text.includes("cuesta") || text.includes("barata") || text.includes("economica")) return "pregunta_precio";
  if (text.includes("stock") || text.includes("disponible") || text.includes("hay")) return "pregunta_stock";
  if (text.includes("marca") || extracted.marca_preferida !== null) {
    return "pregunta_marca";
  }
  if (count >= 2) return "detallada";
  if (count === 1) return "parcial";
  if (text.includes("laptop") || text.includes("computadora") || text.includes("notebook")) return "general";
  return "fuera_contexto";
}

function updateUserProfile(message) {
  const extracted = extractExplicitProfile(message);

  if (extracted.presupuesto) PERFIL_USUARIO.presupuesto = extracted.presupuesto;
  extracted.uso_principal.forEach((use) => {
    if (!PERFIL_USUARIO.uso_principal.includes(use)) PERFIL_USUARIO.uso_principal.push(use);
  });
  if (extracted.marca_preferida !== null) PERFIL_USUARIO.marca_preferida = extracted.marca_preferida || null;
  if (extracted.procesador_deseado) PERFIL_USUARIO.procesador_deseado = extracted.procesador_deseado;
  if (extracted.ram_deseada) PERFIL_USUARIO.ram_deseada = extracted.ram_deseada;
  if (extracted.almacenamiento_deseado) PERFIL_USUARIO.almacenamiento_deseado = extracted.almacenamiento_deseado;
  if (extracted.tarjeta_grafica !== null) PERFIL_USUARIO.tarjeta_grafica = extracted.tarjeta_grafica;
  if (extracted.bateria) PERFIL_USUARIO.bateria = extracted.bateria;
  if (extracted.peso) PERFIL_USUARIO.peso = extracted.peso;
  if (extracted.pantalla) PERFIL_USUARIO.pantalla = extracted.pantalla;
  if (extracted.observaciones) PERFIL_USUARIO.observaciones = extracted.observaciones;

  return extracted;
}

function profileLine() {
  const profile = PERFIL_USUARIO;
  return [
    profile.presupuesto ? `presupuesto ${formatPen(profile.presupuesto)}` : null,
    profile.uso_principal.length ? `uso ${profile.uso_principal.join(" y ")}` : null,
    profile.marca_preferida ? `marca ${profile.marca_preferida}` : null,
    profile.procesador_deseado ? `procesador ${profile.procesador_deseado}` : null,
    profile.ram_deseada ? `RAM ${profile.ram_deseada}` : null,
    profile.almacenamiento_deseado ? `almacenamiento ${profile.almacenamiento_deseado}` : null,
    profile.tarjeta_grafica === true ? "gráfica dedicada" : null,
    profile.tarjeta_grafica === false ? "sin gráfica dedicada" : null,
    profile.bateria ? "buena batería" : null,
    profile.peso ? "laptop liviana" : null,
    profile.pantalla ? `pantalla ${profile.pantalla}` : null,
  ]
    .filter(Boolean)
    .join(", ");
}

function nextMissingQuestion() {
  if (!PERFIL_USUARIO.presupuesto && !PERFIL_USUARIO.uso_principal.length) {
    return "Para recomendarte mejor, dime tu presupuesto aproximado y el uso principal.";
  }
  if (!PERFIL_USUARIO.presupuesto) return "¿Cuál es tu presupuesto aproximado?";
  if (!PERFIL_USUARIO.uso_principal.length) return "¿Para qué uso necesitas la laptop?";
  return "";
}

function productRamNumber(product) {
  const match = product.ram.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function productStorageNumber(product) {
  const text = normalize(product.storage);
  if (text.includes("1tb")) return 1024;
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function productHasDedicatedGpu(product) {
  return normalize(product.name).includes("rtx");
}

function productMatchesUse(product) {
  const text = normalize(`${product.name} ${product.cpu} ${product.ram} ${product.storage}`);
  const uses = PERFIL_USUARIO.uso_principal;
  let score = 0;

  if (uses.includes("videojuegos")) score += text.includes("gaming") || text.includes("rtx") ? 24 : 2;
  if (uses.includes("arquitectura")) score += text.includes("rtx") || text.includes("i7") || text.includes("ryzen 7") ? 22 : 4;
  if (uses.includes("edición de video")) score += text.includes("rtx") || productRamNumber(product) >= 16 ? 22 : 4;
  if (uses.includes("diseño gráfico")) score += productRamNumber(product) >= 16 || text.includes("rtx") ? 20 : 6;
  if (uses.includes("programación")) score += productRamNumber(product) >= 16 || text.includes("i7") || text.includes("ryzen 7") ? 20 : 8;
  if (uses.includes("estudios")) score += product.priceUsd <= 1000 || productRamNumber(product) >= 8 ? 18 : 6;
  if (uses.includes("oficina")) score += product.priceUsd <= 850 && !productHasDedicatedGpu(product) ? 18 : 6;
  if (uses.includes("uso general")) score += product.priceUsd <= 850 ? 16 : 6;

  return score || 0;
}

function profileScore(product) {
  const price = pen(product.priceUsd);
  const budget = PERFIL_USUARIO.presupuesto;
  const underBudget = budget ? price <= budget : false;
  let score = 0;

  if (budget) score += underBudget ? 34 : Math.max(0, 24 - ((price - budget) / budget) * 32);
  score += productMatchesUse(product);
  if (PERFIL_USUARIO.marca_preferida) score += product.brand === PERFIL_USUARIO.marca_preferida ? 16 : -6;
  if (PERFIL_USUARIO.procesador_deseado) score += normalize(product.cpu).includes(normalize(PERFIL_USUARIO.procesador_deseado).replace("intel ", "").replace("amd ", "")) ? 12 : 0;
  if (PERFIL_USUARIO.ram_deseada) score += productRamNumber(product) >= Number(PERFIL_USUARIO.ram_deseada.match(/\d+/)?.[0] || 0) ? 10 : -4;
  if (PERFIL_USUARIO.almacenamiento_deseado) score += productStorageNumber(product) >= productStorageNumber({ storage: PERFIL_USUARIO.almacenamiento_deseado }) ? 8 : -4;
  if (PERFIL_USUARIO.tarjeta_grafica === true) score += productHasDedicatedGpu(product) ? 14 : -12;
  if (PERFIL_USUARIO.tarjeta_grafica === false) score += productHasDedicatedGpu(product) ? -4 : 8;
  if (PERFIL_USUARIO.peso && normalize(product.name).includes("gaming")) score -= 4;
  if (PERFIL_USUARIO.bateria && productHasDedicatedGpu(product)) score -= 3;

  return { ...product, merlyScore: Math.round(score), underBudget };
}

function recommendationReason(product) {
  const reasons = [];
  if (product.underBudget) reasons.push("se ajusta a tu presupuesto");
  if (PERFIL_USUARIO.marca_preferida && product.brand === PERFIL_USUARIO.marca_preferida) reasons.push(`coincide con ${product.brand}`);
  if (productRamNumber(product) >= 16) reasons.push("tiene buena memoria RAM");
  if (productStorageNumber(product) >= 512) reasons.push("incluye almacenamiento SSD");
  if (PERFIL_USUARIO.tarjeta_grafica && productHasDedicatedGpu(product)) reasons.push("tiene gráfica dedicada");
  return reasons.length ? reasons.join(", ") : "es la opción más cercana en el catálogo";
}

function buildRecommendations() {
  const scored = products.map(profileScore).sort((a, b) => b.merlyScore - a.merlyScore);
  const withinBudget = scored.filter((product) => product.underBudget);
  return (withinBudget.length ? withinBudget : scored).slice(0, 3);
}

function recommendationCards(recommendations) {
  return recommendations
    .map((product) => {
      const budgetNote = product.underBudget ? "" : " Está por encima del presupuesto, pero es una opción cercana.";
      return `
        <div class="merly-reco-card">
          <b>${product.brand} - ${product.name.split(",")[0]}</b>
          <span>${formatPen(pen(product.priceUsd))} | ${product.cpu} | ${product.ram}</span>
          <span>La recomiendo porque ${recommendationReason(product)}.${budgetNote}</span>
        </div>
      `;
    })
    .join("");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

function shortProductName(product) {
  return String(product?.name || "Laptop").split(",")[0].trim();
}

function canonicalProduct(product) {
  if (!product) return null;
  return products.find((item) => String(item.sku) === String(product.sku)) || product;
}

function findProductFromMessage(message) {
  const text = normalize(message);
  if (!text) return null;

  const directMatch = products.find((product) => {
    const sku = normalize(product.sku);
    const code = normalize(product.code);
    const name = normalize(shortProductName(product));
    return (sku && text.includes(sku)) || (code && text.includes(code)) || (text.length >= 14 && text.includes(name));
  });
  if (directMatch) return directMatch;

  const ignored = new Set(["laptop", "core", "intel", "amd", "ram", "ssd", "pantalla", "gaming"]);
  const messageTokens = new Set(text.split(/\s+/).filter((token) => token.length >= 3 && !ignored.has(token)));
  const ranked = products
    .map((product) => {
      const productTokens = new Set(normalize(`${product.brand} ${shortProductName(product)}`).split(/\s+/));
      const matches = [...messageTokens].filter((token) => productTokens.has(token));
      const score = matches.reduce((total, token) => total + (/\d/.test(token) ? 3 : 1), 0);
      return { product, score, matches };
    })
    .sort((a, b) => b.score - a.score);

  const best = ranked[0];
  const second = ranked[1];
  const hasModelToken = best?.matches.some((token) => /\d/.test(token));
  return best && best.score >= 5 && hasModelToken && best.score > (second?.score || 0) ? best.product : null;
}

function renderProductOptions(recommendations) {
  const uniqueProducts = recommendations
    .map(canonicalProduct)
    .filter((product, index, list) => product && list.findIndex((item) => item.sku === product.sku) === index)
    .slice(0, 5);

  MERLY_SALE.stage = "choose_product";
  MERLY_SALE.recommendations = uniqueProducts;
  merlyOptions.innerHTML = "";

  uniqueProducts.forEach((product) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "merly-product-option";

    const name = document.createElement("span");
    name.className = "merly-product-option-name";
    name.textContent = shortProductName(product);

    const price = document.createElement("span");
    price.className = "merly-product-option-price";
    price.textContent = formatPen(pen(product.priceUsd));

    button.append(name, price);
    button.addEventListener("click", () => beginProductConfirmation(product, true));
    merlyOptions.appendChild(button);
  });

  const restart = document.createElement("button");
  restart.type = "button";
  restart.className = "merly-chip";
  restart.textContent = "Nueva consulta";
  restart.addEventListener("click", () => answerMerly("Nueva consulta"));
  merlyOptions.appendChild(restart);
}

function productDetailsHtml(product) {
  const safeProduct = canonicalProduct(product);
  return `
    <div class="merly-product-detail">
      <img src="${escapeHtml(safeProduct.image)}" alt="${escapeHtml(shortProductName(safeProduct))}">
      <b>${escapeHtml(shortProductName(safeProduct))}</b>
      <dl>
        <div><dt>Precio</dt><dd>${formatPen(pen(safeProduct.priceUsd))}</dd></div>
        <div><dt>Código</dt><dd>${escapeHtml(safeProduct.code)}</dd></div>
        <div><dt>Procesador</dt><dd>${escapeHtml(safeProduct.cpu)}</dd></div>
        <div><dt>Memoria RAM</dt><dd>${escapeHtml(safeProduct.ram)}</dd></div>
        <div><dt>Almacenamiento</dt><dd>${escapeHtml(safeProduct.storage)}</dd></div>
        <div><dt>Tarjeta de video</dt><dd>${escapeHtml(productVideoCard(safeProduct))}</dd></div>
        <div><dt>Pantalla</dt><dd>${escapeHtml(productScreenSize(safeProduct))} ${escapeHtml(productResolution(safeProduct))}</dd></div>
        <div><dt>Stock</dt><dd>${Number(safeProduct.stock || 0)} unidad(es)</dd></div>
      </dl>
    </div>
  `;
}

function beginProductConfirmation(product, showUserChoice = false) {
  const selected = canonicalProduct(product);
  if (!selected) return;

  if (showUserChoice) addMerlyMessage("user", shortProductName(selected));
  MERLY_SALE.stage = "confirm_product";
  MERLY_SALE.selectedProduct = selected;
  merlyInput.placeholder = "Responde sí o no";
  addMerlyMessage(
    "bot",
    `Elegiste <b>${escapeHtml(shortProductName(selected))}</b> por <b>${formatPen(pen(selected.priceUsd))}</b>.<br>¿Este es el producto que quieres comprar?`
  );
  renderMerlyOptions(["Sí, quiero este producto", "No, ver otras opciones"], handleProductConfirmation);
}

function handleProductConfirmation(option, addUserReply = true) {
  const answer = normalize(option);
  if (addUserReply) addMerlyMessage("user", option);

  if (answer.includes("no") || answer.includes("otra") || answer.includes("cambiar")) {
    MERLY_SALE.stage = "choose_product";
    MERLY_SALE.selectedProduct = null;
    merlyInput.placeholder = "Elige otro producto o escribe una nueva búsqueda";
    addMerlyMessage("bot", "De acuerdo. Elige otra opción o escribe qué laptop estás buscando.");
    if (MERLY_SALE.recommendations.length) {
      renderProductOptions(MERLY_SALE.recommendations);
    } else {
      renderMerlyOptions(["La más barata", "Para estudiar", "Para programar", "Para gaming"]);
    }
    return;
  }

  if (answer.includes("si") || answer.includes("quiero") || answer.includes("confirm")) {
    const product = MERLY_SALE.selectedProduct;
    MERLY_SALE.stage = "customer_name";
    merlyInput.placeholder = "Escribe tu nombre completo";
    addMerlyMessage(
      "bot",
      `Perfecto. Esta es la información completa del producto:${productDetailsHtml(product)}<p class="merly-payment-question">Para reservarla, ¿cuál es tu nombre?</p>`
    );
    renderMerlyOptions(["Hablar con un vendedor"], () => openWhatsApp(product));
    saveMerlyLearning(option, [product], {
      tipoMensaje: "producto_confirmado",
      respuestaMerly: `Producto confirmado: ${shortProductName(product)}`,
    });
    return;
  }

  addMerlyMessage("bot", "Para continuar, confirma si deseas ese producto.");
  renderMerlyOptions(["Sí, quiero este producto", "No, ver otras opciones"], handleProductConfirmation);
}

function askDeliveryType() {
  MERLY_SALE.stage = "choose_delivery";
  merlyInput.placeholder = "Elige recojo o delivery";
  addMerlyMessage("bot", "¿Cómo deseas recibir tu laptop?");
  renderMerlyOptions(["Recojo en tienda", "Delivery"], handleDeliverySelection);
}

function handleDeliverySelection(option, addUserReply = true) {
  const answer = normalize(option);
  const deliveryType = answer.includes("delivery") || answer.includes("domicilio")
    ? "Delivery"
    : answer.includes("recojo") || answer.includes("tienda")
      ? "Recojo en tienda"
      : "";

  if (!deliveryType) {
    if (addUserReply) addMerlyMessage("user", option);
    addMerlyMessage("bot", "Selecciona recojo en tienda o delivery para continuar.");
    renderMerlyOptions(["Recojo en tienda", "Delivery"], handleDeliverySelection);
    return;
  }

  if (addUserReply) addMerlyMessage("user", deliveryType);
  MERLY_SALE.deliveryType = deliveryType;
  if (deliveryType === "Delivery") {
    MERLY_SALE.stage = "delivery_district";
    merlyInput.placeholder = "Escribe tu distrito";
    addMerlyMessage("bot", "¿En qué distrito se realizará la entrega?");
    renderMerlyOptions([]);
    return;
  }
  askPaymentMethod();
}

function askPaymentMethod() {
  MERLY_SALE.stage = "choose_payment";
  merlyInput.placeholder = "Elige un medio de pago";
  addMerlyMessage("bot", "¿Con qué medio de pago deseas continuar?");
  renderMerlyOptions(["Yape o Plin", "Tarjeta", "Transferencia bancaria", "Efectivo en tienda"], handlePaymentSelection);
}

async function createMerlyOrder() {
  const product = MERLY_SALE.selectedProduct;
  MERLY_SALE.stage = "creating_order";
  setMerlyThinking(true);
  const loadingMessage = showMerlyLoading();

  try {
    const response = await fetch("/api/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sku: product.sku,
        cliente: {
          nombre: MERLY_SALE.customerName,
          telefono: MERLY_SALE.customerPhone,
        },
        tipoEntrega: MERLY_SALE.deliveryType,
        distrito: MERLY_SALE.district || null,
        direccion: MERLY_SALE.address || null,
        medioPago: MERLY_SALE.paymentMethod,
      }),
    });
    const result = await response.json();
    removeMerlyLoading(loadingMessage);

    if (!response.ok || !result.ok) {
      MERLY_SALE.stage = "choose_payment";
      addMerlyMessage("bot", escapeHtml(result.error || "No pude crear el pedido. Inténtalo nuevamente."));
      renderMerlyOptions(["Yape o Plin", "Tarjeta", "Transferencia bancaria", "Efectivo en tienda"], handlePaymentSelection);
      return;
    }

    MERLY_SALE.stage = "completed";
    MERLY_SALE.order = result.pedido;
    merlyInput.placeholder = "Pedido creado. Puedes consultar su estado";
    const localProduct = products.find((item) => item.sku === product.sku);
    if (localProduct && localProduct.stock > 0) localProduct.stock -= 1;
    renderProducts();

    addMerlyMessage("bot", orderSummaryHtml(result.pedido, true));
    renderMerlyOptions(["Ver estado del pedido", "Hablar con un vendedor", "Comprar otra laptop"], handleCompletedOrderAction);
    saveMerlyLearning(MERLY_SALE.paymentMethod, [product], {
      tipoMensaje: "venta_finalizada",
      respuestaMerly: `Pedido ${result.pedido.codigo} creado para ${shortProductName(product)}`,
    });
  } catch (error) {
    removeMerlyLoading(loadingMessage);
    MERLY_SALE.stage = "choose_payment";
    addMerlyMessage("bot", "No pude comunicarme con el sistema de pedidos. Tu stock no fue descontado.");
    renderMerlyOptions(["Reintentar", "Hablar con un vendedor"], (value) => {
      if (normalize(value).includes("vendedor")) openWhatsApp(product);
      else createMerlyOrder();
    });
  } finally {
    setMerlyThinking(false);
  }
}

function handlePaymentSelection(option, addUserReply = true) {
  const answer = normalize(option);
  const methods = [
    { label: "Yape o Plin", terms: ["yape", "plin"] },
    { label: "Tarjeta", terms: ["tarjeta", "credito", "debito"] },
    { label: "Transferencia bancaria", terms: ["transferencia", "banco", "bancaria"] },
    { label: "Efectivo en tienda", terms: ["efectivo", "tienda"] },
  ];
  const method = methods.find((item) => item.terms.some((term) => answer.includes(term)));

  if (!method) {
    if (addUserReply) addMerlyMessage("user", option);
    addMerlyMessage("bot", "Selecciona uno de los medios de pago disponibles para finalizar.");
    renderMerlyOptions(methods.map((item) => item.label), handlePaymentSelection);
    return;
  }

  if (addUserReply) addMerlyMessage("user", method.label);
  MERLY_SALE.paymentMethod = method.label;
  createMerlyOrder();
}

function orderSummaryHtml(order, isNew = false) {
  const delivery = order.tipoEntrega === "Delivery"
    ? `${order.tipoEntrega}: ${order.distrito}, ${order.direccion}`
    : order.tipoEntrega;
  return `
    <div class="merly-order-summary">
      <b>${isNew ? "Pedido creado y stock reservado" : "Estado del pedido"}</b>
      <dl>
        <div><dt>Código</dt><dd>${escapeHtml(order.codigo)}</dd></div>
        <div><dt>Producto</dt><dd>${escapeHtml(order.producto)}</dd></div>
        <div><dt>Total</dt><dd>${formatPen(Number(order.total))}</dd></div>
        <div><dt>Entrega</dt><dd>${escapeHtml(delivery)}</dd></div>
        <div><dt>Pago</dt><dd>${escapeHtml(order.medioPago)}</dd></div>
        <div><dt>Estado</dt><dd>${escapeHtml(order.estado)}</dd></div>
      </dl>
    </div>
  `;
}

function openWhatsApp(product = MERLY_SALE.selectedProduct, order = MERLY_SALE.order) {
  const details = order
    ? `Necesito ayuda con el pedido ${order.codigo}: ${order.producto}.`
    : product
      ? `Necesito ayuda para comprar: ${shortProductName(product)}.`
      : "Necesito orientación para elegir una laptop.";
  const destination = merlyWhatsAppNumber ? `https://wa.me/${merlyWhatsAppNumber}` : "https://wa.me/";
  window.open(`${destination}?text=${encodeURIComponent(details)}`, "_blank", "noopener,noreferrer");
}

function handleCompletedOrderAction(option) {
  addMerlyMessage("user", option);
  const answer = normalize(option);
  if (answer.includes("estado")) {
    addMerlyMessage("bot", orderSummaryHtml(MERLY_SALE.order));
    renderMerlyOptions(["Hablar con un vendedor", "Comprar otra laptop"], handleCompletedOrderAction);
  } else if (answer.includes("vendedor")) {
    openWhatsApp(MERLY_SALE.selectedProduct, MERLY_SALE.order);
  } else {
    restartMerly();
  }
}

function beginOrderTracking(showMessage = true) {
  MERLY_SALE = { ...MERLY_SALE_INITIAL, recommendations: [], stage: "tracking_code" };
  merlyInput.placeholder = "Ejemplo: MER-20260701-A1B2";
  if (showMessage) addMerlyMessage("bot", "Escribe el código de tu pedido para consultar su estado.");
  renderMerlyOptions(["Hablar con un vendedor", "Nueva consulta"], (option) => {
    if (normalize(option).includes("vendedor")) openWhatsApp();
    else restartMerly();
  });
}

async function lookupOrder(code, addUserReply = false) {
  const normalizedCode = String(code || "").trim().toUpperCase();
  if (addUserReply) addMerlyMessage("user", normalizedCode);
  if (!/^MER-\d{8}-[A-F0-9]{4}$/.test(normalizedCode)) {
    addMerlyMessage("bot", "El código debe tener un formato como MER-20260701-A1B2.");
    beginOrderTracking(false);
    return;
  }

  setMerlyThinking(true);
  const loadingMessage = showMerlyLoading();
  try {
    const response = await fetch(`/api/pedidos/${encodeURIComponent(normalizedCode)}`, { cache: "no-store" });
    const result = await response.json();
    removeMerlyLoading(loadingMessage);
    if (!response.ok || !result.ok) {
      addMerlyMessage("bot", escapeHtml(result.error || "No encontré ese pedido."));
      beginOrderTracking(false);
      return;
    }
    MERLY_SALE.stage = "tracking_result";
    MERLY_SALE.order = result.pedido;
    addMerlyMessage("bot", orderSummaryHtml(result.pedido));
    renderMerlyOptions(["Hablar con un vendedor", "Consultar otro pedido", "Nueva consulta"], (option) => {
      const answer = normalize(option);
      if (answer.includes("vendedor")) openWhatsApp(null, result.pedido);
      else if (answer.includes("otro")) beginOrderTracking();
      else restartMerly();
    });
  } catch (error) {
    removeMerlyLoading(loadingMessage);
    addMerlyMessage("bot", "No pude consultar el pedido en este momento.");
    beginOrderTracking(false);
  } finally {
    setMerlyThinking(false);
  }
}

function comparisonHtml(items) {
  const compared = items.slice(0, 2).map(canonicalProduct);
  const rows = [
    ["Precio", (product) => formatPen(pen(product.priceUsd))],
    ["CPU", (product) => product.cpu],
    ["RAM", (product) => product.ram],
    ["Disco", (product) => product.storage],
    ["Video", productVideoCard],
    ["Stock", (product) => `${product.stock} unidad(es)`],
  ];
  return `
    <div class="merly-comparison">
      <table>
        <thead><tr><th>Detalle</th>${compared.map((product, index) => `<th>Opción ${index + 1}<small>${escapeHtml(shortProductName(product))}</small></th>`).join("")}</tr></thead>
        <tbody>${rows.map(([label, getter]) => `<tr><th>${label}</th>${compared.map((product) => `<td>${escapeHtml(getter(product))}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
  `;
}

function showComparison(items) {
  const compared = items.slice(0, 2).map(canonicalProduct).filter(Boolean);
  if (compared.length < 2) {
    addMerlyMessage("bot", "Necesito dos laptops para realizar la comparación.");
    renderMerlyOptions(["La más barata", "Para gaming", "Nueva consulta"]);
    return;
  }
  MERLY_SALE.recommendations = compared;
  addMerlyMessage("bot", `Comparación directa:${comparisonHtml(compared)}`);
  renderMerlyOptions(["Elegir opción 1", "Elegir opción 2", "Hablar con un vendedor"], (option) => {
    const answer = normalize(option);
    if (answer.includes("vendedor")) openWhatsApp();
    else beginProductConfirmation(compared[answer.includes("2") ? 1 : 0], true);
  });
}

function handleActiveSaleText(value) {
  const answer = normalize(value);
  if (answer.includes("nueva consulta") || answer === "reiniciar" || answer === "cancelar") return false;
  if (MERLY_SALE.stage === "confirm_product") {
    const isConfirmation =
      answer === "si" ||
      answer.startsWith("si ") ||
      answer === "no" ||
      answer.startsWith("no ") ||
      answer.includes("este producto") ||
      answer.includes("ver otras opciones") ||
      answer.includes("confirmo");
    if (!isConfirmation) return false;
    addMerlyMessage("user", value);
    handleProductConfirmation(value, false);
    return true;
  }
  if (MERLY_SALE.stage === "customer_name") {
    addMerlyMessage("user", value);
    if (!/^[a-záéíóúñü\s'.-]{2,80}$/i.test(value.trim())) {
      addMerlyMessage("bot", "Ingresa un nombre válido para registrar el pedido.");
      return true;
    }
    MERLY_SALE.customerName = value.trim();
    MERLY_SALE.stage = "customer_phone";
    merlyInput.placeholder = "Ejemplo: 987654321";
    addMerlyMessage("bot", `Gracias, ${escapeHtml(MERLY_SALE.customerName)}. ¿Cuál es tu número de teléfono?`);
    renderMerlyOptions([]);
    return true;
  }
  if (MERLY_SALE.stage === "customer_phone") {
    addMerlyMessage("user", value);
    const digits = value.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      addMerlyMessage("bot", "Ingresa un teléfono válido de 9 a 15 dígitos.");
      return true;
    }
    MERLY_SALE.customerPhone = digits;
    askDeliveryType();
    return true;
  }
  if (MERLY_SALE.stage === "choose_delivery") {
    const isDelivery = ["delivery", "domicilio", "recojo", "tienda"].some((term) => answer.includes(term));
    if (!isDelivery) return false;
    addMerlyMessage("user", value);
    handleDeliverySelection(value, false);
    return true;
  }
  if (MERLY_SALE.stage === "delivery_district") {
    addMerlyMessage("user", value);
    if (value.trim().length < 2) {
      addMerlyMessage("bot", "Escribe el nombre de tu distrito.");
      return true;
    }
    MERLY_SALE.district = value.trim();
    MERLY_SALE.stage = "delivery_address";
    merlyInput.placeholder = "Escribe la dirección de entrega";
    addMerlyMessage("bot", "Ahora escribe la dirección completa de entrega.");
    return true;
  }
  if (MERLY_SALE.stage === "delivery_address") {
    addMerlyMessage("user", value);
    if (value.trim().length < 5) {
      addMerlyMessage("bot", "Necesito una dirección más completa para el delivery.");
      return true;
    }
    MERLY_SALE.address = value.trim();
    askPaymentMethod();
    return true;
  }
  if (MERLY_SALE.stage === "choose_payment") {
    const isPayment = ["yape", "plin", "tarjeta", "credito", "debito", "transferencia", "banco", "efectivo", "tienda"]
      .some((term) => answer.includes(term));
    if (!isPayment) return false;
    addMerlyMessage("user", value);
    handlePaymentSelection(value, false);
    return true;
  }
  if (MERLY_SALE.stage === "tracking_code") {
    lookupOrder(value, true);
    return true;
  }
  return false;
}

function isNlpQuestion(message) {
  const text = normalize(message);
  const keywords = [
    "nlp",
    "natural language processing",
    "procesamiento de lenguaje natural",
    "lenguaje natural",
    "entity extraction",
    "extraccion de entidades",
    "entidades",
    "sentiment analysis",
    "analisis de sentimientos",
    "sentimientos",
    "raw language processing",
    "lenguaje crudo",
    "texto crudo",
    "topic classification",
    "clasificacion de temas",
    "relationship extraction",
    "extraccion de relaciones",
    "preprocesamiento",
    "normalizacion de texto",
    "tokenizacion",
    "tokens",
    "stopwords",
    "stop words",
    "lematizacion",
    "embeddings",
    "representaciones densas",
  ];

  return keywords.some((keyword) => text.includes(normalize(keyword)));
}

async function searchNlpKnowledge(message) {
  if (window.location.protocol === "file:") return [];

  try {
    const response = await fetch(`/api/nlp?q=${encodeURIComponent(message)}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn("No se pudo consultar el conocimiento NLP.", error);
    return [];
  }
}

function nlpKnowledgeCards(items) {
  if (!items.length) {
    return `
      <div class="merly-knowledge-card">
        <b>No encontré ese tema todavía</b>
        <span>Puedo ayudarte mejor con una consulta sobre laptops, precio, marca, RAM, almacenamiento o uso principal.</span>
      </div>
    `;
  }

  return items
    .map((item) => {
      const source = item.fuente ? `${escapeHtml(item.fuente)}${item.pagina ? `, pág. ${item.pagina}` : ""}` : "Base de conocimiento Merly";
      const example = item.ejemplo ? `<span><b>Ejemplo:</b> ${escapeHtml(item.ejemplo)}</span>` : "";
      return `
        <div class="merly-knowledge-card">
          <b>${escapeHtml(item.tema)}</b>
          <span>${escapeHtml(item.descripcion)}</span>
          ${example}
          <small>${source}</small>
        </div>
      `;
    })
    .join("");
}

function buildNlpResponse(items) {
  if (!items.length) {
    return "Todavía no tengo suficiente información sobre ese tema. Puedo ayudarte mejor si me preguntas por una laptop, marca, precio, memoria RAM, almacenamiento o uso principal.";
  }

  return `Sí. Te puedo explicar esto:<div class="merly-knowledge">${nlpKnowledgeCards(items)}</div>`;
}

function answerMerly(value) {
  const cleanValue = value.trim();
  if (!cleanValue || merlyIsThinking) return;

  if (handleActiveSaleText(cleanValue)) {
    merlyInput.value = "";
    merlyInput.focus();
    return;
  }

  addMerlyMessage("user", cleanValue);
  merlyInput.value = "";
  setMerlyThinking(true);
  const loadingMessage = showMerlyLoading();

  window.setTimeout(async () => {
    try {
      removeMerlyLoading(loadingMessage);
      await respondMerly(cleanValue);
    } finally {
      setMerlyThinking(false);
      merlyInput.focus();
    }
  }, MERLY_RESPONSE_DELAY);
}

async function respondMerly(cleanValue) {
  const extracted = extractExplicitProfile(cleanValue);
  const messageType = classifyMessage(cleanValue, extracted);

  const reply = (botResponse, options = ["Tengo S/ 2500", "Para estudiar", "Para programar", "Para gaming"], recommendations = []) => {
    addMerlyMessage("bot", botResponse);
    renderMerlyOptions(options);
    saveMerlyLearning(cleanValue, recommendations, {
      tipoMensaje: messageType,
      respuestaMerly: botResponse,
    });
  };

  if (normalize(cleanValue).includes("nueva consulta") || normalize(cleanValue).includes("reiniciar")) {
    saveMerlyLearning(cleanValue, [], {
      tipoMensaje: "reinicio",
      respuestaMerly: "Nueva consulta iniciada.",
    });
    restartMerly();
    return;
  }

  const orderCode = cleanValue.match(/MER-\d{8}-[A-F0-9]{4}/i)?.[0];
  if (orderCode) {
    await lookupOrder(orderCode);
    return;
  }

  if (/(consultar|seguir|rastrear|ver|estado).*(pedido)|seguimiento/i.test(normalize(cleanValue))) {
    beginOrderTracking();
    return;
  }

  const requestedProduct = findProductFromMessage(cleanValue);
  if (requestedProduct) {
    beginProductConfirmation(requestedProduct);
    saveMerlyLearning(cleanValue, [requestedProduct], {
      tipoMensaje: "producto_identificado",
      respuestaMerly: `Confirmación solicitada para ${shortProductName(requestedProduct)}`,
    });
    return;
  }

  updateUserProfile(cleanValue);

  const nlpResponse = await askMerlyNlp(cleanValue, messageType);
  if (nlpResponse?.ok && nlpResponse.respuesta) {
    const recommendations = Array.isArray(nlpResponse.recomendaciones) ? nlpResponse.recomendaciones : [];
    if (["social_invitacion", "pregunta_personal", "pregunta_rara"].includes(nlpResponse.tipoMensaje)) {
      MERLY_SALE = { ...MERLY_SALE_INITIAL, recommendations: [] };
    }
    if (nlpResponse.tipoMensaje === "pregunta_comparacion" && recommendations.length) {
      showComparison(recommendations);
    } else if (recommendations.length) {
      addMerlyMessage("bot", "Encontré estas opciones. Selecciona una para continuar:");
      renderProductOptions(recommendations);
    } else {
      addMerlyMessage("bot", nlpResponse.respuesta);
      if (nlpResponse.tipoMensaje === "pregunta_rara") {
        renderMerlyOptions(["Hablar con un vendedor", "Para estudiar", "Para trabajar", "Nueva consulta"], (option) => {
          if (normalize(option).includes("vendedor")) openWhatsApp();
          else answerMerly(option);
        });
      } else {
        renderMerlyOptions(nlpResponse.opciones?.length ? nlpResponse.opciones : ["Tengo S/ 2500", "Para estudiar", "Para programar", "Nueva consulta"]);
      }
    }
    saveMerlyLearning(cleanValue, recommendations, {
      tipoMensaje: nlpResponse.tipoMensaje || messageType,
      respuestaMerly: nlpResponse.respuesta,
    });
    return;
  }

  if (messageType === "pregunta_nlp") {
    const nlpItems = await searchNlpKnowledge(cleanValue);
    reply(
      buildNlpResponse(nlpItems),
      ["Para estudiar", "Para trabajar", "Para programar", "Para gaming"]
    );
    return;
  }

  if (messageType === "marca_no_disponible") {
    reply(
      `En el catálogo actual no tengo laptops ${extracted.marca_no_disponible}. Solo puedo darte información de las marcas que aparecen en la página: ${catalogBrandList()}.`,
      ["Ver marcas disponibles", "Tengo S/ 2500", "Para estudiar", "Nueva consulta"]
    );
    return;
  }

  if (messageType === "saludo") {
    const botResponse =
      "Hola, ¿qué tal? Soy Merly ❤️. Estoy lista para ayudarte cuando me digas qué tipo de laptop buscas.";
    reply(botResponse, ["Estudio", "Trabajo", "Programación", "Diseño", "Gaming"]);
    return;
  }

  if (messageType === "social_invitacion") {
    reply(
      "Me caes bien, pero soy tu asistente virtual de laptops ❤️. Mejor salgamos con una buena recomendación: dime tu presupuesto y para qué usarás la laptop.",
      ["Tengo S/ 2500", "Para estudiar", "Para programar", "Para gaming"]
    );
    return;
  }

  if (messageType === "social_estado") {
    reply(
      "Estoy bien y lista para ayudarte ❤️. Si me dices tu presupuesto y uso principal, puedo buscarte una laptop adecuada.",
      ["S/ 2500", "S/ 3500", "Estudio", "Programación"]
    );
    return;
  }

  if (messageType === "pregunta_personal") {
    reply(
      "Soy Merly ❤️, tu asistente virtual de laptops. No tengo cumpleaños como una persona, pero sí tengo una misión: ayudarte a elegir una laptop según tu presupuesto y uso.",
      ["Tengo S/ 2500", "Para estudiar", "Para programar", "Para gaming"]
    );
    return;
  }

  if (messageType === "agradecimiento") {
    reply(
      "Con gusto ❤️. Cuando quieras, puedo seguir ajustando la recomendación por presupuesto, marca, batería, peso o rendimiento.",
      ["Buena batería", "Laptop liviana", "Prefiero Lenovo", "Nueva consulta"]
    );
    return;
  }

  if (messageType === "fuera_contexto") {
    reply(
      "Puedo conversar un poquito, pero mi especialidad es recomendar laptops. Si quieres, dime qué necesitas: estudio, trabajo, diseño, programación o gaming.",
      ["Estudio", "Trabajo", "Diseño", "Gaming"]
    );
    return;
  }

  updateUserProfile(cleanValue);

  if (messageType === "pregunta_recomendaciones") {
    const missingQuestion = nextMissingQuestion();
    if (missingQuestion) {
      reply(
        `Todavía necesito un dato para recomendar bien. ${missingQuestion}`,
        ["Tengo S/ 2500", "Tengo S/ 3500", "Para estudiar", "Para programar"]
      );
      return;
    }
  }

  if (messageType === "pregunta_precio") {
    if (!PERFIL_USUARIO.presupuesto) {
      reply(
        "Sí, puedo ordenar las opciones por precio. Dime tu presupuesto aproximado en soles para filtrar mejor.",
        ["S/ 2000", "S/ 2500", "S/ 3500", "S/ 5000"]
      );
      return;
    }
  }

  if (messageType === "pregunta_stock") {
    const requestedBrand = extracted.marca_preferida || PERFIL_USUARIO.marca_preferida;
    if (requestedBrand) {
      const brandProducts = products.filter((product) => product.brand === requestedBrand);
      const brandStock = brandProducts.reduce((total, product) => total + Number(product.stock || 0), 0);
      reply(
        `Sí, en el catálogo actual tengo ${brandProducts.length} modelo(s) ${requestedBrand} con ${brandStock} unidad(es) de stock. Solo te confirmo información de las laptops publicadas en la página.`,
        ["Tengo S/ 2500", `Prefiero ${requestedBrand}`, "Para estudiar", "Nueva consulta"]
      );
      return;
    }

    const totalStock = products.reduce((total, product) => total + Number(product.stock || 0), 0);
    reply(
      `Sí, estoy revisando únicamente el catálogo de la página y tengo ${totalStock} unidades registradas entre las laptops disponibles. Las marcas actuales son: ${catalogBrandList()}.`,
      ["Tengo S/ 2500", "Para estudiar", "Para programar", "Para gaming"]
    );
    return;
  }

  if (messageType === "pregunta_marca" && !PERFIL_USUARIO.marca_preferida) {
    reply(
      `Trabajo solo con estas marcas del catálogo actual: ${catalogBrandList()}. Si prefieres una, dime la marca y tu presupuesto.`,
      ["Prefiero Lenovo", "Prefiero HP", "Prefiero ASUS", "Sin marca preferida"]
    );
    return;
  }

  if (messageType === "general") {
    const botResponse =
      "Claro, te ayudo con gusto. Para recomendarte una buena opción, necesito saber tu presupuesto aproximado y para qué uso la necesitas.";
    reply(botResponse);
    return;
  }

  const missingQuestion = nextMissingQuestion();
  if (missingQuestion) {
    const botResponse = `${profileLine() ? `Entendido: ${profileLine()}. ` : ""}${missingQuestion}`;
    reply(botResponse, ["S/ 2500", "S/ 3500", "Estudio", "Programación", "Gaming"]);
    return;
  }

  const recommendations = buildRecommendations();
  const botResponse = `Entendido. Buscas una laptop para ${PERFIL_USUARIO.uso_principal.join(" y ")} con ${profileLine()}. Estas opciones se acercan a tu perfil:<div class="merly-reco">${recommendationCards(recommendations)}</div>Según tus necesidades, presupuesto y preferencias, esta laptop es una buena opción para ti porque se ajusta al uso que le darás y ofrece un equilibrio adecuado entre rendimiento, almacenamiento y precio.`;
  reply(botResponse, ["Prefiero Lenovo", "Buena batería", "Laptop liviana", "Nueva consulta"], recommendations);
}

function restartMerly() {
  resetProfile();
  merlyMessages.innerHTML = "";
  startMerly();
}

function openMerlyChat() {
  merlyChat.hidden = false;
  merlyWidget.classList.add("is-open");
  if (!merlyMessages.children.length) startMerly();
  window.setTimeout(() => merlyInput.focus(), 80);
}

function closeMerlyChat() {
  merlyChat.hidden = true;
  merlyWidget.classList.remove("is-open");
}

function clearNlpAnswerForm() {
  nlpLearningId.value = "";
  nlpQuestionInput.value = "";
  nlpCategoryInput.value = "aprendida";
  nlpAnswerInput.value = "";
  nlpAdminStatus.textContent = "";
  nlpQuestionInput.readOnly = false;
  nlpQuestionInput.focus();
}

async function loadNlpQuestions() {
  nlpQuestionList.innerHTML = '<p class="admin-empty">Cargando preguntas...</p>';
  try {
    const response = await fetch("/api/admin/aprendizaje?estado=pendiente", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const questions = await response.json();
    nlpQuestionList.innerHTML = "";

    if (!questions.length) {
      nlpQuestionList.innerHTML = '<p class="admin-empty">No hay preguntas pendientes.</p>';
      return;
    }

    questions.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "admin-question-item";

      const question = document.createElement("span");
      question.textContent = item.pregunta;
      const count = document.createElement("small");
      count.textContent = `${item.veces} consulta(s)`;
      button.append(question, count);
      button.addEventListener("click", () => {
        nlpLearningId.value = item.id;
        nlpQuestionInput.value = item.pregunta;
        nlpQuestionInput.readOnly = true;
        nlpCategoryInput.value = item.categoria === "pendiente" ? "aprendida" : item.categoria;
        nlpAnswerInput.value = item.respuesta || "";
        nlpAdminStatus.textContent = "";
        nlpAnswerInput.focus();
      });
      nlpQuestionList.appendChild(button);
    });
  } catch (error) {
    nlpQuestionList.innerHTML = '<p class="admin-empty is-error">No se pudieron cargar las preguntas.</p>';
  }
}

async function saveNlpAnswer(event) {
  event.preventDefault();
  const id = nlpLearningId.value;
  const payload = {
    pregunta: nlpQuestionInput.value.trim(),
    respuesta: nlpAnswerInput.value.trim(),
    categoria: nlpCategoryInput.value,
  };
  if (!payload.pregunta || !payload.respuesta) return;

  nlpAdminStatus.textContent = "Guardando...";
  try {
    const response = await fetch(id ? `/api/admin/aprendizaje/${id}` : "/api/admin/aprendizaje", {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || "No se pudo guardar.");
    nlpAdminStatus.textContent = "Respuesta guardada correctamente.";
    await loadNlpQuestions();
    window.setTimeout(clearNlpAnswerForm, 800);
  } catch (error) {
    nlpAdminStatus.textContent = error.message || "No se pudo guardar la respuesta.";
  }
}

openMerly.addEventListener("click", openMerlyChat);
closeMerly.addEventListener("click", closeMerlyChat);
trackOrderButton.addEventListener("click", () => {
  openMerlyChat();
  beginOrderTracking();
});
if (openNlpAdmin && nlpAdminDialog) {
  openNlpAdmin.addEventListener("click", () => {
    nlpAdminDialog.showModal();
    clearNlpAnswerForm();
    loadNlpQuestions();
  });
}
if (closeNlpAdmin && nlpAdminDialog) {
  closeNlpAdmin.addEventListener("click", () => nlpAdminDialog.close());
}
if (refreshNlpQuestions) refreshNlpQuestions.addEventListener("click", loadNlpQuestions);
if (newNlpAnswer) newNlpAnswer.addEventListener("click", clearNlpAnswerForm);
if (nlpAnswerForm) nlpAnswerForm.addEventListener("submit", saveNlpAnswer);
if (nlpAdminDialog) {
  nlpAdminDialog.addEventListener("click", (event) => {
    if (event.target === nlpAdminDialog) nlpAdminDialog.close();
  });
}

merlyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  answerMerly(merlyInput.value);
});

initializeCatalog();
