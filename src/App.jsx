import { supabase } from "./supabaseClient";
import { useState, useEffect } from "react";
import "./App.css";

const initialProducts = [
  {
    id: 1,
    name: "Digital Thermometer",
    price: 199,
    oldPrice: 299,
    category: "Health Devices",
    emoji: "🌡️",
    rating: 4.8,
    reviews: 124,
    badge: "BESTSELLER",
    color: "blue",
    description: "A digital thermometer for convenient temperature checking at home.",
    features: ["Easy-to-read display", "Compact design", "Easy to use"],
  },
  {
    id: 2,
    name: "First Aid Kit",
    price: 349,
    oldPrice: 499,
    category: "First Aid",
    emoji: "🧰",
    rating: 4.9,
    reviews: 98,
    badge: "POPULAR",
    color: "pink",
    description: "A handy first aid kit for keeping basic first aid supplies organised.",
    features: ["Portable storage case", "Organised compartments", "Useful for home and travel"],
  },
  {
    id: 3,
    name: "Hand Sanitizer",
    price: 99,
    oldPrice: 149,
    category: "Personal Care",
    emoji: "🧴",
    rating: 4.7,
    reviews: 210,
    badge: "20% OFF",
    color: "green",
    description: "A convenient hand hygiene product for everyday personal care.",
    features: ["Portable bottle", "Easy application", "Everyday use"],
  },
  {
    id: 4,
    name: "Face Masks",
    price: 149,
    oldPrice: 199,
    category: "Personal Care",
    emoji: "😷",
    rating: 4.6,
    reviews: 85,
    badge: "TRENDING",
    color: "purple",
    description: "Everyday face masks for personal hygiene and routine use.",
    features: ["Comfortable design", "Easy to carry", "Everyday use"],
  },
  {
    id: 5,
    name: "Hot Water Bag",
    price: 249,
    oldPrice: 349,
    category: "Health Devices",
    emoji: "🔥",
    rating: 4.8,
    reviews: 76,
    badge: "POPULAR",
    color: "orange",
    description: "A hot water bag designed for convenient warm compress use.",
    features: ["Reusable design", "Easy to handle", "Follow safety instructions"],
  },
  {
    id: 6,
    name: "First Aid Bandages",
    price: 129,
    oldPrice: 179,
    category: "First Aid",
    emoji: "🩹",
    rating: 4.5,
    reviews: 65,
    badge: "VALUE PACK",
    color: "pink",
    description: "Basic adhesive bandages for minor everyday cuts and scrapes.",
    features: ["Easy to carry", "Convenient pack", "Minor wound covering"],
  },
];

const emptyForm = {
  name: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
};

const trackingStages = ["Confirmed", "Packed", "Shipped", "Delivered"];

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function getProductEmoji(name = "") {
  const value = String(name).toLowerCase();
  if (value.includes("thermometer")) return "🌡️";
  if (value.includes("first aid")) return "🧰";
  if (value.includes("sanitizer")) return "🧴";
  if (value.includes("mask")) return "😷";
  if (value.includes("hot water")) return "🔥";
  if (value.includes("oximeter")) return "🫁";
  return "📦";
}

