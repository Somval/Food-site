import { useState } from "react";

/* ─── SVG Icon Components ─── */
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconCart = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);
const IconClock = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IconPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconMinus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconTrash = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
  </svg>
);
const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IconCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const IconStar = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const IconMapPin = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconInstagram = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
);
const IconTwitter = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 8v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
  </svg>
);
const IconFacebook = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);
const IconPhone = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.7A2 2 0 012.17 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.61-.61a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
  </svg>
);
const IconMail = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);

/* ─── Real food photos from Unsplash ─── */
const FOOD_IMAGES = {
  // Pastries
  1:  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=280&fit=crop", // butter croissant
  2:  "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&h=280&fit=crop", // almond danish
  3:  "https://images.unsplash.com/photo-1509365390695-33aee754301f?w=400&h=280&fit=crop", // cinnamon roll
  4:  "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400&h=280&fit=crop", // pain au chocolat
  5:  "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=280&fit=crop", // blueberry muffin
  6:  "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&h=280&fit=crop", // sourdough loaf
  // Food
  7:  "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=280&fit=crop", // grilled chicken wrap
  8:  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=280&fit=crop", // classic beef burger
  9:  "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=280&fit=crop", // margherita pizza
  10: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=280&fit=crop", // pasta carbonara
  11: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=280&fit=crop", // grilled salmon bowl
  12: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=280&fit=crop", // veggie stir fry
  // Beverages
  13: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop", // flat white
  14: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=280&fit=crop", // matcha latte
  15: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=280&fit=crop", // cold brew
  16: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=280&fit=crop", // mango smoothie
  17: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&h=280&fit=crop", // sparkling lemonade
  18: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=280&fit=crop", // masala chai
  // Desserts
  19: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=280&fit=crop", // creme brulee
  20: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=280&fit=crop", // chocolate fondant
  21: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=280&fit=crop", // mango cheesecake
  22: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=280&fit=crop", // tiramisu
  // Snacks
  23: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=280&fit=crop", // truffle fries
  24: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=280&fit=crop", // chicken sliders
  25: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=280&fit=crop", // bruschetta
  26: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=280&fit=crop", // cheese charcuterie
  // Salads
  27: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=280&fit=crop", // caesar salad
  28: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&h=280&fit=crop", // pumpkin soup
  29: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=280&fit=crop", // poke bowl
  30: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&h=280&fit=crop", // tom yum soup
};

/* ─── Category thumbnail photos ─── */
const CATEGORY_PHOTOS = {
  pastries:  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=400&fit=crop",
  food:      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
  beverages: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  desserts:  "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&h=400&fit=crop",
  snacks:    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
  salads:    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
};

/* ─── Data ─── */
const CATEGORIES = [
  { id: "all",       label: "All Items" },
  { id: "pastries",  label: "Pastries & Baked Goods" },
  { id: "food",      label: "Main Dishes" },
  { id: "beverages", label: "Beverages" },
  { id: "desserts",  label: "Desserts" },
  { id: "snacks",    label: "Snacks & Sides" },
  { id: "salads",    label: "Salads & Soups" },
];

