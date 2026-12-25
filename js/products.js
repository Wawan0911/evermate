// EDIT DI SINI: nama, harga, gambar, dan link Shopee.
const SOCIAL = {
  instagram: "https://instagram.com/GANTI_AKUN",
  tiktok: "https://tiktok.com/@GANTI_AKUN",
  facebook: "https://facebook.com/GANTI_AKUN",
  whatsapp: "https://wa.me/62XXXXXXXXXX"
};

const CATEGORIES = [
  { id: "makeup", title: "Make Up", desc: "Dari tint harian sampai cushion andalan." },
  { id: "skincare", title: "Skincare", desc: "Urutan rawat kulit, pagi dan malam." },
  { id: "outfit-wanita", title: "Outfit Wanita", desc: "Gampang dipadukan buat kuliah, kerja, atau jalan." },
  { id: "outfit-pria", title: "Outfit Pria", desc: "Basic yang rapi tanpa ribet." }
];

const item = (name, price, category, slug) => ({
  name, price, category,
  image: `images/${category}/cover.png`, // ganti mis. "images/makeup/lip-tint.jpg"
  link: `https://shopee.co.id/GANTI-LINK-${slug}`
});

const PRODUCTS = [
  item("Lip Tint", 45000, "makeup", "lip-tint"),
  item("Cushion", 119000, "makeup", "cushion"),
  item("Foundation", 98000, "makeup", "foundation"),
  item("Mascara", 59000, "makeup", "mascara"),
  item("Bedak", 52000, "makeup", "bedak"),
  item("Blush On", 39000, "makeup", "blush-on"),
  item("Facial Wash", 35000, "skincare", "facial-wash"),
  item("Moisturizer", 68000, "skincare", "moisturizer"),
  item("Sunscreen", 55000, "skincare", "sunscreen"),
  item("Serum", 85000, "skincare", "serum"),
  item("Toner", 49000, "skincare", "toner"),
  item("Micellar Water", 42000, "skincare", "micellar-water"),
  item("Blouse", 89000, "outfit-wanita", "blouse"),
  item("Kemeja Wanita", 99000, "outfit-wanita", "kemeja-wanita"),
  item("Rok", 85000, "outfit-wanita", "rok"),
  item("Celana Jeans Wanita", 149000, "outfit-wanita", "jeans-wanita"),
  item("Dress", 159000, "outfit-wanita", "dress"),
  item("Cardigan", 95000, "outfit-wanita", "cardigan"),
  item("Kemeja Pria", 115000, "outfit-pria", "kemeja-pria"),
  item("Kaos Oversize", 69000, "outfit-pria", "kaos-oversize"),
  item("Hoodie", 145000, "outfit-pria", "hoodie"),
  item("Jaket", 189000, "outfit-pria", "jaket"),
  item("Celana Jeans Pria", 165000, "outfit-pria", "jeans-pria"),
  item("Celana Chino", 129000, "outfit-pria", "chino")
];
