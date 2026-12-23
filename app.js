
/* =========================================
   CIRA ETHNIC — MAIN JAVASCRIPT
========================================= */


/* =========================================
   CONFIGURATION
========================================= */

// Replace with the seller's WhatsApp number.
// Include country code, without + or spaces.

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const STORAGE_KEY = "cira_ethnic_v1_products";

// DEMO ONLY: This password is visible in the JavaScript.
// Do not use this authentication method in production.

const ADMIN_PASSWORD = "cira2026";


/* =========================================
   SAMPLE PRODUCTS
========================================= */

// These are demonstration products.
// Replace their names, descriptions and images
// with the client's actual catalogue.

const starterProducts = [
  {
    id: "product-1",
    name: "White Ribbed Striped Tee",
    description: "A simple everyday piece with a clean striped design.",
    colour: "White",
    details: "Ribbed texture",
    available: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "product-2",
    name: "Purple Floral Shirt",
    description: "A floral-inspired style with an expressive pattern.",
    colour: "Purple",
    details: "Floral pattern",
    available: true,
    image: "https://images.unsplash.com/photo-1564257577-7c3c1e1d1d1d?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "product-3",
    name: "Floral Corset Top",
    description: "A statement piece featuring a detailed floral design.",
    colour: "Multicolour",
    details: "Floral design",
    available: true,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: "product-4",
    name: "Geometric Crop Top",
    description: "A distinctive style featuring geometric patterns.",
    colour: "Multicolour",
    details: "Geometric pattern",
    available: false,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=85"
  }
];


/* =========================================
   PRODUCT STORAGE
========================================= */

function getProducts() {
  try {
    const savedProducts = localStorage.getItem(STORAGE_KEY);

    if (savedProducts !== null) {
      const parsedProducts = JSON.parse(savedProducts);

      if (Array.isArray(parsedProducts)) {
        return parsedProducts;
      }
    }
  } catch (error) {
    console.error("Could not load products:", error);
  }

  return [...starterProducts];
}


function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}


let products = getProducts();


/* =========================================
   GENERAL UTILITIES
========================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}


function createWhatsAppLink(product = null) {
  if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    return "#";
  }

  let message = "Hello Cira Ethnic! I would like to know more about your collection.";

  if (product) {
    message =
      `Hello Cira Ethnic!\n\n` +
      `I'm interested in this product:\n\n` +
      `Product: ${product.name}\n` +
      `Colour: ${product.colour || "Not specified"}\n` +
      `Details: ${product.details || "Not specified"}\n\n` +
      `Please share the available sizes and price.`;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}


function updateYear() {
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}


function updateNavigation() {
  const currentPage = document.body.dataset.page;

  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === currentPage) {
      link.classList.add("active");
    }
  });
}


/* =========================================
   PRODUCT CARD
========================================= */

function createProductCard(product) {
  const card = document.createElement("article");

  card.className = "product-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View ${product.name}`);

  const availabilityText = product.available
    ? "Available"
    : "Currently unavailable";

  card.innerHTML = `
    <div class="product-photo">
      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
        loading="lazy"
        onerror="this.style.opacity='0.25'"
      >
    </div>

    <div class="product-info">
      <h3>${escapeHTML(product.name)}</h3>

      <p>${escapeHTML(product.colour || "Explore this style")}</p>

      <span class="product-availability">
        ${availabilityText}
      </span>
    </div>
  `;

  card.addEventListener("click", () => {
    openProductModal(product.id);
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProductModal(product.id);
    }
  });

  return card;
}


/* =========================================
   RENDER PRODUCTS
========================================= */

function renderProducts() {

  const featuredGrid = document.getElementById("featuredGrid");
  const productGrid = document.getElementById("productGrid");

  // Home page: show up to four products.
  if (featuredGrid) {
    featuredGrid.innerHTML = "";

    products.slice(0, 4).forEach(product => {
      featuredGrid.appendChild(createProductCard(product));
    });

    if (products.length === 0) {
      featuredGrid.innerHTML = "<p>No products available yet.</p>";
    }
  }

  // Products page: show the complete catalogue.
  if (productGrid) {
    productGrid.innerHTML = "";

    products.forEach(product => {
      productGrid.appendChild(createProductCard(product));
    });

    if (products.length === 0) {
      productGrid.innerHTML = "<p>No products available yet.</p>";
    }
  }

  const catalogueCount = document.getElementById("catalogueCount");

  if (catalogueCount) {
    catalogueCount.textContent =
      `${products.length} ${products.length === 1 ? "product" : "products"}`;
  }
}


