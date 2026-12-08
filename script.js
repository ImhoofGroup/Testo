const WHATSAPP_PRODUCTOS = "543415104652"; // Contacto A: Productos y compras (+54 9 341 510-4652)
const WHATSAPP_GENERAL = "543413846242";   // Contacto B: Consultas generales y presupuestos (+54 9 341 384-6242)

function buildWhatsAppUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Menú hamburguesa flotante (escritorio y móvil)
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  if (!mainNav || !menuToggle) return;
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}

// Enlaces de consultas generales / presupuestos -> Contacto B
document.querySelectorAll("[data-message]").forEach(link => {
  const contactType = link.dataset.whatsappContact === "A" ? WHATSAPP_PRODUCTOS : WHATSAPP_GENERAL;
  link.href = buildWhatsAppUrl(contactType, link.dataset.message);
  link.target = "_blank";
  link.rel = "noopener";
});

// Catálogo modal por categorías y subcategorías
const catalogModal = document.getElementById("catalogModal");
const catalogTitle = document.getElementById("catalogTitle");
const catalogItems = document.getElementById("catalogItems");

const catalogData = {
  "Soluciones para techos": [
    {
      group: "Impermeabilizantes",
      products: [
        {
          id: "sinteplast-recuplast-frentes",
          name: "Impermeabilizante Sinteplast línea Recuplast para frentes",
          image: "imagenes/sinteplast-recuplast.jpeg",
          description: "Impermeabilizante Sinteplast línea Recuplast para frentes.",
          whatsappDescription: "de impermeabilizante marca Sinteplast línea Recuplast para frentes"
        },
        {
          id: "sinteplast-recuplast-techos",
          name: "Impermeabilizante Sinteplast línea Recuplast Techos",
          image: "imagenessinteplast-recuplast-techos.jpg",
          unit: "balde",
          description: "Impermeabilizante Sinteplast línea Recuplast Techos para techos.",
          whatsappDescription: "de impermeabilizante marca Sinteplast línea Recuplast Techos para techos"
        },
        {
          id: "venier-supercapa-membrana-poliuretanica",
          name: "Venier Supercapa Membrana Poliuretánica",
          image: "imagenes/venier-supercapa-membrana-poliuretanica.jpg",
          unit: "balde",
          description: "Membrana poliuretánica marca Venier línea Supercapa, contenido neto 20 kg.",
          whatsappDescription: "de membrana poliuretánica marca Venier línea Supercapa, balde de 20 kg"
        },
        {
          id: "venier-cauchogoma",
          name: "Venier Cauchogoma Impermeabilizante con Poliuretano",
          image: "imagenes/venier-cauchogoma-impermeabilizante.jpg",
          unit: "balde",
          description: "Impermeabilizante marca Venier línea Cauchogoma con poliuretano, contenido neto 20 kg.",
          whatsappDescription: "de impermeabilizante marca Venier línea Cauchogoma con poliuretano, balde de 20 kg"
        },
        {
          id: "megaflex-pintura-asfaltica",
          name: "Megaflex Pintura Asfáltica",
          image: "imagenes/megaflex-pintura-asfaltica.jpg",
          unit: "lata",
          description: "Pintura asfáltica marca Megaflex, contenido neto 18 litros.",
          whatsappDescription: "de pintura asfáltica marca Megaflex, lata de 18 litros"
        }
      ]
    },
    { name: "Membranas líquidas", placeholder: true },
    { name: "Soluciones para filtraciones", placeholder: true }
  ],
  "Pinturas y revestimientos": [
    {
      group: "Pinturas para Interiores y Exteriores",
      products: [
        {
          id: "sherwin-williams-loxon-cielorrasos-mate",
          name: "Sherwin-Williams Loxon Cielorrasos Mate",
          image: "imagenessherwin-williams-loxon-cielorrasos-mate.jpg",
          unit: "balde",
          description: "Látex antihongo y anticondensante Sherwin-Williams Loxon Cielorrasos Mate, color blanco, contenido neto 20 litros.",
          whatsappDescription: "de látex antihongo y anticondensante marca Sherwin-Williams línea Loxon Cielorrasos Mate, color blanco, balde de 20 litros"
        }
      ]
    },
    {
      group: "Revestimientos",
      products: [
        {
          id: "revear-impronta",
          name: "Revestimiento Revear línea Impronta",
          image: "imagenes/revear-impronta.jpg",
          description: "Lata revestimiento acrílico decorativo de efecto texturado marca Revear línea Impronta para uso exterior.",
          whatsappDescription: "de revestimiento acrílico decorativo de efecto texturado marca Revear línea Impronta para uso exterior"
        },
        {
          id: "parex-decoflex",
          name: "Revestimiento Parex línea Decoflex",
          image: "imagenes/parex-decoflex.jpg",
          description: "Lata de revestimiento decorativo acrílico marca Parex línea Decoflex para uso interior y exterior.",
          whatsappDescription: "de revestimiento decorativo acrílico marca Parex línea Decoflex para uso interior y exterior"
        },
        {
          id: "anclaflex-novoflex",
          name: "Revestimiento Anclaflex línea Novoflex",
          image: "imagenes/anclaflex-novoflex.jpeg",
          description: "Lata revestimiento acrílico marca Anclaflex línea Novoflex para uso interior y exterior.",
          whatsappDescription: "de revestimiento acrílico marca Anclaflex línea Novoflex para uso interior y exterior"
        }
      ]
    }
  ],
  "Materiales para obra": [
    { name: "Materiales de construcción", placeholder: true },
    { name: "Adhesivos y selladores", placeholder: true },
    { name: "Accesorios para obra", placeholder: true }
  ]
};

