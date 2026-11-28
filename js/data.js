const DEFAULT_STORE = {
  brand: "STUDIO CATALOG",
  whatsappNumber: "573000000000", // Cambia por tu número con indicativo país
  bannerTitle: "Ediciones limitadas y piezas visuales",
  bannerSubtitle: "Selecciona una pieza para ver detalles y pedir por WhatsApp.",
  promotions: [
    { id: "p1", title: "2x1 en formatos seleccionados", tag: "PROMO" },
    { id: "p2", title: "Envío prioritario en compras desde $150.000", tag: "ENVÍO" }
  ],
  tracks: [
    "Track 01 — Late Night Lo-Fi",
    "Track 02 — Minimal Synth",
    "Track 03 — Acoustic Loop"
  ],
  products: [
    {
      id: "1",
      title: "Edición Clásica 30x40 cm",
      price: 85000,
      description: "Impresión de alta resolución con acabado mate y marco.",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"
    },
    {
      id: "2",
      title: "Serie Especial 40x50 cm",
      price: 115000,
      description: "Diseño detallado con composición limpia y contraste equilibrado.",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"
    }
  ]
};

function loadStoreData() {
  const saved = localStorage.getItem("minimal_store_v1");
  if (!saved) {
    localStorage.setItem("minimal_store_v1", JSON.stringify(DEFAULT_STORE));
    return structuredClone(DEFAULT_STORE);
  }
  return JSON.parse(saved);
}

function saveStoreData(data) {
  localStorage.setItem("minimal_store_v1", JSON.stringify(data));
}

function formatCOP(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}