const MENU_ITEMS = [
  { id: 1,  category: "pastries",  name: "Butter Croissant",        description: "Classic French croissant with 72 layers of laminated dough, golden and flaky.",                          price: 3.50,  tag: "Bestseller",  prepTime: "5 min"  },
  { id: 2,  category: "pastries",  name: "Almond Danish",           description: "Sweet pastry filled with almond frangipane and topped with toasted sliced almonds.",                     price: 4.25,  tag: "Popular",     prepTime: "5 min"  },
  { id: 3,  category: "pastries",  name: "Cinnamon Roll",           description: "Soft, pillowy roll swirled with cinnamon sugar, finished with a cream cheese glaze.",                    price: 4.75,  tag: null,          prepTime: "8 min"  },
  { id: 4,  category: "pastries",  name: "Pain au Chocolat",        description: "Buttery croissant dough wrapped around two premium dark chocolate batons.",                              price: 4.50,  tag: "New",         prepTime: "5 min"  },
  { id: 5,  category: "pastries",  name: "Blueberry Muffin",        description: "Moist, tender muffin bursting with fresh blueberries and a crunchy turbinado sugar top.",               price: 3.25,  tag: null,          prepTime: "3 min"  },
  { id: 6,  category: "pastries",  name: "Sourdough Loaf",          description: "Artisan sourdough with a crackling crust and open, tangy crumb. Stone-baked daily.",                    price: 8.50,  tag: "Artisan",     prepTime: "10 min" },
  { id: 7,  category: "food",      name: "Grilled Chicken Wrap",    description: "Herb-marinated grilled chicken, avocado, romaine, and chipotle mayo in a toasted flour wrap.",          price: 12.50, tag: "Popular",     prepTime: "15 min" },
  { id: 8,  category: "food",      name: "Classic Beef Burger",     description: "8oz prime beef patty, aged cheddar, caramelized onions, pickles, and house sauce on a brioche bun.",    price: 14.00, tag: "Bestseller",  prepTime: "18 min" },
  { id: 9,  category: "food",      name: "Margherita Pizza",        description: "San Marzano tomato base, fresh mozzarella di bufala, basil, and extra virgin olive oil.",               price: 15.50, tag: null,          prepTime: "20 min" },
  { id: 10, category: "food",      name: "Pasta Carbonara",         description: "Al dente spaghetti, guanciale, Pecorino Romano, and a silky egg yolk sauce.",                           price: 13.75, tag: "Chef's Pick",  prepTime: "15 min" },
  { id: 11, category: "food",      name: "Grilled Salmon Bowl",     description: "Pan-seared salmon fillet over jasmine rice with white miso glaze and sesame-dressed greens.",           price: 17.50, tag: "Healthy",     prepTime: "20 min" },
  { id: 12, category: "food",      name: "Veggie Stir Fry",         description: "Seasonal vegetables wok-tossed in ginger-garlic sauce, served over fragrant steamed rice.",             price: 11.00, tag: "Vegan",       prepTime: "12 min" },
  { id: 13, category: "beverages", name: "Flat White",              description: "Velvety microfoam poured over a double ristretto shot. The perfect espresso-to-milk ratio.",            price: 4.50,  tag: "Bestseller",  prepTime: "5 min"  },
  { id: 14, category: "beverages", name: "Matcha Latte",            description: "Ceremonial grade matcha whisked smooth with steamed oat milk and a touch of raw honey.",                price: 5.25,  tag: "Popular",     prepTime: "5 min"  },
  { id: 15, category: "beverages", name: "Cold Brew",               description: "18-hour steeped cold brew, smooth and bold. Served over ice with optional heavy cream.",               price: 4.75,  tag: null,          prepTime: "2 min"  },
  { id: 16, category: "beverages", name: "Fresh Mango Smoothie",    description: "Blended Alphonso mango, banana, coconut milk, and a squeeze of fresh lime.",                           price: 6.50,  tag: "New",         prepTime: "5 min"  },
  { id: 17, category: "beverages", name: "Sparkling Lemonade",      description: "House-pressed lemons, raw cane sugar, sparkling water, and fresh mint sprigs.",                        price: 4.00,  tag: null,          prepTime: "3 min"  },
  { id: 18, category: "beverages", name: "Masala Chai",             description: "Spiced black tea simmered with cardamom, ginger, cinnamon, and whole milk.",                           price: 4.25,  tag: null,          prepTime: "7 min"  },
  { id: 19, category: "desserts",  name: "Crème Brûlée",            description: "Classic vanilla custard set in a ramekin, finished with a perfectly caramelized amber crust.",         price: 7.50,  tag: "Signature",   prepTime: "5 min"  },
  { id: 20, category: "desserts",  name: "Dark Chocolate Fondant",  description: "Warm molten chocolate cake with a liquid center, served with vanilla bean ice cream.",                 price: 8.00,  tag: "Bestseller",  prepTime: "12 min" },
  { id: 21, category: "desserts",  name: "Mango Cheesecake",        description: "New York-style cheesecake with a fresh mango coulis and a buttered digestive biscuit base.",           price: 7.00,  tag: "New",         prepTime: "5 min"  },
  { id: 22, category: "desserts",  name: "Tiramisu",                description: "Espresso-soaked ladyfingers layered with mascarpone cream and dusted generously with cocoa.",          price: 7.25,  tag: "Classic",     prepTime: "5 min"  },
  { id: 23, category: "snacks",    name: "Truffle Fries",           description: "Crispy shoestring fries tossed in white truffle oil, shaved Parmesan, and fresh chives.",             price: 7.50,  tag: "Popular",     prepTime: "10 min" },
  { id: 24, category: "snacks",    name: "Chicken Sliders",         description: "Mini brioche buns with crispy fried chicken, house slaw, and sriracha honey glaze.",                   price: 9.50,  tag: "Bestseller",  prepTime: "15 min" },
  { id: 25, category: "snacks",    name: "Bruschetta Board",        description: "Grilled sourdough slices topped with heirloom tomato, fresh basil, and aged balsamic reduction.",     price: 8.00,  tag: null,          prepTime: "8 min"  },
  { id: 26, category: "snacks",    name: "Cheese & Charcuterie",    description: "A curated board of aged cheeses, cured meats, honeycomb, whole grain mustard, and seasonal crackers.", price: 16.00, tag: "Share",       prepTime: "10 min" },
  { id: 27, category: "salads",    name: "Caesar Salad",            description: "Crisp romaine hearts, house-made Caesar dressing, anchovy croutons, and shaved Parmesan.",             price: 9.50,  tag: "Classic",     prepTime: "8 min"  },
  { id: 28, category: "salads",    name: "Roasted Pumpkin Soup",    description: "Velvety slow-roasted pumpkin blended with coconut cream, topped with toasted pepitas.",               price: 8.50,  tag: "Seasonal",    prepTime: "10 min" },
  { id: 29, category: "salads",    name: "Poke Bowl",               description: "Sushi-grade tuna over sushi rice with cucumber, edamame, avocado, and ponzu dressing.",               price: 14.50, tag: "Healthy",     prepTime: "10 min" },
  { id: 30, category: "salads",    name: "Tom Yum Soup",            description: "Aromatic Thai broth with lemongrass, kaffir lime leaves, mushrooms, and tiger prawns.",               price: 10.00, tag: "Spicy",       prepTime: "12 min" },
];