// Product-specific vector artwork keeps every catalogue item visually distinct.
function ProductVisual({ product }) {
  const name = String(product?.name || "").toLowerCase();
  const label = product?.name || "Healthcare product";

  if (name.includes("thermometer")) {
    return (
      <svg className="product-visual" viewBox="0 0 180 180" role="img" aria-label={label + " illustration"}>
        <ellipse cx="90" cy="153" rx="43" ry="7" fill="#d8dce8" opacity=".55" />
        <rect x="76" y="22" width="28" height="111" rx="14" fill="#f9fdff" stroke="#49617b" strokeWidth="5" />
        <rect x="84" y="62" width="12" height="60" rx="6" fill="#ef4764" />
        <circle cx="90" cy="132" r="21" fill="#ef4764" stroke="#49617b" strokeWidth="5" />
        <rect x="82" y="31" width="16" height="27" rx="5" fill="#a8e8f7" />
        <path d="M108 47h12M108 66h9M108 85h12" stroke="#49617b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="90" cy="132" r="8" fill="#ff93a4" />
        <path d="M83 18h14" stroke="#49617b" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (name.includes("first aid")) {
    return (
      <svg className="product-visual" viewBox="0 0 180 180" role="img" aria-label={label + " illustration"}>
        <ellipse cx="90" cy="151" rx="54" ry="7" fill="#e4d2dc" opacity=".55" />
        <path d="M62 56V43c0-7 6-13 13-13h30c7 0 13 6 13 13v13" fill="none" stroke="#d94158" strokeWidth="9" strokeLinecap="round" />
        <rect x="28" y="56" width="124" height="88" rx="17" fill="#fff" stroke="#d94158" strokeWidth="6" />
        <path d="M34 74h112" stroke="#f5a0ac" strokeWidth="5" />
        <rect x="81" y="82" width="18" height="48" rx="3" fill="#e9445d" />
        <rect x="66" y="97" width="48" height="18" rx="3" fill="#e9445d" />
        <rect x="42" y="94" width="9" height="17" rx="3" fill="#f8c9d0" />
        <rect x="129" y="94" width="9" height="17" rx="3" fill="#f8c9d0" />
        <circle cx="90" cy="65" r="3" fill="#d94158" />
      </svg>
    );
  }

  if (name.includes("hot water")) {
    return (
      <svg className="product-visual" viewBox="0 0 180 180" role="img" aria-label={label + " illustration"}>
        <ellipse cx="90" cy="151" rx="47" ry="7" fill="#e6cbd0" opacity=".6" />
        <path d="M66 28h48v20l-8 12v14c20 11 34 28 34 48 0 21-22 31-50 31s-50-10-50-31c0-20 14-37 34-48V60l-8-12z" fill="#ed6576" stroke="#a9364b" strokeWidth="5" strokeLinejoin="round" />
        <rect x="72" y="19" width="36" height="17" rx="5" fill="#394e68" />
        <path d="M68 80c-9 9-15 20-15 32M112 80c9 9 15 20 15 32" fill="none" stroke="#ffb0bb" strokeWidth="5" strokeLinecap="round" />
        <path d="M77 87v34M90 83v42M103 87v34" stroke="#b94359" strokeWidth="3" strokeLinecap="round" opacity=".75" />
        <path d="M75 67c6-5 24-5 30 0" fill="none" stroke="#ffccd3" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (name.includes("oximeter")) {
    return (
      <svg className="product-visual" viewBox="0 0 180 180" role="img" aria-label={label + " illustration"}>
        <ellipse cx="90" cy="151" rx="53" ry="7" fill="#d4dfe8" opacity=".6" />
        <path d="M38 50c0-11 9-20 20-20h64c11 0 20 9 20 20v33c0 14-10 25-23 28H61c-13-3-23-14-23-28z" fill="#425875" stroke="#263d57" strokeWidth="5" />
        <rect x="53" y="43" width="74" height="37" rx="8" fill="#c9f5eb" />
        <text x="90" y="69" textAnchor="middle" fontSize="25" fontWeight="800" fill="#168b80">98</text>
        <path d="M45 91c18 12 72 12 90 0l-9 36c-3 12-14 19-27 19H81c-13 0-24-7-27-19z" fill="#dce8f2" stroke="#425875" strokeWidth="5" strokeLinejoin="round" />
        <path d="M69 111h42" stroke="#ef7185" strokeWidth="5" strokeLinecap="round" />
        <circle cx="90" cy="92" r="6" fill="#f2b3bd" stroke="#425875" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg className="product-visual" viewBox="0 0 180 180" role="img" aria-label={label + " illustration"}>
      <ellipse cx="90" cy="151" rx="48" ry="7" fill="#d8dce8" opacity=".55" />
      <rect x="48" y="39" width="84" height="102" rx="13" fill="#fff" stroke="#d94b62" strokeWidth="5" />
      <path d="M48 62h84" stroke="#f1a2ae" strokeWidth="5" />
      <path d="M81 78h18v20h20v18H99v20H81v-20H61V98h20z" fill="#e9445d" />
    </svg>
  );
}

// Convert Supabase column names to the names used by the existing React UI.
function fromDatabaseProduct(row) {
  let features = row.features;
  if (typeof features === "string") {
    try { features = JSON.parse(features); } catch { features = features.split(",").map((item) => item.trim()).filter(Boolean); }
  }
  const colorByCategory = { "Health Devices": "blue", "First Aid": "pink", "Personal Care": "green" };
  return {
    ...row,
    oldPrice: Number(row.old_price ?? row.oldPrice ?? row.price),
    price: Number(row.price) || 0,
    stock: Number.isFinite(Number(row.stock)) ? Number(row.stock) : 20,
    emoji: row.emoji || getProductEmoji(row.name),
    rating: Number(row.rating) || 5,
    reviews: Number(row.reviews) || 0,
    color: row.color || colorByCategory[row.category] || "blue",
    features: Array.isArray(features) ? features : ["Everyday use", "Easy to use", "Convenient design"],
  };
}

function toDatabaseProduct(product) {
  return {
    name: product.name,
    price: product.price,
    old_price: product.oldPrice,
    category: product.category,
    emoji: product.emoji,
    rating: product.rating,
    reviews: product.reviews,
    badge: product.badge,
    color: product.color,
    description: product.description,
    stock: product.stock,
  };
}

function App() {
  const [cart, setCart] = useState(() => readStorage("medicart-cart", []));
  const [wishlist, setWishlist] = useState(() => readStorage("medicart-wishlist", []));
  const [orders, setOrders] = useState(() => readStorage("medicart-orders", []));
  const [products, setProducts] = useState(() => readStorage("medicart-products", initialProducts).map((product) => ({ ...product, stock: Number.isFinite(Number(product.stock)) ? Number(product.stock) : 20 })));

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [adminAuthReady, setAdminAuthReady] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminEmail, setAdminEmail] = useState("vishal301206@gmail.com");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminLoginError, setAdminLoginError] = useState("");
  const [adminLoginLoading, setAdminLoginLoading] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({ name: "", price: "", oldPrice: "", stock: "20", category: "Health Devices", emoji: "🩺", badge: "NEW", description: "" });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [customer, setCustomer] = useState(emptyForm);

  // Load the catalogue from Supabase. Keep the local demo catalogue if the request fails.
  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      const { data, error } = await supabase.from("products").select("*").order("id", { ascending: true });
      if (!active) return;
      if (error) {
        console.error("Supabase products load failed:", error.message);
        return;
      }
      const databaseProducts = (data || []).map(fromDatabaseProduct);
      setProducts(databaseProducts);
    };
    loadProducts();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let mounted = true;

    const applySession = (session) => {
      const user = session?.user ?? null;
      const isAuthorisedAdmin =
        user?.email?.trim().toLowerCase() === "vishal301206@gmail.com";

      setAdminUser(isAuthorisedAdmin ? user : null);
      if (!isAuthorisedAdmin) {
        setShowAdmin(false);
      }
      setAdminAuthReady(true);
    };

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        setAdminLoginError("Could not verify admin session. Please sign in again.");
        setAdminUser(null);
        setShowAdmin(false);
        setAdminAuthReady(true);
        return;
      }

      const session = data?.session ?? null;
      const user = session?.user ?? null;
      const isAuthorisedAdmin =
        user?.email?.trim().toLowerCase() === "vishal301206@gmail.com";

      if (user && !isAuthorisedAdmin) {
        supabase.auth.signOut();
        applySession(null);
        return;
      }

      applySession(session);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;

        const user = session?.user ?? null;
        const isAuthorisedAdmin =
          user?.email?.trim().toLowerCase() === "vishal301206@gmail.com";

        if (user && !isAuthorisedAdmin) {
          setAdminUser(null);
          setShowAdmin(false);
          setAdminAuthReady(true);
          supabase.auth.signOut();
          return;
        }

        applySession(session);
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleAdminLogin = async (event) => {
    event.preventDefault();
    setAdminLoginError("");
    setAdminLoginLoading(true);
    const email = adminEmail.trim().toLowerCase();
    if (email !== "vishal301206@gmail.com") {
      setAdminLoginError("This email is not authorised for MediCart Admin.");
      setAdminLoginLoading(false);
      return;
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: adminPassword,
    });
    setAdminLoginLoading(false);
    if (error) {
      setAdminLoginError(error.message);
      return;
    }
    if (data.user?.email?.toLowerCase() !== "vishal301206@gmail.com") {
      await supabase.auth.signOut();
      setAdminLoginError("This account is not authorised for MediCart Admin.");
      return;
    }
    setAdminUser(data.user);
    setAdminAuthReady(true);
    setAdminPassword("");
    setShowAdminLogin(false);
    setShowAdmin(true);
    setShowCart(false);
    setShowOrders(false);
    setShowCheckout(false);
    setOrderPlaced(null);
    setTrackingOrder(null);
  };

  const handleAdminLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setAdminLoginError(error.message);
      return;
    }
    setAdminUser(null);
    setAdminAuthReady(true);
    setShowAdmin(false);
    setShowAdminLogin(false);
    setAdminPassword("");
  };

  useEffect(() => {
    localStorage.setItem("medicart-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("medicart-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("medicart-orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("medicart-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (!showCheckout) return;
    const timer = setTimeout(() => {
      document.getElementById("checkout-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [showCheckout]);

  useEffect(() => {
    if (!showOrders) return;
    const timer = setTimeout(() => {
      document.getElementById("order-history")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [showOrders]);

  useEffect(() => {
    if (!orderPlaced) return;
    const timer = setTimeout(() => {
      document.getElementById("order-success")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
    return () => clearTimeout(timer);
  }, [orderPlaced]);

  useEffect(() => {
    if (!trackingOrder) return;
    const timer = setTimeout(() => {
      document.getElementById("tracking-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [trackingOrder?.id]);

  const addToCart = (product) => {
    setCart((oldCart) => {
      const found = oldCart.find((item) => item.id === product.id);
      const currentQuantity = found?.quantity || 0;
      if (currentQuantity >= Number(product.stock ?? 20)) {
        alert("Sorry, available stock limit reached.");
        return oldCart;
      }
      if (found) {
        return oldCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...oldCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((oldCart) => oldCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart((oldCart) => oldCart.map((item) => {
      if (item.id !== id) return item;
      const stock = Number(products.find((product) => product.id === id)?.stock ?? 20);
      const nextQuantity = item.quantity + change;
      if (nextQuantity > stock) { alert("Sorry, available stock limit reached."); return item; }
      return { ...item, quantity: nextQuantity };
    }).filter((item) => item.quantity > 0));
  };

  const toggleWishlist = (id) => {
    setWishlist((oldWishlist) =>
      oldWishlist.includes(id)
        ? oldWishlist.filter((item) => item !== id)
        : [...oldWishlist, id]
    );
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = (product.name + " " + product.category)
      .toLowerCase()
      .includes(search.toLowerCase().trim());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = subtotal === 0 || subtotal >= 499 ? 0 : 40;
  const grandTotal = subtotal + deliveryCharge;

  // Admin dashboard figures are calculated from the saved demo orders.
  const activeOrders = orders.filter((order) => order.status !== "Cancelled");
  const totalSales = activeOrders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const pendingOrders = orders.filter((order) =>
    ["Confirmed", "Packed", "Shipped"].includes(order.status || "Confirmed")
  ).length;
  const deliveredOrders = orders.filter((order) => order.status === "Delivered").length;
  const cancelledOrders = orders.filter((order) => order.status === "Cancelled").length;

  // Sales analytics use the timestamp stored in each demo order ID.
  const getOrderDate = (order) => {
    const timestamp = Number(order.id);
    if (Number.isFinite(timestamp) && timestamp > 1000000000000) return new Date(timestamp);
    const parsed = new Date(order.date);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  };
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const todayOrders = activeOrders.filter((order) => {
    const date = getOrderDate(order);
    return date && date >= startOfToday && date < new Date(startOfToday.getTime() + 86400000);
  });
  const monthOrders = activeOrders.filter((order) => {
    const date = getOrderDate(order);
    return date && date >= startOfMonth && date <= today;
  });
  const todaySales = todayOrders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const monthSales = monthOrders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startOfToday);
    date.setDate(startOfToday.getDate() - (6 - index));
    const nextDate = new Date(date);
    nextDate.setDate(date.getDate() + 1);
    const dayOrders = activeOrders.filter((order) => {
      const orderDate = getOrderDate(order);
      return orderDate && orderDate >= date && orderDate < nextDate;
    });
    return {
      label: date.toLocaleDateString("en-IN", { weekday: "short" }),
      sales: dayOrders.reduce((sum, order) => sum + (Number(order.total) || 0), 0),
      count: dayOrders.length,
    };
  });
  const maxDailySales = Math.max(1, ...lastSevenDays.map((day) => day.sales));
  const bestSellingProducts = Object.values(activeOrders.reduce((summary, order) => {
    (order.items || []).forEach((item) => {
      const key = String(item.id ?? item.name);
      if (!summary[key]) summary[key] = { id: key, name: item.name || "Product", emoji: item.emoji || "📦", quantity: 0, revenue: 0 };
      const quantity = Number(item.quantity) || 0;
      summary[key].quantity += quantity;
      summary[key].revenue += (Number(item.price) || 0) * quantity;
    });
    return summary;
  }, {})).sort((a, b) => b.quantity - a.quantity).slice(0, 5);
  const maxBestSellerQty = Math.max(1, ...bestSellingProducts.map((item) => item.quantity));

  // Build a customer directory from the customer details saved with demo orders.
  const customerDirectory = Object.values(orders.reduce((summary, order) => {
    const info = order.customer || {};
    const phone = String(info.phone || "").trim();
    const key = phone || `${String(info.name || "Guest").trim().toLowerCase()}-${String(info.city || "").trim().toLowerCase()}`;
    if (!summary[key]) {
      summary[key] = { key, name: info.name || "Guest", phone, address: info.address || "", city: info.city || "", pincode: info.pincode || "", orders: [], totalSpent: 0 };
    }
    summary[key].orders.push(order);
    if (order.status !== "Cancelled") summary[key].totalSpent += Number(order.total) || 0;
    const orderDate = getOrderDate(order);
    if (!summary[key].latestDate || (orderDate && orderDate > summary[key].latestDate)) summary[key].latestDate = orderDate;
    return summary;
  }, {})).sort((a, b) => b.orders.length - a.orders.length);
  const filteredCustomers = customerDirectory.filter((person) =>
    `${person.name} ${person.phone} ${person.city} ${person.pincode}`.toLowerCase().includes(customerSearch.toLowerCase().trim())
  );

  const startAddProduct = () => {
    setEditingProductId(null);
    setProductForm({ name: "", price: "", oldPrice: "", stock: "20", category: "Health Devices", emoji: "🩺", badge: "NEW", description: "" });
    setShowProductForm(true);
  };

  const startEditProduct = (product) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name || "",
      price: String(product.price ?? ""),
      oldPrice: String(product.oldPrice ?? ""),
      stock: String(product.stock ?? 20),
      category: product.category || "Health Devices",
      emoji: product.emoji || "🩺",
      badge: product.badge || "NEW",
      description: product.description || "",
    });
    setShowProductForm(true);
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    const cleanName = productForm.name.trim();
    const price = Number(productForm.price);
    const oldPrice = Number(productForm.oldPrice || productForm.price);
    const stock = Number(productForm.stock);
    if (!Number.isInteger(stock) || stock < 0) { alert("Please enter a valid stock quantity (0 or more)."); return; }
    if (!cleanName || !Number.isFinite(price) || price <= 0 || !Number.isFinite(oldPrice) || oldPrice < price) {
      alert("Please enter a product name and valid prices. Old price should be equal to or higher than selling price.");
      return;
    }
    const colorByCategory = { "Health Devices": "blue", "First Aid": "pink", "Personal Care": "green" };
    const productData = {
      name: cleanName,
      price,
      oldPrice,
      stock,
      category: productForm.category,
      emoji: productForm.emoji.trim() || "🩺",
      badge: productForm.badge.trim() || "NEW",
      color: colorByCategory[productForm.category] || "blue",
      description: productForm.description.trim() || `${cleanName} for everyday care.`,
      rating: 5,
      reviews: 0,
      features: ["Everyday use", "Easy to use", "Convenient design"],
    };
    const databaseProduct = toDatabaseProduct(productData);
    if (editingProductId !== null) {
      const { data, error } = await supabase.from("products").update(databaseProduct).eq("id", editingProductId).select().single();
      if (error) { alert(`Could not update product: ${error.message}`); return; }
      const savedProduct = fromDatabaseProduct(data);
      setProducts((oldProducts) => oldProducts.map((product) => product.id === editingProductId ? savedProduct : product));
      setCart((oldCart) => oldCart.map((item) => item.id === editingProductId ? { ...item, ...savedProduct } : item));
      setSelectedProduct((oldProduct) => oldProduct?.id === editingProductId ? savedProduct : oldProduct);
    } else {
      const { data, error } = await supabase.from("products").insert(databaseProduct).select().single();
      if (error) { alert(`Could not add product: ${error.message}`); return; }
      setProducts((oldProducts) => [...oldProducts, fromDatabaseProduct(data)]);
    }
    setShowProductForm(false);
    setEditingProductId(null);
    setProductForm({ name: "", price: "", oldPrice: "", stock: "20", category: "Health Devices", emoji: "🩺", badge: "NEW", description: "" });
  };

  const updateProductStock = async (id, value) => {
    const quantity = Number(value);
    if (!Number.isInteger(quantity) || quantity < 0) return;
    const { error } = await supabase.from("products").update({ stock: quantity }).eq("id", id);
    if (error) { alert(`Could not update stock: ${error.message}`); return; }
    setProducts((oldProducts) => oldProducts.map((product) => product.id === id ? { ...product, stock: quantity } : product));
  };

  const lowStockProducts = products.filter((product) => Number(product.stock ?? 20) > 0 && Number(product.stock ?? 20) <= 5).length;
  const outOfStockProducts = products.filter((product) => Number(product.stock ?? 20) === 0).length;

  const deleteProduct = async (product) => {
    const confirmed = window.confirm(`Delete ${product.name} from the catalogue?`);
    if (!confirmed) return;
    const { error } = await supabase.from("products").delete().eq("id", product.id);
    if (error) { alert(`Could not delete product: ${error.message}`); return; }
    setProducts((oldProducts) => oldProducts.filter((item) => item.id !== product.id));
    setCart((oldCart) => oldCart.filter((item) => item.id !== product.id));
    setWishlist((oldWishlist) => oldWishlist.filter((id) => id !== product.id));
    if (selectedProduct?.id === product.id) setSelectedProduct(null);
  };

  const openCart = () => {
    setShowAdmin(false);
    setShowCart(true);
    setShowOrders(false);
    setShowCheckout(false);
    setOrderPlaced(null);
    setTrackingOrder(null);
  };

  const openOrders = () => {
    setShowAdmin(false);
    setShowOrders(true);
    setShowCheckout(false);
    setShowCart(false);
    setOrderPlaced(null);
    setTrackingOrder(null);
  };

  const isAdminSignedIn =
    adminAuthReady &&
    adminUser?.email?.trim().toLowerCase() === "vishal301206@gmail.com";

  const openAdmin = () => {
    setShowCart(false);
    setShowOrders(false);
    setShowCheckout(false);
    setOrderPlaced(null);
    setTrackingOrder(null);

    if (isAdminSignedIn) {
      setShowAdminLogin(false);
      setShowAdmin(true);
    } else {
      setShowAdmin(false);
      setShowAdminLogin(true);
      setAdminLoginError(
        adminAuthReady
          ? ""
          : "Please wait while we verify your admin session, then try again."
      );
    }
  };

  const openCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add a product first.");
      return;
    }
    setShowAdmin(false);
    setShowCart(false);
    setShowOrders(false);
    setOrderPlaced(null);
    setTrackingOrder(null);
    setShowCheckout(true);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty.");
      setShowCheckout(false);
      return;
    }

    const unavailableItem = cart.find((item) => {
      const currentProduct = products.find((product) => product.id === item.id);
      return !currentProduct || Number(currentProduct.stock ?? 20) < item.quantity;
    });
    if (unavailableItem) {
      alert(`Not enough stock available for ${unavailableItem.name}. Please update your cart.`);
      return;
    }
    for (const item of cart) {
      const currentProduct = products.find((product) => product.id === item.id);
      const nextStock = Number(currentProduct?.stock ?? 20) - item.quantity;
      const { error } = await supabase.from("products").update({ stock: nextStock }).eq("id", item.id);
      if (error) {
        alert(`Could not reserve stock for ${item.name}: ${error.message}. Please try again.`);
        return;
      }
    }
    setProducts((oldProducts) => oldProducts.map((product) => {
      const orderedItem = cart.find((item) => item.id === product.id);
      return orderedItem ? { ...product, stock: Number(product.stock ?? 20) - orderedItem.quantity } : product;
    }));

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString("en-IN"),
      customer: { ...customer },
      items: cart.map((item) => ({ ...item })),
      subtotal,
      delivery: deliveryCharge,
      total: grandTotal,
      status: "Confirmed",
      statusIndex: 0,
    };

    setOrders((oldOrders) => [newOrder, ...oldOrders]);
    setOrderPlaced(newOrder);
    setCart([]);
    setCustomer(emptyForm);
    setShowCheckout(false);
    setShowCart(false);
    setShowOrders(false);
    setTrackingOrder(null);
  };

  const trackOrder = (order) => {
    setShowAdmin(false);
    const normalizedOrder = {
      ...order,
      statusIndex: Number.isInteger(order.statusIndex) ? order.statusIndex : 0,
      status: order.status || "Confirmed",
    };
    setTrackingOrder(normalizedOrder);
    setShowOrders(false);
  };

  const updateOrderStatus = (orderId) => {
    setOrders((oldOrders) =>
      oldOrders.map((order) => {
        if (order.id !== orderId || order.status === "Cancelled") return order;
        const currentIndex = Number.isInteger(order.statusIndex) ? order.statusIndex : 0;
        const nextIndex = Math.min(currentIndex + 1, trackingStages.length - 1);
        return { ...order, statusIndex: nextIndex, status: trackingStages[nextIndex] };
      })
    );

    setTrackingOrder((oldOrder) => {
      if (!oldOrder || oldOrder.id !== orderId || oldOrder.status === "Cancelled") {
        return oldOrder;
      }
      const currentIndex = Number.isInteger(oldOrder.statusIndex) ? oldOrder.statusIndex : 0;
      const nextIndex = Math.min(currentIndex + 1, trackingStages.length - 1);
      return { ...oldOrder, statusIndex: nextIndex, status: trackingStages[nextIndex] };
    });
  };

  const cancelOrder = (orderId) => {
    const confirmed = window.confirm("Are you sure you want to cancel this demo order?");
    if (!confirmed) return;

    setOrders((oldOrders) =>
      oldOrders.map((order) =>
        order.id === orderId &&
        (Number.isInteger(order.statusIndex) ? order.statusIndex : 0) === 0 &&
        order.status !== "Cancelled"
          ? { ...order, status: "Cancelled" }
          : order
      )
    );

    setTrackingOrder((oldOrder) =>
      oldOrder && oldOrder.id === orderId
        ? { ...oldOrder, status: "Cancelled" }
        : oldOrder
    );
  };

  // Opens a clean invoice page that can be saved as a PDF from the browser print dialog.
  const downloadInvoice = (order) => {
    const invoiceWindow = window.open("", "_blank", "width=900,height=750");

    if (!invoiceWindow) {
      alert("Please allow pop-ups for this website to download your invoice.");
      return;
    }

    const escapeHtml = (value) =>
      String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[character]));

    const itemsHtml = (order.items || []).map((item) => `
      <tr>
        <td>${escapeHtml(item.emoji)} ${escapeHtml(item.name)}</td>
        <td class="number">${Number(item.quantity) || 0}</td>
        <td class="number">₹${Number(item.price) || 0}</td>
        <td class="number">₹${(Number(item.price) || 0) * (Number(item.quantity) || 0)}</td>
      </tr>
    `).join("");

    const customerInfo = order.customer || {};
    const status = order.status || "Confirmed";

    invoiceWindow.document.open();
    invoiceWindow.document.write(`<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Invoice MC-${escapeHtml(order.id)} - MediCart+</title>
        <style>
          * { box-sizing: border-box; }
          body { margin: 0; padding: 35px; font-family: Arial, sans-serif; color: #242424; background: #f4f5f7; }
          .invoice { max-width: 800px; margin: 0 auto; padding: 38px; background: #fff; border-radius: 12px; }
          .top { display: flex; justify-content: space-between; gap: 20px; border-bottom: 2px solid #e60023; padding-bottom: 22px; }
          h1 { margin: 0 0 7px; color: #e60023; font-size: 28px; }
          .muted { color: #666; font-size: 13px; line-height: 1.6; }
          .invoice-title { text-align: right; }
          h2 { margin: 26px 0 12px; font-size: 17px; }
          .details { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 24px; }
          .detail-box { padding: 15px; background: #fff6f7; border-radius: 8px; line-height: 1.7; overflow-wrap: anywhere; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 14px; }
          th, td { padding: 12px 9px; border-bottom: 1px solid #e8e8e8; text-align: left; }
          th { background: #f7f7f7; }
          .number { text-align: right; white-space: nowrap; }
          .totals { width: min(100%, 330px); margin: 20px 0 0 auto; }
          .total-row { display: flex; justify-content: space-between; padding: 8px 0; }
          .grand { margin-top: 5px; padding-top: 13px; border-top: 2px solid #222; font-size: 19px; font-weight: bold; }
          .status { display: inline-block; padding: 5px 10px; border-radius: 20px; background: #e8f8ed; color: #168344; font-weight: bold; font-size: 12px; }
          .footer { margin-top: 35px; padding-top: 18px; border-top: 1px solid #ddd; text-align: center; }
          .print-btn { display: block; margin: 22px auto 0; padding: 12px 22px; border: 0; border-radius: 7px; color: white; background: #e60023; font-weight: bold; cursor: pointer; }
          @media (max-width: 600px) { body { padding: 10px; } .invoice { padding: 18px; } .details { grid-template-columns: 1fr; } .top { flex-direction: column; } .invoice-title { text-align: left; } }
          @media print { body { padding: 0; background: white; } .invoice { max-width: none; padding: 0; border-radius: 0; } .print-btn { display: none; } }
        </style>
      </head>
      <body>
        <main class="invoice">
          <header class="top">
            <div>
              <h1>❤️ MediCart+</h1>
              <div class="muted">Everyday Health & Personal Care Essentials<br/>Demo portfolio store</div>
            </div>
            <div class="invoice-title">
              <h2 style="margin:0 0 8px">TAX / ORDER INVOICE</h2>
              <strong>Invoice: MC-${escapeHtml(order.id)}</strong><br/>
              <span class="muted">Date: ${escapeHtml(order.date)}</span>
            </div>
          </header>

          <section class="details">
            <div>
              <h2>Bill To</h2>
              <div class="detail-box">
                <strong>${escapeHtml(customerInfo.name)}</strong><br/>
                ${escapeHtml(customerInfo.phone)}<br/>
                ${escapeHtml(customerInfo.address)}<br/>
                ${escapeHtml(customerInfo.city)} - ${escapeHtml(customerInfo.pincode)}
              </div>
            </div>
            <div>
              <h2>Order Details</h2>
              <div class="detail-box">
                <strong>Order ID:</strong> MC-${escapeHtml(order.id)}<br/>
                <strong>Order Date:</strong> ${escapeHtml(order.date)}<br/>
                <strong>Order Status:</strong> <span class="status">${escapeHtml(status)}</span><br/>
                <strong>Payment:</strong> Demo order – no payment collected
              </div>
            </div>
          </section>

          <h2>Items Purchased</h2>
          <table>
            <thead><tr><th>Product</th><th class="number">Qty</th><th class="number">Price</th><th class="number">Amount</th></tr></thead>
            <tbody>${itemsHtml}</tbody>
          </table>

          <section class="totals">
            <div class="total-row"><span>Subtotal</span><strong>₹${Number(order.subtotal) || 0}</strong></div>
            <div class="total-row"><span>Delivery Charge</span><strong>${Number(order.delivery) === 0 ? "FREE" : `₹${Number(order.delivery) || 0}`}</strong></div>
            <div class="total-row grand"><span>Grand Total</span><strong>₹${Number(order.total) || 0}</strong></div>
          </section>

          <footer class="footer muted">
            <strong>Thank you for shopping with MediCart+!</strong><br/>
            This is a computer-generated invoice for a demo portfolio project.<br/>
            MediCart+ is not a real pharmacy or payment service.
          </footer>
          <button class="print-btn" onclick="window.print()">Download / Save as PDF</button>
        </main>
        <script>
          window.addEventListener("load", () => setTimeout(() => window.print(), 400));
        </script>
      </body>
      </html>`);
    invoiceWindow.document.close();
  };

  return (
    <div className="app">
      <style>{`
        .admin-login-wrap{max-width:100%;min-height:420px;display:flex;align-items:center;justify-content:center;padding:35px 16px;background:#fff8f9}
        .admin-login-card{width:100%;max-width:420px;padding:30px;background:#fff;border:1px solid #ffe1e6;border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.08);display:flex;flex-direction:column;gap:10px}
        .admin-login-icon{width:58px;height:58px;display:grid;place-items:center;background:#fff0f2;border-radius:16px;font-size:28px}
        .admin-login-eyebrow{margin:8px 0 0;color:#e60023;font-size:11px;letter-spacing:1.4px;font-weight:800}
        .admin-login-card h2{margin:0;color:#222;font-size:27px}.admin-login-description{margin:0 0 12px;color:#777;font-size:14px}
        .admin-login-card label{font-size:13px;font-weight:700;color:#444;margin-top:5px}
        .admin-login-card input{width:100%;padding:13px;border:1px solid #ddd;border-radius:9px;font:inherit;color:#222;background:#fff;outline-color:#e60023}
        .admin-login-submit,.admin-logout{border:0;border-radius:9px;padding:13px 16px;background:#e60023;color:#fff;font-weight:700;cursor:pointer}
        .admin-login-submit:disabled{opacity:.65;cursor:wait}.admin-login-error{margin:4px 0;color:#c00020;font-size:13px}
        .admin-login-cancel{border:0;background:transparent;color:#555;padding:9px;cursor:pointer;font-weight:600}
        .admin-heading-actions{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.admin-signed-in{font-size:12px;color:#666}
        .admin-logout{padding:10px 14px;background:#252525}
        @media(max-width:600px){.admin-login-card{padding:23px}.admin-heading-actions{justify-content:flex-end}}
        /* MediCart product layout and add-to-cart button polish. */
        .app{width:100%;max-width:1440px;margin:0 auto;position:relative;isolation:isolate;border:0!important;outline:0!important;box-shadow:none!important;}
        /* Watermark removed for a clean background. */
        /* Improve category heading and pill text contrast. */
        .app .categories h2{color:#242424!important;opacity:1!important;text-shadow:none!important;}
        .app .categories button{color:#333!important;-webkit-text-fill-color:#333!important;opacity:1!important;background:#fff!important;border:1px solid #dedede!important;font-weight:700!important;visibility:visible!important;}
        .app .categories button.active{color:#fff!important;-webkit-text-fill-color:#fff!important;background:#e60023!important;border-color:#e60023!important;}
        .app .categories button:hover:not(.active){color:#e60023!important;-webkit-text-fill-color:#e60023!important;border-color:#e60023!important;background:#fff7f8!important;}
        .product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;}
        .product-card{min-width:0;}
        .product-prices{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}
        .product-prices .add-to-cart-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:38px;padding:9px 15px;border:0;border-radius:9px;background:linear-gradient(135deg,#f20d35,#d90025);color:#fff;font-size:13px;font-weight:700;line-height:1;cursor:pointer;box-shadow:0 4px 10px rgba(230,0,35,.18);transition:transform .18s ease,box-shadow .18s ease,background .18s ease;}
        .product-prices .add-to-cart-btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 6px 14px rgba(230,0,35,.25);background:#c90020;}
        .product-prices .add-to-cart-btn:focus-visible{outline:3px solid rgba(230,0,35,.25);outline-offset:2px;}
        .product-prices .add-to-cart-btn:disabled{background:#b9b9b9;color:#fff;box-shadow:none;cursor:not-allowed;}
        @media(max-width:900px){.product-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;}}
        @media(max-width:560px){.app{padding-left:12px;padding-right:12px;}.product-grid{grid-template-columns:1fr;gap:16px;}.product-prices{align-items:flex-start;}}

        /* Keep the navbar controls aligned in one row on desktop. */
        .navbar{display:flex;flex-wrap:nowrap;align-items:center;gap:14px;}
        .navbar>h2{flex:0 0 auto;white-space:nowrap;}
        .navbar>input{flex:1 1 180px;min-width:120px;width:auto;}
        .navbar .nav-actions{display:flex;flex:0 0 auto;flex-wrap:nowrap;align-items:center;gap:8px;white-space:nowrap;}
        .navbar .nav-actions button{white-space:nowrap;}
        @media(max-width:650px){
          .navbar{flex-wrap:wrap;}
          .navbar>input{flex:1 1 100%;order:3;}
          .navbar .nav-actions{margin-left:auto;}
        }
        .tracking-section{max-width:900px;margin:40px auto;padding:30px;background:#fff;border-radius:18px;box-shadow:0 5px 25px rgba(0,0,0,.07)}
        .tracking-order-info{padding:20px;margin-bottom:25px;background:#fff5f6;border-radius:12px}
        .tracking-order-info h3{margin-bottom:8px}.tracking-order-info p{color:#777;margin-bottom:12px}
        .tracking-order-info h2{color:#e60023;margin-bottom:12px}
        .tracking-timeline{margin:30px 0;border-left:3px solid #eee;padding-left:25px}
        .tracking-step{position:relative;display:flex;align-items:flex-start;gap:15px;padding-bottom:30px;color:#999}
        .tracking-step:last-child{padding-bottom:0}
        .tracking-dot{position:absolute;left:-39px;width:27px;height:27px;border-radius:50%;background:#eee;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:13px}
        .tracking-step.completed{color:#159447}.tracking-step.completed .tracking-dot{background:#159447;color:white}
        .tracking-step p{font-size:13px;margin-top:5px}
        .tracking-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
        .tracking-actions button,.tracking-update-btn{border:none;padding:11px 17px;border-radius:8px;background:#e60023;color:white;font-weight:600;cursor:pointer}
        .tracking-actions .cancel-order-btn{background:#fff0f0;color:#d00020}
        .tracking-update-btn{width:100%;margin:10px 0 25px}
        .tracking-address{padding:18px;background:#f8f8f8;border-radius:10px;line-height:1.7}
        .cancelled-message{padding:25px;margin:20px 0;background:#fff0f0;color:#c00020;border-radius:12px}
        .delivered-message{padding:15px;margin-bottom:20px;color:#159447;background:#e7f9ed;border-radius:9px;font-weight:600}
        @media(max-width:600px){.tracking-section{margin:20px 12px;padding:18px}}
        .admin-dashboard{max-width:1100px;margin:40px auto;padding:28px;background:#fff;border-radius:18px;box-shadow:0 5px 25px rgba(0,0,0,.07)}
        .admin-heading{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:24px}
        .admin-heading p{font-size:12px;letter-spacing:1.5px;color:#e60023;font-weight:700;margin-bottom:6px}
        .admin-heading h2{margin:0}
        .admin-close{border:0;background:#f3f3f3;padding:10px 14px;border-radius:8px;cursor:pointer}
        .admin-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:25px}
        .admin-stat{padding:20px;border-radius:13px;background:#fff5f6;border:1px solid #ffe3e7}
        .admin-stat span{display:block;color:#666;font-size:13px;margin-bottom:10px}
        .admin-stat strong{font-size:27px;color:#242424}
        .admin-stat small{display:block;color:#777;margin-top:5px}
        .admin-status-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0 28px}
        .admin-status{padding:15px;border-radius:10px;background:#f7f8fa}
        .admin-status strong{display:block;font-size:22px;margin-bottom:4px}
        .admin-status span{font-size:13px;color:#666}
        .analytics-section{margin:28px 0;padding:20px;border:1px solid #f0e2e5;border-radius:14px;background:#fffdfd}
        .analytics-section h3{margin:0 0 15px;font-size:19px}
        .analytics-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:18px}
        .analytics-card{padding:16px;border-radius:11px;background:#fff5f6;border:1px solid #ffe3e7}
        .analytics-card span{display:block;color:#666;font-size:13px}.analytics-card strong{display:block;font-size:24px;margin-top:7px;color:#222}
        .analytics-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:18px}
        .analytics-panel{padding:16px;border:1px solid #eee;border-radius:11px;min-width:0}
        .analytics-panel h4{margin:0 0 14px;font-size:15px}
        .sales-bars{display:flex;align-items:flex-end;gap:10px;height:155px;padding-top:10px}
        .sales-bar-item{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px}
        .sales-bar{width:100%;max-width:34px;min-height:3px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#ff7189,#e60023)}
        .sales-bar-item small{font-size:11px;color:#777}.sales-bar-item b{font-size:10px;color:#555;font-weight:600}
        .best-seller-row{margin:12px 0}.best-seller-top{display:flex;justify-content:space-between;gap:8px;font-size:12px;margin-bottom:6px}.best-seller-track{height:8px;border-radius:10px;background:#f1f1f1;overflow:hidden}.best-seller-fill{height:100%;border-radius:10px;background:#e60023}
        .analytics-empty{padding:18px;text-align:center;color:#888;background:#fafafa;border-radius:9px;font-size:13px}
        @media(max-width:650px){.analytics-grid{grid-template-columns:1fr}.analytics-summary{grid-template-columns:1fr 1fr}.analytics-section{padding:14px}}
        .admin-orders-title{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:20px 0 14px}
        .admin-order-card{border:1px solid #eee;border-radius:12px;padding:17px;margin-bottom:12px}
        .admin-order-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:9px}
        .admin-order-meta{color:#777;font-size:13px;line-height:1.7}
        .admin-order-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:13px}
        .admin-order-actions button{border:0;border-radius:8px;padding:9px 13px;background:#e60023;color:#fff;font-weight:600;cursor:pointer}
        .admin-order-actions button.secondary{background:#f1f1f1;color:#333}
        .admin-empty{padding:25px;text-align:center;color:#777;background:#f8f8f8;border-radius:10px}
        .product-admin-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:28px 0 14px}
        .product-admin-toolbar button,.product-admin-actions button{border:0;border-radius:8px;padding:10px 14px;background:#e60023;color:#fff;font-weight:600;cursor:pointer}
        .product-admin-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
        .product-admin-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px;border:1px solid #eee;border-radius:11px}
        .product-admin-card strong{display:block}.product-admin-card small{color:#777;display:block;margin-top:4px}
        .product-admin-actions{display:flex;gap:7px;flex-wrap:wrap}.product-admin-actions button.secondary{background:#f1f1f1;color:#333}.product-admin-actions button.danger{background:#fff0f0;color:#c00020}
        .product-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:18px;margin:14px 0 22px;background:#fff8f9;border:1px solid #ffe1e6;border-radius:12px}
        .product-form label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#444}
        .product-form input,.product-form select,.product-form textarea{width:100%;padding:11px;border:1px solid #ddd;border-radius:7px;font:inherit;background:#fff;color:#222!important;-webkit-text-fill-color:#222;caret-color:#e60023;opacity:1}.product-form input::placeholder,.product-form textarea::placeholder{color:#888!important;-webkit-text-fill-color:#888;opacity:1}.product-form input:focus,.product-form select:focus,.product-form textarea:focus{outline:2px solid #ffb6c2;border-color:#e60023}
        .product-form .full{grid-column:1/-1}.product-form-actions{display:flex;gap:9px;flex-wrap:wrap}.product-form-actions button{border:0;border-radius:8px;padding:11px 16px;background:#e60023;color:#fff;font-weight:600;cursor:pointer}.product-form-actions button.secondary{background:#eee;color:#333}
        @media(max-width:650px){.product-admin-list{grid-template-columns:1fr}.product-form{grid-template-columns:1fr}.product-form .full{grid-column:auto}.product-admin-card{align-items:flex-start;flex-direction:column}}
        @media(max-width:760px){.admin-dashboard{margin:20px 12px;padding:18px}.admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:480px){.admin-status-grid{grid-template-columns:1fr}.admin-stat strong{font-size:23px}}
        /* Product-specific catalogue illustrations */
        .product-image{min-height:170px;display:flex;align-items:center;justify-content:center;padding:18px 22px;position:relative;overflow:hidden}
        .product-image .illustration{width:100%;min-height:132px;display:flex;align-items:center;justify-content:center;font-size:inherit;filter:none}
        .product-visual{display:block;width:148px;height:148px;max-width:100%;filter:drop-shadow(0 9px 9px rgba(50,55,75,.13))}
        .product-card:hover .illustration{transform:scale(1.045);filter:none}
        .modal-product-image{padding:22px;overflow:hidden}
        .modal-product-image .product-visual{width:min(100%,220px);height:auto;max-height:230px}
        @media(max-width:600px){.product-image{min-height:160px}.product-visual{width:136px;height:136px}}

      `}</style>

      <div className="topbar">
        🚚 Free delivery on demo orders above ₹499
        <span>🎁 20% OFF on Medicines</span>
      </div>

      <nav className="navbar">
        <h2>❤️ Medi<span>Cart+</span></h2>
        <input
          type="text"
          placeholder="Search health essentials..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="nav-actions">
          <button type="button" className="orders-nav-btn" onClick={openOrders}>
            📦 Orders
          </button>
          {isAdminSignedIn ? (
            <>
              <button type="button" className="orders-nav-btn" onClick={openAdmin}>
                📊 Admin Dashboard
              </button>
              <button type="button" className="admin-logout" onClick={handleAdminLogout}>
                ↪ Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              className="orders-nav-btn"
              onClick={openAdmin}
              disabled={!adminAuthReady}
              title={adminAuthReady ? "Open secure administrator login" : "Checking administrator session"}
            >
              {adminAuthReady ? "🔐 Admin Login" : "Checking Admin..."}
            </button>
          )}
          <button type="button" className="cart-button" onClick={openCart}>
            🛒 Cart ({totalItems})
          </button>
        </div>
      </nav>

      {showCart && (
        <div className="cart-panel">
          <div className="cart-header">
            <h2>My Cart 🛒</h2>
            <button onClick={() => setShowCart(false)}>✕</button>
          </div>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-product-info">
                    <span>{item.emoji}</span>
                    <div><strong>{item.name}</strong><p>₹{item.price} per item</p></div>
                  </div>
                  <div className="cart-actions">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <strong>{item.quantity}</strong>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                  <strong className="item-total">₹{item.price * item.quantity}</strong>
                </div>
              ))}
              <h3>Subtotal: ₹{subtotal}</h3>
              <p>Delivery: {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</p>
              <h3>Total: ₹{grandTotal}</h3>
              <button className="checkout-main-btn" onClick={openCheckout}>
                Proceed to Checkout →
              </button>
            </>
          )}
        </div>
      )}

      <section className="hero">
        <div>
          <p className="tagline">YOUR HEALTH, OUR PRIORITY ❤️</p>
          <h1>Care for yourself.<br /><span>Every single day.</span></h1>
          <p>Discover everyday health and personal care essentials in one convenient place.</p>
          <a href="#products" className="shop-button">Explore Products →</a>
        </div>
        <div className="hero-art">🩺 💊 ❤️</div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        {["All", "Health Devices", "First Aid", "Personal Care"].map((item) => (
          <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </section>

      <section className="products" id="products">
        <div className="section-heading">
          <div><p>OUR COLLECTION</p><h2>Popular Health Essentials</h2><span>Quality care for your everyday needs.</span></div>
          <div className="wishlist-count">❤️ Wishlist: {wishlist.length}</div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className={`product-image ${product.color}`}>
                <span className="product-badge">{product.badge}</span>
                <button className="wishlist-btn" onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist">
                  {wishlist.includes(product.id) ? "❤️" : "🤍"}
                </button>
                <div className="illustration"><ProductVisual product={product} /></div>
              </div>
              <div className="product-details">
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <div className="product-rating">⭐ {product.rating}<span>({product.reviews} reviews)</span></div>
                <small className="product-stock-label">{Number(product.stock ?? 20) <= 0 ? "❌ Out of Stock" : Number(product.stock ?? 20) <= 5 ? `⚠️ Only ${product.stock} left` : `In Stock: ${product.stock}`}</small>
                <div className="product-prices">
                  <div><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del></div>
                  <button className="add-to-cart-btn" type="button" disabled={Number(product.stock ?? 20) <= 0} onClick={() => addToCart(product)}>{Number(product.stock ?? 20) <= 0 ? "Out of Stock" : "🛒 Add"}</button>
                </div>
                <button className="view-details-btn" onClick={() => setSelectedProduct(product)}>View Details →</button>
              </div>
            </div>
          ))}
        </div>
        {filteredProducts.length === 0 && <p className="no-products">No products found.</p>}
      </section>

      {selectedProduct && (
        <div className="product-modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
            <div className={`modal-product-image ${selectedProduct.color}`}><ProductVisual product={selectedProduct} /></div>
            <div className="modal-product-info">
              <p className="product-category">{selectedProduct.category}</p>
              <h2>{selectedProduct.name}</h2>
              <div className="product-rating">⭐ {selectedProduct.rating}<span>({selectedProduct.reviews} reviews)</span></div>
              <p className="modal-description">{selectedProduct.description}</p>
              <h3>Product Features</h3>
              <ul>{selectedProduct.features.map((feature, index) => <li key={index}>✓ {feature}</li>)}</ul>
              <div className="modal-price"><strong>₹{selectedProduct.price}</strong><del>₹{selectedProduct.oldPrice}</del></div>
              <button className="modal-add-btn" disabled={Number(selectedProduct.stock ?? 20) <= 0} onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                {Number(selectedProduct.stock ?? 20) <= 0 ? "Out of Stock" : "🛒 Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showCheckout && (
        <section className="checkout-section" id="checkout-section">
          <div className="checkout-heading">
            <div><p>SECURE YOUR ORDER</p><h2>Checkout</h2></div>
            <button onClick={() => setShowCheckout(false)}>✕ Close</button>
          </div>
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handlePlaceOrder}>
              <h3>📍 Delivery Information</h3>
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} required minLength={2} />
              <label>Mobile Number</label>
              <input type="tel" placeholder="10-digit mobile number" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} pattern="[6-9][0-9]{9}" required />
              <label>Full Address</label>
              <textarea placeholder="House number, street, area..." value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} required minLength={5} rows={3} />
              <label>City</label>
              <input type="text" placeholder="Enter your city" value={customer.city} onChange={(e) => setCustomer({ ...customer, city: e.target.value })} required />
              <label>PIN Code</label>
              <input type="text" placeholder="6-digit PIN code" value={customer.pincode} onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })} pattern="[0-9]{6}" required />
              <button type="submit" className="place-order-btn">Place Order - ₹{grandTotal}</button>
              <p className="demo-payment-note">Demo checkout only. No real payment will be collected.</p>
            </form>

            <div className="order-summary">
              <h3>🧾 Order Summary</h3>
              {cart.map((item) => (
                <div className="summary-item" key={item.id}>
                  <span>{item.emoji} {item.name} × {item.quantity}</span>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
              <div className="summary-divider" />
              <div className="summary-row"><span>Subtotal</span><strong>₹{subtotal}</strong></div>
              <div className="summary-row"><span>Delivery Charge</span><strong>{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</strong></div>
              <div className="summary-row summary-total"><span>Grand Total</span><strong>₹{grandTotal}</strong></div>
              <p className="free-delivery-note">
                {subtotal >= 499 ? "🎉 You have unlocked free delivery!" : `Add ₹${499 - subtotal} more to get free delivery.`}
              </p>
            </div>
          </div>
        </section>
      )}

      {orderPlaced && (
        <section className="order-success" id="order-success">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, {orderPlaced.customer.name}!</p>
          <div className="success-order-details">
            <p><strong>Order ID:</strong> MC-{orderPlaced.id}</p>
            <p><strong>Order Date:</strong> {orderPlaced.date}</p>
            <p><strong>Mobile:</strong> {orderPlaced.customer.phone}</p>
            <p><strong>Delivery Address:</strong> {orderPlaced.customer.address}, {orderPlaced.customer.city} - {orderPlaced.customer.pincode}</p>
            <p><strong>Total Amount:</strong> ₹{orderPlaced.total}</p>
            <p><strong>Status:</strong> {orderPlaced.status}</p>
          </div>
          <div className="invoice-action-row">
            <button className="checkout-main-btn" onClick={() => downloadInvoice(orderPlaced)}>🧾 Download Invoice (PDF)</button>
            <button className="checkout-main-btn" onClick={() => setOrderPlaced(null)}>Continue Shopping</button>
          </div>
        </section>
      )}

      {showOrders && (
        <section className="order-history" id="order-history">
          <div className="checkout-heading">
            <h2>📦 My Orders</h2>
            <button onClick={() => setShowOrders(false)}>✕ Close</button>
          </div>
          {orders.length === 0 ? (
            <p className="empty-orders">No orders yet. Your orders will appear here.</p>
          ) : (
            orders.map((order) => (
              <div className="history-card" key={order.id}>
                <div className="history-header">
                  <strong>Order MC-{order.id}</strong>
                  <span className="order-status">{order.status || "Confirmed"}</span>
                </div>
                <p>{order.date}</p>
                {order.items.map((item) => (
                  <div className="summary-item" key={item.id}>
                    <span>{item.emoji} {item.name} × {item.quantity}</span>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
                <div className="summary-row summary-total"><span>Order Total</span><strong>₹{order.total}</strong></div>
                <p className="history-delivery">Delivery to: {order.customer.city} - {order.customer.pincode}</p>
                <div className="tracking-actions">
                  <button onClick={() => downloadInvoice(order)}>🧾 Download Invoice</button>
                  <button onClick={() => trackOrder(order)}>Track Order →</button>
                  {(Number.isInteger(order.statusIndex) ? order.statusIndex : 0) === 0 && order.status !== "Cancelled" && (
                    <button className="cancel-order-btn" onClick={() => cancelOrder(order.id)}>Cancel Order</button>
                  )}
                </div>
              </div>
            ))
          )}
        </section>
      )}

      {showAdminLogin && !adminUser && (
        <section className="admin-login-wrap">
          <form className="admin-login-card" onSubmit={handleAdminLogin}>
            <div className="admin-login-icon">🔐</div>
            <p className="admin-login-eyebrow">MEDICART+ SECURE ACCESS</p>
            <h2>Admin Login</h2>
            <p className="admin-login-description">Sign in with your authorised administrator account.</p>
            <label htmlFor="admin-email">Admin Email</label>
            <input
              id="admin-email"
              type="email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              autoComplete="username"
              required
            />
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter your Supabase password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            {adminLoginError && <p className="admin-login-error" role="alert">{adminLoginError}</p>}
            <button className="admin-login-submit" type="submit" disabled={adminLoginLoading}>
              {adminLoginLoading ? "Signing in..." : "Login to Dashboard →"}
            </button>
            <button className="admin-login-cancel" type="button" onClick={() => setShowAdminLogin(false)}>← Back to Store</button>
          </form>
        </section>
      )}

      {adminAuthReady && showAdmin && adminUser?.email?.trim().toLowerCase() === "vishal301206@gmail.com" && (
        <section className="admin-dashboard" id="admin-dashboard">
          <div className="admin-heading">
            <div>
              <p>MEDICART+ CONTROL CENTER</p>
              <h2>📊 Admin Dashboard</h2>
            </div>
            <div className="admin-heading-actions"><span className="admin-signed-in">{adminUser.email}</span><button className="admin-close" onClick={() => setShowAdmin(false)}>✕ Close</button></div>
          </div>

          <div className="admin-stats">
            <div className="admin-stat">
              <span>Total Orders</span>
              <strong>{orders.length}</strong>
              <small>All demo orders</small>
            </div>
            <div className="admin-stat">
              <span>Total Sales</span>
              <strong>₹{totalSales.toLocaleString("en-IN")}</strong>
              <small>Excludes cancelled orders</small>
            </div>
            <div className="admin-stat">
              <span>Total Products</span>
              <strong>{products.length}</strong>
              <small>Products in catalogue</small>
            </div>
            <div className="admin-stat">
              <span>Pending Orders</span>
              <strong>{pendingOrders}</strong>
              <small>Confirmed, packed or shipped</small>
            </div>
          </div>

          <section className="analytics-section">
            <h3>📊 Sales Analytics</h3>
            <div className="analytics-summary">
              <div className="analytics-card"><span>Today's Sales</span><strong>₹{todaySales.toLocaleString("en-IN")}</strong><span>{todayOrders.length} order(s) today</span></div>
              <div className="analytics-card"><span>This Month's Sales</span><strong>₹{monthSales.toLocaleString("en-IN")}</strong><span>{monthOrders.length} order(s) this month</span></div>
            </div>
            <div className="analytics-grid">
              <div className="analytics-panel">
                <h4>Last 7 Days — Daily Revenue</h4>
                {activeOrders.length === 0 ? <div className="analytics-empty">Sales chart will appear after your first order.</div> : (
                  <div className="sales-bars">
                    {lastSevenDays.map((day, index) => (
                      <div className="sales-bar-item" key={`${day.label}-${index}`} title={`₹${day.sales} · ${day.count} order(s)`}>
                        <b>{day.sales > 0 ? `₹${day.sales}` : "—"}</b>
                        <div className="sales-bar" style={{ height: `${Math.max(day.sales > 0 ? 8 : 2, (day.sales / maxDailySales) * 100)}%` }} />
                        <small>{day.label}</small>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="analytics-panel">
                <h4>🏆 Best-Selling Products</h4>
                {bestSellingProducts.length === 0 ? <div className="analytics-empty">Best sellers will appear after orders are placed.</div> : bestSellingProducts.map((item) => (
                  <div className="best-seller-row" key={item.id}>
                    <div className="best-seller-top"><strong>{item.emoji} {item.name}</strong><span>{item.quantity} sold</span></div>
                    <div className="best-seller-track"><div className="best-seller-fill" style={{ width: `${(item.quantity / maxBestSellerQty) * 100}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <p className="admin-order-meta" style={{marginTop:12}}>Analytics are calculated from demo orders saved in this browser. Cancelled orders are excluded.</p>
          </section>

          <div className="admin-orders-title">
            <h3>Order Overview</h3>
            <span className="admin-order-meta">{orders.length} order(s)</span>
          </div>
          <div className="admin-status-grid">
            <div className="admin-status"><strong>{deliveredOrders}</strong><span>✅ Delivered</span></div>
            <div className="admin-status"><strong>{pendingOrders}</strong><span>⏳ In Progress</span></div>
            <div className="admin-status"><strong>{cancelledOrders}</strong><span>❌ Cancelled</span></div>
          </div>

          <div className="admin-orders-title">
            <h3>All Orders Management</h3>
          </div>
          {orders.length === 0 ? (
            <div className="admin-empty">No orders yet. Place a demo order to see it here.</div>
          ) : (
            orders.map((order) => (
              <div className="admin-order-card" key={order.id}>
                <div className="admin-order-top">
                  <strong>Order MC-{order.id}</strong>
                  <span className="order-status">{order.status || "Confirmed"}</span>
                </div>
                <div className="admin-order-meta">
                  <strong>{order.customer?.name || "Customer"}</strong> · {order.date}<br />
                  {order.items?.length || 0} product type(s) · Total: ₹{Number(order.total) || 0}<br />
                  Delivery: {order.customer?.city || ""} - {order.customer?.pincode || ""}
                </div>
                <div className="admin-order-actions">
                  <button onClick={() => downloadInvoice(order)}>🧾 Invoice</button>
                  <button className="secondary" onClick={() => { setShowAdmin(false); trackOrder(order); }}>🚚 Track Order</button>
                </div>
              </div>
            ))
          )}
          <section className="analytics-section customer-management-section">
            <div className="admin-orders-title">
              <h3>👥 Customer Management</h3>
              <span className="admin-order-meta">{customerDirectory.length} customer(s)</span>
            </div>
            <input
              type="search"
              aria-label="Search customers"
              placeholder="Search by customer name, phone, city or PIN code..."
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
              style={{ width: "100%", maxWidth: 460, padding: "12px", margin: "10px 0 16px", border: "1px solid #ddd", borderRadius: 8, color: "#222", background: "#fff" }}
            />
            {filteredCustomers.length === 0 ? (
              <div className="admin-empty">{customerDirectory.length === 0 ? "No customers yet. Customer details will appear after a demo order is placed." : "No customers match your search."}</div>
            ) : (
              <div className="customer-admin-list" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 12 }}>
                {filteredCustomers.map((person) => (
                  <article className="admin-order-card" key={person.key}>
                    <div className="admin-order-top">
                      <strong>👤 {person.name}</strong>
                      <span className="order-status">{person.orders.length} order(s)</span>
                    </div>
                    <div className="admin-order-meta">
                      <strong>Phone:</strong> {person.phone || "Not available"}<br />
                      <strong>Address:</strong> {person.address || "Not available"}<br />
                      <strong>City:</strong> {person.city || "—"} · {person.pincode || "—"}<br />
                      <strong>Total spent:</strong> ₹{person.totalSpent.toLocaleString("en-IN")}
                    </div>
                    <details style={{ marginTop: 10 }}>
                      <summary style={{ cursor: "pointer", fontWeight: 600 }}>View Order History</summary>
                      <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                        {person.orders.slice().sort((a, b) => (getOrderDate(b)?.getTime() || 0) - (getOrderDate(a)?.getTime() || 0)).map((order) => (
                          <div key={order.id} style={{ padding: 9, borderRadius: 7, background: "#f7f8fa", fontSize: 13 }}>
                            <strong>Order MC-{order.id}</strong><br />
                            {order.date} · ₹{Number(order.total) || 0}<br />
                            Status: {order.status || "Confirmed"}
                          </div>
                        ))}
                      </div>
                    </details>
                  </article>
                ))}
              </div>
            )}
            <p className="admin-order-meta" style={{ marginTop: 12 }}>Customer records are grouped from demo orders saved in this browser. This dashboard is not a secure, multi-user customer database.</p>
          </section>

          <div className="admin-status-grid stock-summary-grid">
            <div className="admin-status"><strong>{products.reduce((sum, product) => sum + Number(product.stock ?? 20), 0)}</strong><span>📦 Total Stock Units</span></div>
            <div className="admin-status"><strong>{lowStockProducts}</strong><span>⚠️ Low Stock (1–5)</span></div>
            <div className="admin-status"><strong>{outOfStockProducts}</strong><span>❌ Out of Stock</span></div>
          </div>
          <div className="product-admin-toolbar">
            <h3>🛍️ Product Management</h3>
            <button type="button" onClick={startAddProduct}>＋ Add Product</button>
          </div>

          {showProductForm && (
            <form className="product-form" onSubmit={saveProduct}>
              <h3 className="full">{editingProductId !== null ? "Edit Product" : "Add New Product"}</h3>
              <label>Product Name<input value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} placeholder="Enter product name" required /></label>
              <label>Category<select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}><option>Health Devices</option><option>First Aid</option><option>Personal Care</option></select></label>
              <label>Selling Price (₹)<input type="number" min="1" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} placeholder="199" required /></label>
              <label>Old Price (₹) <small style={{fontWeight:400,color:"#777"}}>Optional</small><input type="number" min="1" value={productForm.oldPrice} onChange={(e) => setProductForm({ ...productForm, oldPrice: e.target.value })} placeholder="Leave blank to use selling price" /></label>
              <label>Stock Quantity<input type="number" min="0" step="1" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} placeholder="20" required /></label>
              <label>Product Emoji<input value={productForm.emoji} onChange={(e) => setProductForm({ ...productForm, emoji: e.target.value })} placeholder="🩺" /></label>
              <label>Badge<input value={productForm.badge} onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })} placeholder="NEW" /></label>
              <label className="full">Description<textarea rows="2" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} placeholder="Short product description" /></label>
              <div className="product-form-actions full">
                <button type="submit">{editingProductId !== null ? "Save Changes" : "Add Product"}</button>
                <button type="button" className="secondary" onClick={() => { setShowProductForm(false); setEditingProductId(null); }}>Cancel</button>
              </div>
            </form>
          )}

          {products.length === 0 ? (
            <div className="admin-empty">No products in the catalogue. Click Add Product to create one.</div>
          ) : (
            <div className="product-admin-list">
              {products.map((product) => (
                <div className="product-admin-card" key={product.id}>
                  <div><strong>{product.emoji} {product.name}</strong><small>{product.category} · ₹{product.price} · Old price ₹{product.oldPrice}</small><small className={Number(product.stock ?? 20) <= 0 ? "stock-out" : Number(product.stock ?? 20) <= 5 ? "stock-low" : "stock-ok"}>{Number(product.stock ?? 20) <= 0 ? "Out of Stock" : Number(product.stock ?? 20) <= 5 ? `Low Stock: ${product.stock} left` : `Stock: ${product.stock}`}</small><label className="stock-edit-label">Update Stock<input aria-label={`Stock quantity for ${product.name}`} type="number" min="0" step="1" value={product.stock ?? 20} onChange={(e) => updateProductStock(product.id, e.target.value)} /></label></div>
                  <div className="product-admin-actions">
                    <button type="button" className="secondary" onClick={() => startEditProduct(product)}>✏️ Edit</button>
                    <button type="button" className="danger" onClick={() => deleteProduct(product)}>🗑️ Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="admin-order-meta">Product changes are saved in this browser. Demo dashboard only; this is not a secure, multi-user admin system.</p>
          <p className="admin-order-meta">Order figures are calculated from orders saved in this browser. This is not a secure, multi-user admin system.</p>
        </section>
      )}

      {trackingOrder && (
        <section className="tracking-section" id="tracking-section">
          <div className="checkout-heading">
            <div><p>ORDER INFORMATION</p><h2>Track Your Order 🚚</h2></div>
            <button onClick={() => setTrackingOrder(null)}>✕ Close</button>
          </div>
          <div className="tracking-order-info">
            <h3>Order MC-{trackingOrder.id}</h3>
            <p>Placed on: {trackingOrder.date}</p>
            <h2>₹{trackingOrder.total}</h2>
            <span className="order-status">{trackingOrder.status}</span>
          </div>
          {trackingOrder.status === "Cancelled" ? (
            <div className="cancelled-message"><h3>❌ Order Cancelled</h3><p>This demo order has been cancelled.</p></div>
          ) : (
            <>
              <div className="tracking-timeline">
                {trackingStages.map((stage, index) => {
                  const currentIndex = Number.isInteger(trackingOrder.statusIndex) ? trackingOrder.statusIndex : 0;
                  const completed = index <= currentIndex;
                  return (
                    <div className={`tracking-step ${completed ? "completed" : ""}`} key={stage}>
                      <div className="tracking-dot">{completed ? "✓" : index + 1}</div>
                      <div><strong>{stage}</strong><p>{completed ? "Stage completed" : "Waiting for next stage"}</p></div>
                    </div>
                  );
                })}
              </div>
              {(Number.isInteger(trackingOrder.statusIndex) ? trackingOrder.statusIndex : 0) < 3 ? (
                <button className="tracking-update-btn" onClick={() => updateOrderStatus(trackingOrder.id)}>
                  Update Demo Status →
                </button>
              ) : (
                <p className="delivered-message">🎉 Your order has been delivered!</p>
              )}
            </>
          )}
          <div className="tracking-address">
            <h3>📍 Delivery Address</h3>
            <p>{trackingOrder.customer.address}</p>
            <p>{trackingOrder.customer.city} - {trackingOrder.customer.pincode}</p>
          </div>
        </section>
      )}

      <section className="banner">
        <h2>Healthy habits start here ❤️</h2>
        <p>Small steps. Better care.</p>
      </section>

      <footer>
        <h2>❤️ MediCart+</h2>
        <p>Demo portfolio project. Not a real pharmacy or medicine store.</p>
        <p>© 2026 MediCart. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