// Ventana modal de detalle de producto y selección de cantidad (Contacto A)
const productDetailModal = document.createElement("div");
productDetailModal.className = "product-detail-modal";
productDetailModal.id = "productDetailModal";
productDetailModal.setAttribute("aria-hidden", "true");
productDetailModal.innerHTML = `
  <div class="product-detail-backdrop" data-close-product-detail></div>
  <section class="product-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="productDetailTitle">
    <button class="product-detail-close" type="button" aria-label="Cerrar selección" data-close-product-detail>×</button>
    <p class="eyebrow dark"><span></span> IMHOOF GROUP / CONSULTA DE PRODUCTO</p>
    <div class="product-detail-content">
      <img class="product-detail-image" id="productDetailImage" src="" alt="">
      <div class="product-detail-info">
        <h2 id="productDetailTitle"></h2>
        <p id="productDetailDescription"></p>
        <label class="quantity-label" for="productQuantity">Cantidad (latas)</label>
        <div class="quantity-control">
          <button type="button" id="quantityMinus" aria-label="Restar una unidad">−</button>
          <output id="productQuantity" aria-live="polite">1</output>
          <button type="button" id="quantityPlus" aria-label="Agregar una unidad">+</button>
        </div>
        <a class="product-whatsapp-button" id="productWhatsApp" href="#" target="_blank" rel="noopener">Continuar a WhatsApp (Productos y compras) ↗</a>
      </div>
    </div>
  </section>
`;
document.body.appendChild(productDetailModal);

const productDetailImage = document.getElementById("productDetailImage");
const productDetailTitle = document.getElementById("productDetailTitle");
const productDetailDescription = document.getElementById("productDetailDescription");
const productQuantity = document.getElementById("productQuantity");
const productWhatsApp = document.getElementById("productWhatsApp");

let selectedProduct = null;
let selectedQuantity = 1;
let lastCatalogTrigger = null;

function formatProductPurchaseMessage(product, qty) {
  const productUnit = product.unit || "lata";
  const unit = qty === 1 ? productUnit : (productUnit === "balde" ? "baldes" : "latas");
  return `Hola, quiero realizar una compra de ${qty} ${unit} ${product.whatsappDescription}. Precio por favor.`;
}

function updateProductWhatsApp() {
  if (!selectedProduct) return;
  const message = formatProductPurchaseMessage(selectedProduct, selectedQuantity);
  productQuantity.textContent = String(selectedQuantity);
  productWhatsApp.href = buildWhatsAppUrl(WHATSAPP_PRODUCTOS, message);
}

function openProductDetail(product) {
  selectedProduct = product;
  selectedQuantity = 1;
  productDetailImage.src = product.image;
  productDetailImage.alt = product.name;
  productDetailTitle.textContent = product.name;
  productDetailDescription.textContent = product.description;
  updateProductWhatsApp();
  productDetailModal.classList.add("is-open");
  productDetailModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("product-detail-lock");
  productDetailModal.querySelector(".product-detail-close").focus();
}

function closeProductDetail() {
  productDetailModal.classList.remove("is-open");
  productDetailModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("product-detail-lock");
  selectedProduct = null;
}

document.getElementById("quantityMinus").addEventListener("click", () => {
  selectedQuantity = Math.max(1, selectedQuantity - 1);
  updateProductWhatsApp();
});

document.getElementById("quantityPlus").addEventListener("click", () => {
  selectedQuantity = Math.min(99, selectedQuantity + 1);
  updateProductWhatsApp();
});

productDetailModal.querySelectorAll("[data-close-product-detail]").forEach(el => {
  el.addEventListener("click", closeProductDetail);
});