const TAG_STYLES = {
  "Bestseller": { bg: "#FEF3E2", color: "#92400E" },
  "Popular":    { bg: "#ECFDF5", color: "#065F46" },
  "New":        { bg: "#EFF6FF", color: "#1E40AF" },
  "Chef's Pick":{ bg: "#F5F3FF", color: "#5B21B6" },
  "Healthy":    { bg: "#ECFDF5", color: "#065F46" },
  "Vegan":      { bg: "#F0FDF4", color: "#166534" },
  "Seasonal":   { bg: "#FFFBEB", color: "#92400E" },
  "Artisan":    { bg: "#FDF4FF", color: "#6B21A8" },
  "Signature":  { bg: "#FFF1F2", color: "#9F1239" },
  "Classic":    { bg: "#F8FAFC", color: "#475569" },
  "Share":      { bg: "#F0F9FF", color: "#0369A1" },
  "Spicy":      { bg: "#FFF1F2", color: "#BE123C" },
};

/* ─── Shared styles ─── */
const S = {
  amber: "#C47B2B",
  amberLight: "#FDF3E3",
  dark: "#1C1008",
  mid: "#6B5240",
  light: "#B09A86",
  border: "#EDE5DA",
  bg: "#FDFAF6",
  white: "#FFFFFF",
};

/* ─── Components ─── */
function TagBadge({ tag }) {
  if (!tag) return null;
  const s = TAG_STYLES[tag] || { bg: "#F1F5F9", color: "#475569" };
  return (
    <span style={{
      display: "inline-block", padding: "3px 9px",
      borderRadius: "4px", fontSize: "10.5px", fontWeight: 700,
      letterSpacing: "0.06em", textTransform: "uppercase",
      background: s.bg, color: s.color,
    }}>{tag}</span>
  );
}

function MenuCard({ item, onAdd }) {
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    onAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div style={{
      background: S.white, borderRadius: "12px",
      border: `1px solid ${S.border}`, overflow: "hidden",
      display: "flex", flexDirection: "column",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(28,16,8,0.10)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Food Photo */}
      <div style={{ height: "160px", position: "relative", overflow: "hidden", background: "#f5ede0" }}>
        {!imgError ? (
          <img
            src={FOOD_IMAGES[item.id]}
            alt={item.name}
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: S.amberLight }}>
            <span style={{ fontSize: "36px" }}>🍽️</span>
          </div>
        )}
        {item.tag && (
          <div style={{ position: "absolute", top: "10px", left: "10px" }}>
            <TagBadge tag={item.tag} />
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1 }}>
          <h3 style={{
            margin: "0 0 6px", fontSize: "15px", fontWeight: 700,
            color: S.dark, fontFamily: "'Playfair Display', Georgia, serif",
            lineHeight: 1.3,
          }}>{item.name}</h3>
          <p style={{
            margin: "0 0 12px", fontSize: "12.5px", color: S.light,
            lineHeight: 1.6, display: "-webkit-box",
            WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>{item.description}</p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "17px", fontWeight: 800, color: S.amber, letterSpacing: "-0.01em" }}>
              ${item.price.toFixed(2)}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "2px", color: S.light, fontSize: "11px" }}>
              <IconClock /><span>{item.prepTime}</span>
            </div>
          </div>
          <button
            onClick={handleAdd}
            style={{
              display: "flex", alignItems: "center", gap: "6px",
              padding: "9px 14px", borderRadius: "8px", border: "none",
              background: added ? "#065F46" : S.amber,
              color: S.white, fontSize: "12.5px", fontWeight: 700,
              cursor: "pointer", transition: "background 0.3s, transform 0.15s",
              transform: added ? "scale(0.96)" : "scale(1)",
              letterSpacing: "0.02em",
            }}
          >
            {added ? <><IconCheck /> Added</> : <><IconPlus /> Add to Cart</>}
          </button>
        </div>
      </div>
    </div>
  );
}