/* =========================================
   PRODUCT DETAILS MODAL
========================================= */

const productModal = document.getElementById("productModal");


function openProductModal(productId) {

  if (!productModal) return;

  const product = products.find(item => item.id === productId);

  if (!product) return;

  document.getElementById("modalName").textContent = product.name;

  document.getElementById("modalDescription").textContent =
    product.description || "";

  document.getElementById("modalColour").textContent =
    product.colour || "Not specified";

  document.getElementById("modalDetails").textContent =
    product.details || "Not specified";

  document.getElementById("modalAvailability").textContent =
    product.available ? "Available" : "Currently unavailable";

  const modalImage = document.getElementById("modalImage");

  modalImage.src = product.image;
  modalImage.alt = product.name;

  const whatsappButton = document.getElementById("modalWhatsapp");

  whatsappButton.href = createWhatsAppLink(product);

  whatsappButton.style.display = product.available
    ? "inline-flex"
    : "none";

  productModal.classList.remove("hidden");
  productModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}


function closeProductModal() {

  if (!productModal) return;

  productModal.classList.add("hidden");
  productModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}


const modalClose = document.getElementById("modalClose");

if (modalClose) {
  modalClose.addEventListener("click", closeProductModal);
}

if (productModal) {
  productModal.addEventListener("click", event => {
    if (event.target === productModal) {
      closeProductModal();
    }
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProductModal();
  }
});


/* =========================================
   ADMIN LOGIN
========================================= */

const adminLogin = document.getElementById("adminLogin");
const adminDashboard = document.getElementById("adminDashboard");

const SESSION_KEY = "cira_admin_demo_session";


function showDashboard() {

  if (!adminLogin || !adminDashboard) return;

  adminLogin.classList.add("hidden");
  adminDashboard.classList.remove("hidden");

  renderAdminProducts();
}


function showLogin() {

  if (!adminLogin || !adminDashboard) return;

  adminDashboard.classList.add("hidden");
  adminLogin.classList.remove("hidden");
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", event => {

    event.preventDefault();

    const password =
      document.getElementById("adminPassword").value;

    const errorElement =
      document.getElementById("loginError");

    if (password === ADMIN_PASSWORD) {

      sessionStorage.setItem(SESSION_KEY, "true");

      errorElement.textContent = "";

      loginForm.reset();

      showDashboard();

    } else {

      errorElement.textContent = "Incorrect password. Please try again.";

    }

  });

}


// Restore demo login during the current browser session.
if (
  adminDashboard &&
  sessionStorage.getItem(SESSION_KEY) === "true"
) {
  showDashboard();
}


const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

  logoutButton.addEventListener("click", () => {

    sessionStorage.removeItem(SESSION_KEY);

    showLogin();

  });

}


/* =========================================
   ADMIN STATISTICS
========================================= */

function updateAdminStats() {

  const total = document.getElementById("totalProducts");
  const available = document.getElementById("availableProducts");
  const unavailable = document.getElementById("unavailableProducts");

  if (!total || !available || !unavailable) return;

  const availableCount = products.filter(
    product => product.available
  ).length;

  total.textContent = products.length;

  available.textContent = availableCount;

  unavailable.textContent = products.length - availableCount;
}


/* =========================================
   ADMIN PRODUCT LIST
========================================= */

function renderAdminProducts() {

  const list = document.getElementById("adminProductList");

  if (!list) return;

  list.innerHTML = "";

  updateAdminStats();

  if (products.length === 0) {

    list.innerHTML = "<p class='loading-message'>No products added yet.</p>";

    return;

  }

  products.forEach(product => {

    const row = document.createElement("div");

    row.className = "admin-product-row";

    row.innerHTML = `
      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
      >

      <div>
        <h3>${escapeHTML(product.name)}</h3>

        <p>
          ${product.available ? "Available" : "Unavailable"}
        </p>
      </div>

      <div class="admin-row-actions">

        <button type="button" data-action="toggle">
          ${product.available ? "Mark unavailable" : "Mark available"}
        </button>

        <button type="button" data-action="edit">
          Edit
        </button>

        <button type="button" class="delete-button" data-action="delete">
          Delete
        </button>

      </div>
    `;

    row.querySelector('[data-action="toggle"]').addEventListener(
      "click",
      () => toggleAvailability(product.id)
    );

    row.querySelector('[data-action="edit"]').addEventListener(
      "click",
      () => editProduct(product.id)
    );

    row.querySelector('[data-action="delete"]').addEventListener(
      "click",
      () => deleteProduct(product.id)
    );

    list.appendChild(row);

  });

}


