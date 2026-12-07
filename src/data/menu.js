// Menu data - prices in PKR. Yeh list restaurant walon se confirm ki thi,
// koi dish change ho to bas yahin edit karna hai, pages khud update ho jayenge.

export const categories = [
  { slug: "starters", label: "Starters", blurb: "Kuch halka phulka shuruaat ke liye" },
  { slug: "main-course", label: "Main Course", blurb: "Karahi, handi, biryani aur ghar jaisa khana" },
  { slug: "bbq", label: "BBQ & Grill", blurb: "Coal par bana hua, dhuaan wala zaiqa" },
  { slug: "desserts", label: "Desserts", blurb: "Meetha to banta hai" },
  { slug: "drinks", label: "Drinks", blurb: "Fresh juices, lassi aur chai" },
];

export const menuItems = [
  // starters
  { name: "Chicken Samosa (4 pc)", desc: "Crispy samosa, imli ki chutney ke sath.", price: 350, category: "starters", art: "art-starter", tag: "Popular" },
  { name: "Dahi Bhallay", desc: "Thande dahi, bhallay aur upar se chaat masala.", price: 300, category: "starters", art: "art-starter" },
  { name: "Loaded Fries Desi Style", desc: "Fries par chicken tikka chunks aur cheese sauce.", price: 550, category: "starters", art: "art-starter" },
  { name: "Spring Rolls (6 pc)", desc: "Sabzi aur chicken bhare rolls, sweet chilli dip.", price: 450, category: "starters", art: "art-starter" },
  { name: "Chicken Wings (8 pc)", desc: "Masala marinated wings, halki si mirch wale.", price: 650, category: "starters", art: "art-starter", tag: "Spicy" },

  // main course
  { name: "Chicken Biryani", desc: "Sindhi style, aloo ke sath, raita aur salad free.", price: 380, category: "main-course", art: "art-biryani", tag: "Bestseller" },
  { name: "Beef Biryani", desc: "Slow cooked beef, dum wale chawal.", price: 480, category: "main-course", art: "art-biryani" },
  { name: "Chicken Karahi (Half)", desc: "Desi ghee, tamatar aur hari mirch. 2-3 logo ke liye.", price: 1450, category: "main-course", art: "art-karahi", tag: "Must Try" },
  { name: "Mutton Handi", desc: "Creamy handi, adrak aur kali mirch ka tarka.", price: 1850, category: "main-course", art: "art-karahi" },
  { name: "Daal Mash Fry", desc: "Ghar wali daal, makhan ke tarke ke sath.", price: 450, category: "main-course", art: "art-karahi" },
  { name: "Chicken Pulao", desc: "Halka masala, yakhni wale chawal.", price: 420, category: "main-course", art: "art-biryani" },

  // bbq
  { name: "Chicken Tikka (Leg)", desc: "Coal grilled, raat bhar ka marinade.", price: 480, category: "bbq", art: "art-bbq", tag: "Popular" },
  { name: "Chicken Malai Boti", desc: "Naram, creamy boti - bachon ki pasandeeda.", price: 750, category: "bbq", art: "art-bbq" },
  { name: "Beef Seekh Kabab (4 pc)", desc: "Qeema kabab, naan aur imli chutney.", price: 700, category: "bbq", art: "art-bbq" },
  { name: "Mutton Chops", desc: "Masala chops, coal par sekay hue.", price: 1250, category: "bbq", art: "art-bbq", tag: "Premium" },
  { name: "BBQ Platter (Family)", desc: "Tikka, boti, kabab aur wings - 4-5 logo ke liye.", price: 2850, category: "bbq", art: "art-bbq", tag: "Family Deal" },

  // desserts
  { name: "Gulab Jamun (4 pc)", desc: "Garam jamun, halki elaichi wali chashni.", price: 300, category: "desserts", art: "art-dessert" },
  { name: "Rabri Kheer", desc: "Mitti ke bartan mein thandi kheer.", price: 250, category: "desserts", art: "art-dessert" },
  { name: "Shahi Tukray", desc: "Rabri ke sath crispy shahi tukray.", price: 400, category: "desserts", art: "art-dessert" },
  { name: "Kulfa Falooda", desc: "Desi kulfa, falooda aur rooh afza.", price: 550, category: "desserts", art: "art-dessert", tag: "Summer Special" },

  // drinks - chai is non-negotiable in Karachi
  { name: "Doodh Patti Chai", desc: "Slow bani hui kadak chai.", price: 180, category: "drinks", art: "art-drink" },
  { name: "Sweet / Salty Lassi", desc: "Thandi lassi, malai upar.", price: 250, category: "drinks", art: "art-drink" },
  { name: "Fresh Orange Juice", desc: "Bina cheeni milaye, order par banta hai.", price: 350, category: "drinks", art: "art-drink" },
  { name: "Mint Margarita", desc: "Pudina, lemon aur soda - BBQ ke sath best.", price: 300, category: "drinks", art: "art-drink" },
  { name: "Mineral Water (1.5L)", desc: "", price: 150, category: "drinks", art: "art-drink" },
];

export const byCategory = (slug) => menuItems.filter((i) => i.category === slug);
export const featured = menuItems.filter((i) => i.tag);