function appendProduct(product) {
  const article = document.createElement("article");
  article.className = product.image ? "catalog-item catalog-item--photo" : "catalog-item";

  if (product.image) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "catalog-product-card";
    button.setAttribute("aria-label", `Seleccionar ${product.name}`);

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const name = document.createElement("span");
    name.className = "catalog-product-name";
    name.textContent = product.name;

    button.append(image, name);
    button.addEventListener("click", () => openProductDetail(product));
    article.appendChild(button);
  } else {
    const info = document.createElement("div");
    info.className = "catalog-item-info";
    const title = document.createElement("h3");
    title.textContent = product.name;
    const description = document.createElement("p");
    description.textContent = "Consultá por presentaciones, precio y disponibilidad.";
    const link = document.createElement("a");
    link.href = buildWhatsAppUrl(
      WHATSAPP_PRODUCTOS,
      `Hola, quiero realizar una consulta sobre ${product.name}. Precio por favor.`
    );
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Consultar por WhatsApp";
    info.append(title, description, link);
    article.appendChild(info);
  }

  catalogItems.appendChild(article);
}

function openCatalog(category, trigger) {
  lastCatalogTrigger = trigger || null;
  catalogTitle.textContent = category;
  catalogItems.replaceChildren();

  (catalogData[category] || []).forEach(entry => {
    if (entry.group) {
      const heading = document.createElement("div");
      heading.className = "catalog-group";
      const title = document.createElement("h3");
      title.textContent = entry.group;
      heading.appendChild(title);
      catalogItems.appendChild(heading);

      if (!entry.products.length) {
        const empty = document.createElement("p");
        empty.className = "catalog-group-empty";
        empty.textContent = "Próximamente incorporaremos productos a esta categoría.";
        catalogItems.appendChild(empty);
      }

      entry.products.forEach(appendProduct);
    } else {
      appendProduct(entry);
    }
  });

  catalogModal.classList.add("is-open");
  catalogModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("catalog-lock");
  catalogModal.querySelector(".catalog-close").focus();
}

function closeCatalog() {
  catalogModal.classList.remove("is-open");
  catalogModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("catalog-lock");
  if (lastCatalogTrigger) lastCatalogTrigger.focus();
}

document.querySelectorAll(".catalog-trigger").forEach(card => {
  card.addEventListener("click", () => openCatalog(card.dataset.category, card));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCatalog(card.dataset.category, card);
    }
  });
});

catalogModal.querySelectorAll("[data-close-catalog]").forEach(el => {
  el.addEventListener("click", closeCatalog);
});

// Galería emergente de trabajos realizados (estructura original del sitio Oficial)
const workGalleryModal = document.getElementById("workGalleryModal");
const workGalleryTitle = document.getElementById("workGalleryTitle");
const workGalleryGrid = document.getElementById("workGalleryGrid");

const workGalleries = {
  terminaciones: {
    title: "Trabajos de terminaciones",
    images: []
  },
  obra: {
    title: "Trabajos de obra",
    images: []
  },
  renovaciones: {
    title: "Trabajos de renovaciones",
    images: [
      "imagenes/a18c1c94-49d2-4f78-8ff7-0c9958202c3a.jpg",
      "imagenes/b8667ff1-c057-4130-a53a-852e870dbc17.jpg",
      "imagenes/fce1147f-d13f-424a-849d-db1f096874ac.jpg"
    ]
  }
};

let lastGalleryTrigger = null;

function openWorkGallery(category, trigger) {
  const gallery = workGalleries[category];
  if (!gallery) return;

  lastGalleryTrigger = trigger;
  workGalleryTitle.textContent = gallery.title;
  workGalleryGrid.replaceChildren();

  if (!gallery.images.length) {
    const message = document.createElement("p");
    message.textContent = "Próximamente agregaremos trabajos de esta categoría.";
    workGalleryGrid.appendChild(message);
  } else {
    gallery.images.forEach((src, index) => {
      const image = document.createElement("img");
      image.src = src;
      image.alt = `${gallery.title} - trabajo ${index + 1}`;
      image.loading = "lazy";
      workGalleryGrid.appendChild(image);
    });
  }

  workGalleryModal.classList.add("is-open");
  workGalleryModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("work-gallery-lock");
  workGalleryModal.querySelector(".work-gallery-close").focus();
}

function closeWorkGallery() {
  workGalleryModal.classList.remove("is-open");
  workGalleryModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("work-gallery-lock");
  if (lastGalleryTrigger) lastGalleryTrigger.focus();
}

document.querySelectorAll(".gallery-trigger").forEach(card => {
  card.addEventListener("click", () => openWorkGallery(card.dataset.gallery, card));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openWorkGallery(card.dataset.gallery, card);
    }
  });
});

workGalleryModal.querySelectorAll("[data-close-work-gallery]").forEach(el => {
  el.addEventListener("click", closeWorkGallery);
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  closeMenu();
  if (productDetailModal.classList.contains("is-open")) {
    closeProductDetail();
  } else if (catalogModal.classList.contains("is-open")) {
    closeCatalog();
  }
  if (workGalleryModal.classList.contains("is-open")) {
    closeWorkGallery();
  }
});

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