/* =========================================
   ADD / EDIT PRODUCT
========================================= */

const productForm = document.getElementById("productForm");


function resetProductForm() {

  if (!productForm) return;

  productForm.reset();

  document.getElementById("editProductId").value = "";

  document.getElementById("editorTitle").textContent = "Add a product";

  document.getElementById("saveProductButton").textContent = "Save product";

  document.getElementById("cancelEditButton").classList.add("hidden");

  document.getElementById("productFormMessage").textContent = "";

}


function editProduct(productId) {

  const product = products.find(item => item.id === productId);

  if (!product) return;

  document.getElementById("editProductId").value = product.id;

  document.getElementById("productName").value = product.name;

  document.getElementById("productDescription").value =
    product.description || "";

  document.getElementById("productColour").value =
    product.colour || "";

  document.getElementById("productDetails").value =
    product.details || "";

  document.getElementById("productImage").value = product.image;

  document.getElementById("productAvailable").value =
    String(product.available);

  document.getElementById("editorTitle").textContent = "Edit product";

  document.getElementById("saveProductButton").textContent = "Update product";

  document.getElementById("cancelEditButton").classList.remove("hidden");

  document.getElementById("productEditor").scrollIntoView({
    behavior: "smooth"
  });

}


if (productForm) {

  productForm.addEventListener("submit", event => {

    event.preventDefault();

    const editId = document.getElementById("editProductId").value;

    const productData = {

      name: document.getElementById("productName").value.trim(),

      description:
        document.getElementById("productDescription").value.trim(),

      colour:
        document.getElementById("productColour").value.trim(),

      details:
        document.getElementById("productDetails").value.trim(),

      image:
        document.getElementById("productImage").value.trim(),

      available:
        document.getElementById("productAvailable").value === "true"

    };


    if (!productData.name || !productData.description || !productData.image) {

      document.getElementById("productFormMessage").textContent =
        "Please complete all required fields.";

      return;

    }


    if (editId) {

      products = products.map(product => {

        if (product.id === editId) {

          return {
            ...product,
            ...productData
          };

        }

        return product;

      });

    } else {

      products.push({

        id: "product-" + Date.now(),

        ...productData

      });

    }


    saveProducts(products);

    renderProducts();

    renderAdminProducts();

    resetProductForm();

    document.getElementById("productFormMessage").textContent =
      "Product saved successfully.";

  });

}


/* =========================================
   CANCEL EDIT
========================================= */

const cancelEditButton = document.getElementById("cancelEditButton");

if (cancelEditButton) {

  cancelEditButton.addEventListener("click", resetProductForm);

}


/* =========================================
   CHANGE AVAILABILITY
========================================= */

function toggleAvailability(productId) {

  products = products.map(product => {

    if (product.id === productId) {

      return {
        ...product,
        available: !product.available
      };

    }

    return product;

  });

  saveProducts(products);

  renderProducts();

  renderAdminProducts();

}


/* =========================================
   DELETE PRODUCT
========================================= */

function deleteProduct(productId) {

  const product = products.find(item => item.id === productId);

  if (!product) return;

  const confirmed = confirm(
    `Are you sure you want to delete "${product.name}"?`
  );

  if (!confirmed) return;

  products = products.filter(product => product.id !== productId);

  saveProducts(products);

  renderProducts();

  renderAdminProducts();

  resetProductForm();

}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  updateYear();

  updateNavigation();

  renderProducts();

  // Reveal selected sections as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-visual, .intro-strip, .section-heading, .product-card, .quote-section, .contact-section, .about-hero-copy, .about-hero-image, .brand-story, .values-section"
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach(element => element.classList.add("reveal"));

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach(element => revealObserver.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  }

});