function CartLineItem({ item, onIncrease, onDecrease }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "12px",
      padding: "14px 0", borderBottom: `1px solid ${S.border}`,
    }}>
      <div style={{ width: "48px", height: "48px", borderRadius: "8px", overflow: "hidden", flexShrink: 0, border: `1px solid ${S.border}` }}>
        {!imgError ? (
          <img src={FOOD_IMAGES[item.id]} alt={item.name} onError={() => setImgError(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ width: "100%", height: "100%", background: S.amberLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🍽️</div>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "13.5px", fontWeight: 600, color: S.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</div>
        <div style={{ fontSize: "12px", color: S.amber, fontWeight: 700, marginTop: "1px" }}>${(item.price * item.qty).toFixed(2)}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button onClick={() => onDecrease(item.id)} style={qtyBtnStyle}>
          {item.qty === 1 ? <IconTrash /> : <IconMinus />}
        </button>
        <span style={{ fontSize: "13px", fontWeight: 700, color: S.dark, minWidth: "18px", textAlign: "center" }}>{item.qty}</span>
        <button onClick={() => onIncrease(item.id)} style={qtyBtnStyle}><IconPlus /></button>
      </div>
    </div>
  );
}

const qtyBtnStyle = {
  width: "28px", height: "28px", borderRadius: "6px",
  border: `1px solid ${S.border}`, background: S.bg,
  cursor: "pointer", display: "flex", alignItems: "center",
  justifyContent: "center", color: S.mid,
};

function Divider() {
  return <div style={{ height: "1px", background: S.border, margin: "0" }} />;
}

function OrderModal({ cart, onClose, onConfirm }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", address: "", type: "delivery", notes: "" });
  const [errors, setErrors] = useState({});
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = form.type === "delivery" ? 2.50 : 0;
  const total = subtotal + delivery;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (form.type === "delivery" && !form.address.trim()) e.address = "Delivery address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const fieldStyle = (f) => ({
    width: "100%", padding: "11px 13px", borderRadius: "8px", fontSize: "14px",
    border: `1.5px solid ${errors[f] ? "#EF4444" : S.border}`,
    outline: "none", background: S.bg, color: S.dark,
    boxSizing: "border-box", fontFamily: "inherit", transition: "border-color 0.2s",
  });

  const labelStyle = { fontSize: "12px", fontWeight: 600, color: S.mid, display: "block", marginBottom: "6px", letterSpacing: "0.04em", textTransform: "uppercase" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(28,16,8,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
      <div style={{ background: S.white, borderRadius: "16px", width: "100%", maxWidth: "500px", maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 64px rgba(28,16,8,0.2)" }}>

        <div style={{ padding: "24px 28px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${S.border}` }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: S.amber, marginBottom: "4px" }}>
              Step {step} of 2
            </div>
            <h2 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: "20px", fontWeight: 700, color: S.dark }}>
              {step === 1 ? "Review Your Order" : step === 2 ? "Delivery Details" : "Order Confirmed"}
            </h2>
          </div>
          {step < 3 && (
            <button onClick={onClose} style={{ border: `1px solid ${S.border}`, background: S.bg, borderRadius: "8px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: S.mid }}>
              <IconX />
            </button>
          )}
        </div>

        <div style={{ padding: "24px 28px" }}>
          {step === 1 && (
            <>
              <div style={{ marginBottom: "20px" }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${S.border}`, fontSize: "14px" }}>
                    <div>
                      <span style={{ fontWeight: 600, color: S.dark }}>{item.name}</span>
                      <span style={{ color: S.light, marginLeft: "8px" }}>× {item.qty}</span>
                    </div>
                    <span style={{ fontWeight: 700, color: S.amber }}>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: S.bg, borderRadius: "10px", padding: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: S.mid, marginBottom: "8px" }}>
                  <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: S.mid, marginBottom: "12px" }}>
                  <span>Delivery fee</span><span>{form.type === "delivery" ? "$2.50" : "Free (pickup)"}</span>
                </div>
                <Divider />
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "16px", marginTop: "12px" }}>
                  <span style={{ color: S.dark }}>Total</span>
                  <span style={{ color: S.amber }}>${total.toFixed(2)}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button onClick={onClose} style={{ flex: 1, padding: "13px", border: `1px solid ${S.border}`, borderRadius: "10px", background: S.white, color: S.mid, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                <button onClick={() => setStep(2)} style={{ flex: 2, padding: "13px", border: "none", borderRadius: "10px", background: S.amber, color: S.white, fontSize: "14px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                  Continue <IconChevronRight />
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
                {[["delivery", "Delivery"], ["pickup", "Pickup"]].map(([val, label]) => (
                  <button key={val} onClick={() => setForm(f => ({ ...f, type: val }))} style={{
                    flex: 1, padding: "11px", borderRadius: "8px",
                    border: `1.5px solid ${form.type === val ? S.amber : S.border}`,
                    background: form.type === val ? S.amberLight : S.white,
                    color: form.type === val ? S.amber : S.mid,
                    fontWeight: 700, fontSize: "13px", cursor: "pointer",
                  }}>{label}</button>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input style={fieldStyle("name")} placeholder="Jane Doe" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                  {errors.name && <div style={{ color: "#EF4444", fontSize: "11.5px", marginTop: "4px" }}>{errors.name}</div>}
                </div>
                <div>
                  <label style={labelStyle}>Phone Number</label>
                  <input style={fieldStyle("phone")} placeholder="+1 234 567 8900" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                  {errors.phone && <div style={{ color: "#EF4444", fontSize: "11.5px", marginTop: "4px" }}>{errors.phone}</div>}
                </div>
                {form.type === "delivery" && (
                  <div>
                    <label style={labelStyle}>Delivery Address</label>
                    <input style={fieldStyle("address")} placeholder="123 Main Street, City" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
                    {errors.address && <div style={{ color: "#EF4444", fontSize: "11.5px", marginTop: "4px" }}>{errors.address}</div>}
                  </div>
                )}
                <div>
                  <label style={labelStyle}>Special Instructions <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
                  <textarea style={{ ...fieldStyle("notes"), resize: "vertical", minHeight: "80px" }} placeholder="Allergies, dietary requirements, or any special requests…" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, padding: "13px", border: `1px solid ${S.border}`, borderRadius: "10px", background: S.white, color: S.mid, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}>Back</button>
                <button onClick={() => { if (validate()) setStep(3); }} style={{ flex: 2, padding: "13px", border: "none", borderRadius: "10px", background: S.amber, color: S.white, fontSize: "14px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                  Place Order <IconChevronRight />
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <div style={{ textAlign: "center", padding: "12px 0 8px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#ECFDF5", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", border: "2px solid #065F46" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", color: S.dark, margin: "0 0 8px", fontSize: "22px", fontWeight: 700 }}>Order Confirmed</h2>
              <p style={{ color: S.mid, fontSize: "14px", margin: "0 0 4px" }}>Thank you, {form.name}. Your order has been received.</p>
              <p style={{ color: S.light, fontSize: "13px", margin: "0 0 24px" }}>Estimated {form.type === "delivery" ? "delivery" : "pickup"}: 25 – 40 minutes</p>
              <div style={{ background: S.bg, borderRadius: "10px", padding: "16px", marginBottom: "20px", textAlign: "left" }}>
                {cart.map(i => (
                  <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", padding: "5px 0", borderBottom: `1px solid ${S.border}` }}>
                    <span style={{ color: S.dark }}>{i.name} <span style={{ color: S.light }}>× {i.qty}</span></span>
                    <span style={{ fontWeight: 700, color: S.amber }}>${(i.price * i.qty).toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "14px", marginTop: "12px" }}>
                  <span style={{ color: S.dark }}>Total Charged</span>
                  <span style={{ color: S.amber }}>${total.toFixed(2)}</span>
                </div>
              </div>
              <button onClick={onConfirm} style={{ padding: "13px 36px", border: "none", borderRadius: "10px", background: S.amber, color: S.white, fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
                Return to Menu
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Featured Categories Banner ─── */
function FeaturedCategories({ onSelect }) {
  const featured = [
    { id: "pastries",  label: "Pastries", emoji: "🥐" },
    { id: "food",      label: "Mains",    emoji: "🍔" },
    { id: "beverages", label: "Drinks",   emoji: "☕" },
    { id: "desserts",  label: "Desserts", emoji: "🍮" },
    { id: "snacks",    label: "Snacks",   emoji: "🍟" },
    { id: "salads",    label: "Salads",   emoji: "🥗" },
  ];
  return (
    <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "32px 24px 0" }}>
      <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "18px", fontWeight: 700, color: S.dark, margin: "0 0 16px" }}>Browse by Category</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
        {featured.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            style={{
              position: "relative", borderRadius: "10px", overflow: "hidden",
              height: "100px", border: `1px solid ${S.border}`, cursor: "pointer",
              padding: 0, background: "none",
            }}
            onMouseEnter={e => { e.currentTarget.querySelector("img").style.transform = "scale(1.07)"; }}
            onMouseLeave={e => { e.currentTarget.querySelector("img").style.transform = "scale(1)"; }}
          >
            <img
              src={CATEGORY_PHOTOS[cat.id]}
              alt={cat.label}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.3s ease" }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(28,16,8,0.72) 0%, rgba(28,16,8,0.1) 60%)",
              display: "flex", alignItems: "flex-end", padding: "10px 12px",
            }}>
              <span style={{ color: "#fff", fontSize: "13px", fontWeight: 700, letterSpacing: "0.01em" }}>{cat.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer style={{ background: S.dark, color: S.white, marginTop: "80px" }}>
      {/* Top strip with photo */}
      <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=400&fit=crop"
          alt="Restaurant ambience"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.35 }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, transparent 0%, rgba(28,16,8,0.95) 100%)",
          display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
        }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(24px, 4vw, 38px)", fontWeight: 800, color: S.white, textAlign: "center", letterSpacing: "-0.02em" }}>
            Come dine with us.
          </div>
          <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", marginTop: "8px" }}>Open daily · 7 AM – 10 PM</div>
        </div>
      </div>

      {/* Main footer content */}
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "48px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", marginBottom: "40px" }}>

          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: S.amber, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800, fontSize: "16px", color: S.white, lineHeight: 1 }}>Maison</div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "1px" }}>Kitchen & Café</div>
              </div>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 20px" }}>
              Handcrafted food and drinks made with seasonal ingredients. Proudly serving our community since 2018.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {[IconInstagram, IconTwitter, IconFacebook].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: "36px", height: "36px", borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.5)", textDecoration: "none",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = S.amber; e.currentTarget.style.color = S.amber; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Menu links */}
          <div>
            <h4 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: S.amber, margin: "0 0 16px" }}>Menu</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {["Pastries & Baked Goods", "Main Dishes", "Beverages", "Desserts", "Snacks & Sides", "Salads & Soups"].map(item => (
                <a key={item} href="#" style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}
                >{item}</a>
              ))}
            </div>
          </div>

          {/* Info links */}
          <div>
            <h4 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: S.amber, margin: "0 0 16px" }}>Information</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {["About Us", "Our Story", "Sustainability", "Careers", "Press", "Gift Cards"].map(item => (
                <a key={item} href="#" style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}
                >{item}</a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: S.amber, margin: "0 0 16px" }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <span style={{ color: S.amber, marginTop: "1px", flexShrink: 0 }}><IconMapPin /></span>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>42 Harvest Lane, Downtown District, NY 10001</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: S.amber, flexShrink: 0 }}><IconPhone /></span>
                <a href="tel:+12125550199" style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>+1 (212) 555-0199</a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: S.amber, flexShrink: 0 }}><IconMail /></span>
                <a href="mailto:hello@maisonkitchen.com" style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>hello@maisonkitchen.com</a>
              </div>
            </div>

            {/* Hours */}
            <div style={{ marginTop: "24px" }}>
              <h4 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: S.amber, margin: "0 0 12px" }}>Hours</h4>
              {[
                ["Mon – Fri", "7:00 AM – 10:00 PM"],
                ["Saturday",  "8:00 AM – 11:00 PM"],
                ["Sunday",    "9:00 AM – 9:00 PM"],
              ].map(([day, hrs]) => (
                <div key={day} style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", marginBottom: "6px" }}>
                  <span style={{ color: "rgba(255,255,255,0.4)" }}>{day}</span>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{hrs}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px", display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}>
            © {new Date().getFullYear()} Maison Kitchen & Café. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms of Use", "Accessibility"].map(link => (
              <a key={link} href="#" style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
              >{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main App ─── */
export default function FoodApp() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [search, setSearch] = useState("");

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      return exists ? prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...item, qty: 1 }];
    });
  };
  const increase = (id) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));
  const decrease = (id) => setCart(prev => {
    const item = prev.find(i => i.id === id);
    return item.qty === 1 ? prev.filter(i => i.id !== id) : prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i);
  });

  const filtered = MENU_ITEMS.filter(item => {
    const catMatch = activeCategory === "all" || item.category === activeCategory;
    const searchMatch = !search || item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase());
    return catMatch && searchMatch;
  });

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: S.bg, minHeight: "100vh", color: S.dark }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* ── Header ── */}
      <header style={{ background: S.white, borderBottom: `1px solid ${S.border}`, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: "20px", height: "68px" }}>

          {/* Logo */}
          <div style={{ marginRight: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "38px", height: "38px", borderRadius: "8px", background: S.dark, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={S.amber} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800, fontSize: "17px", color: S.dark, lineHeight: 1, letterSpacing: "-0.01em" }}>Maison</div>
              <div style={{ fontSize: "10px", color: S.light, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: "1px" }}>Kitchen & Café</div>
            </div>
          </div>

          {/* Search */}
          <div style={{ flex: 1, maxWidth: "360px", position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: S.light, display: "flex" }}>
              <IconSearch />
            </span>
            <input
              type="text"
              placeholder="Search the menu…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: "100%", padding: "10px 12px 10px 38px",
                border: `1.5px solid ${S.border}`, borderRadius: "8px",
                fontSize: "13.5px", background: S.bg, color: S.dark,
                outline: "none", boxSizing: "border-box", fontFamily: "inherit",
              }}
            />
          </div>

          {/* Ratings badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "5px", padding: "8px 12px", border: `1px solid ${S.border}`, borderRadius: "8px", background: S.bg }}>
            <span style={{ color: "#F59E0B", display: "flex" }}><IconStar /></span>
            <span style={{ fontSize: "13px", fontWeight: 700, color: S.dark }}>4.9</span>
            <span style={{ fontSize: "12px", color: S.light }}>· 1.2k reviews</span>
          </div>

          {/* Cart */}
          <button onClick={() => setCartOpen(true)} style={{
            position: "relative", display: "flex", alignItems: "center", gap: "8px",
            padding: "10px 18px", background: S.amber, border: "none",
            borderRadius: "8px", color: S.white, cursor: "pointer",
            fontSize: "13.5px", fontWeight: 700, letterSpacing: "0.01em",
          }}>
            <IconCart />
            <span>Cart</span>
            {totalQty > 0 && (
              <span style={{
                position: "absolute", top: "-8px", right: "-8px",
                background: S.dark, color: S.white, borderRadius: "999px",
                fontSize: "11px", fontWeight: 800, minWidth: "20px", height: "20px",
                display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px",
              }}>{totalQty}</span>
            )}
          </button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section style={{ background: S.white, borderBottom: `1px solid ${S.border}`, padding: "56px 24px 52px" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", border: `1px solid ${S.border}`, borderRadius: "999px", marginBottom: "20px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22C55E", display: "inline-block" }} />
            <span style={{ fontSize: "12px", fontWeight: 600, color: S.mid, letterSpacing: "0.06em", textTransform: "uppercase" }}>Open now · Closes at 10 PM</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(36px, 5.5vw, 58px)", fontWeight: 800,
            color: S.dark, margin: "0 0 16px", lineHeight: 1.12, letterSpacing: "-0.02em",
          }}>
            Fresh food, made<br />
            <span style={{ color: S.amber }}>with intention.</span>
          </h1>
          <p style={{ color: S.mid, fontSize: "16px", lineHeight: 1.75, margin: "0 0 32px", maxWidth: "520px", marginLeft: "auto", marginRight: "auto" }}>
            Handcrafted pastries, hearty mains, and specialty drinks — prepared fresh each morning and delivered straight to your door.
          </p>
          <div style={{ display: "flex", gap: "32px", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              [<IconClock />, "20 – 40 min delivery"],
              [<IconMapPin />, "Free pickup available"],
              [<IconStar />, "Rated 4.9 by 1,200+ guests"],
            ].map(([icon, text], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "13px", color: S.mid }}>
                <span style={{ color: S.amber, display: "flex" }}>{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Categories ── */}
      <FeaturedCategories onSelect={(id) => { setActiveCategory(id); setSearch(""); }} />

      {/* ── Category Nav ── */}
      <div style={{ background: S.white, borderBottom: `1px solid ${S.border}`, position: "sticky", top: "68px", zIndex: 90, marginTop: "32px" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: "2px", padding: "8px 0", minWidth: "max-content" }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
                style={{
                  padding: "9px 18px", borderRadius: "7px", border: "none",
                  cursor: "pointer", fontSize: "13px", fontWeight: 600,
                  whiteSpace: "nowrap", transition: "all 0.18s",
                  background: activeCategory === cat.id ? S.dark : "transparent",
                  color: activeCategory === cat.id ? S.white : S.mid,
                }}
              >{cat.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Menu Grid ── */}
      <main style={{ maxWidth: "1240px", margin: "0 auto", padding: "36px 24px 80px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "24px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "22px", fontWeight: 700, color: S.dark, margin: 0 }}>
            {search ? `Results for "${search}"` : CATEGORIES.find(c => c.id === activeCategory)?.label}
          </h2>
          <span style={{ fontSize: "13px", color: S.light }}>{filtered.length} {filtered.length === 1 ? "item" : "items"}</span>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "12px", background: S.amberLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <span style={{ color: S.amber, display: "flex" }}><IconSearch /></span>
            </div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: S.dark, marginBottom: "6px" }}>No items found</div>
            <div style={{ fontSize: "13.5px", color: S.light }}>Try adjusting your search or browse a different category.</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
            {filtered.map(item => <MenuCard key={item.id} item={item} onAdd={addToCart} />)}
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Floating Cart Bar ── */}
      {totalQty > 0 && !cartOpen && (
        <div
          onClick={() => setCartOpen(true)}
          style={{
            position: "fixed", bottom: "28px", left: "50%", transform: "translateX(-50%)",
            background: S.dark, borderRadius: "12px", padding: "14px 28px",
            display: "flex", alignItems: "center", gap: "20px", zIndex: 200,
            boxShadow: "0 8px 32px rgba(28,16,8,0.28)", cursor: "pointer",
            border: `1px solid rgba(255,255,255,0.08)`,
          }}
        >
          <span style={{ background: S.amber, borderRadius: "6px", padding: "3px 10px", fontSize: "12px", fontWeight: 800, color: S.white }}>{totalQty} items</span>
          <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "14px", fontWeight: 600 }}>View Cart</span>
          <span style={{ color: S.amber, fontSize: "14px", fontWeight: 800, marginLeft: "4px" }}>${totalPrice.toFixed(2)}</span>
        </div>
      )}

      {/* ── Cart Drawer ── */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 500 }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(28,16,8,0.4)" }} onClick={() => setCartOpen(false)} />
          <div style={{
            position: "absolute", right: 0, top: 0, bottom: 0,
            width: "100%", maxWidth: "400px", background: S.white,
            display: "flex", flexDirection: "column",
            boxShadow: "-4px 0 40px rgba(28,16,8,0.14)",
          }}>
            <div style={{ padding: "22px 24px 18px", borderBottom: `1px solid ${S.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h2 style={{ margin: 0, fontFamily: "'Playfair Display', Georgia, serif", fontSize: "20px", fontWeight: 700, color: S.dark }}>Your Cart</h2>
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: S.light }}>{totalQty} {totalQty === 1 ? "item" : "items"}</p>
              </div>
              <button onClick={() => setCartOpen(false)} style={{ border: `1px solid ${S.border}`, background: S.bg, borderRadius: "8px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: S.mid }}>
                <IconX />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "0 24px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "64px 0" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: S.amberLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", color: S.amber }}>
                    <IconCart />
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: S.dark, marginBottom: "6px" }}>Your cart is empty</div>
                  <div style={{ fontSize: "13px", color: S.light }}>Add items from the menu to get started.</div>
                </div>
              ) : (
                cart.map(item => <CartLineItem key={item.id} item={item} onIncrease={increase} onDecrease={decrease} />)
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: "20px 24px", borderTop: `1px solid ${S.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: S.mid, marginBottom: "6px" }}>
                  <span>Subtotal</span><span>${totalPrice.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: S.mid, marginBottom: "14px" }}>
                  <span>Delivery fee</span><span>$2.50</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "15px", marginBottom: "16px" }}>
                  <span style={{ color: S.dark }}>Total</span>
                  <span style={{ color: S.amber }}>${(totalPrice + 2.5).toFixed(2)}</span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); setOrderOpen(true); }}
                  style={{ width: "100%", padding: "14px", border: "none", borderRadius: "10px", background: S.amber, color: S.white, fontSize: "14.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
                >
                  Proceed to Checkout <IconChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Order Modal ── */}
      {orderOpen && (
        <OrderModal
          cart={cart}
          onClose={() => setOrderOpen(false)}
          onConfirm={() => { setCart([]); setOrderOpen(false); }}
        />
      )}
    </div>
  );
}
