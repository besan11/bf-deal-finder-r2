// DealBeacon R2 — verified Black Friday 2026 deals.
// Every price below was read by the builder on 27-28 Nov 2026 from the named
// source (a named deals roundup or the retailer's own release). `was` is the
// usual price exactly as the source states it, or sale + the source's stated
// saving. `low` is true only when the source itself calls the price a
// lowest-ever / all-time-low / lowest-of-the-year price. Discounts and deal
// scores are computed in code (verdict.js), never typed by hand, so the
// numbers on the site always add up. Links go to the store's own search for
// the exact product. Full source list: SOURCES.md in the repo root.

export const CHECKED_ON = "Nov 27–28, 2026";
export const DEAL_COUNT_NOTE = "Prices checked Nov 27–28, 2026 — see SOURCES.md";

export const DEALS = [
  // ---- TVs ----
  { name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", cat: "TVs", store: "Best Buy", sale: 229.99, was: 469.99, source: "Best Buy release, via beebulletin", low: false, why: "Half price on a 65-inch 4K Fire TV.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV", alt: [] },
  { name: "Hisense 65-inch H5R1 4K Roku TV", cat: "TVs", store: "Walmart", sale: 228, was: 398, source: "Benzinga", low: false, why: "65-inch 4K Roku TV for $228 at Walmart.", link: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV", alt: [] },
  { name: "Insignia 55-inch QF Series QLED TV", cat: "TVs", store: "Best Buy", sale: 169.99, was: 399.99, source: "9to5Toys", low: false, why: "Doorbuster: $230 off a 55-inch QLED.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55-inch+QF+QLED+TV", alt: [] },
  { name: "LG C6 OLED evo AI 4K TV, 65-inch", cat: "TVs", store: "Amazon", sale: 1270, was: 2700, source: "WIRED", low: true, why: "Lowest price ever on the standout OLED of the sale.", link: "https://www.amazon.com/s?k=LG+C6+OLED+TV+65-inch", alt: [] },
  { name: "Samsung 65-inch M80H Mini-LED Smart TV (2026)", cat: "TVs", store: "Amazon", sale: 498, was: 698, source: "CNN Underscored", low: false, why: "$200 off, $50 below the Labor Day sale.", link: "https://www.amazon.com/s?k=Samsung+65-inch+M80H+Mini-LED+TV", alt: [{ store: "Samsung", price: 500 }] },
  { name: "XGIMI MoGo 4 Portable Projector", cat: "TVs", store: "Amazon", sale: 359, was: 499, source: "CNN Underscored", low: false, why: "$140 off a battery projector for movie night.", link: "https://www.amazon.com/s?k=XGIMI+MoGo+4+portable+projector", alt: [{ store: "XGIMI", price: 359 }] },
  // ---- Laptops ----
  { name: "HP OmniBook 5 14-inch 2K OLED Touch Laptop", cat: "Laptops", store: "Best Buy", sale: 449.99, was: 799.99, source: "Best Buy release, via beebulletin", low: false, why: "OLED touchscreen laptop, $350 off.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED", alt: [] },
  { name: "Apple MacBook Air 13-inch, M5, 16GB/512GB", cat: "Laptops", store: "Amazon", sale: 989, was: 1299, source: "9to5Toys", low: false, why: "$310 off — $60 cheaper than Best Buy's $1,049.", link: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5+16GB+512GB", alt: [{ store: "Best Buy", price: 1049 }] },
  { name: "Apple MacBook Air 13-inch, M5, 16GB/512GB", cat: "Laptops", store: "Best Buy", sale: 1049, was: 1299, source: "Best Buy release, via beebulletin", low: false, why: "$250 off the MacBook most people should buy.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5", alt: [{ store: "Amazon", price: 989 }] },
  { name: "Apple MacBook Air 13-inch, M5, 16GB/1TB", cat: "Laptops", store: "Amazon", sale: 1199, was: 1599, source: "9to5Toys", low: false, why: "$400 off the 1TB MacBook Air.", link: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5+16GB+1TB", alt: [] },
  { name: "Apple MacBook Air 13-inch, M5, 24GB/1TB", cat: "Laptops", store: "Amazon", sale: 1399, was: 1799, source: "9to5Toys", low: false, why: "$400 off the maxed-out 13-inch Air.", link: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5+24GB+1TB", alt: [] },
  { name: "Apple MacBook Air 15-inch, M5, 16GB/512GB", cat: "Laptops", store: "Amazon", sale: 1199, was: 1499, source: "9to5Toys", low: false, why: "$300 off the bigger-screen Air.", link: "https://www.amazon.com/s?k=MacBook+Air+15-inch+M5+16GB+512GB", alt: [] },
  { name: "Apple MacBook Neo, 256GB", cat: "Laptops", store: "Amazon", sale: 599, was: 699, source: "9to5Toys", low: false, why: "Cheapest way into macOS, $100 off.", link: "https://www.amazon.com/s?k=MacBook+Neo+256GB", alt: [] },
  { name: "Apple MacBook Pro, M6", cat: "Laptops", store: "Best Buy", sale: 1749, was: 1999, source: "9to5Toys", low: false, why: "$250 off the new MacBook Pro.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Pro+M6", alt: [] },
  { name: "Dell XPS 13 (2026)", cat: "Laptops", store: "Dell", sale: 550, was: 750, source: "WIRED", low: false, why: "A premium laptop under $600.", link: "https://www.dell.com/en-us/search/XPS+13", alt: [] },
  { name: "Lenovo Legion Pro 7i Gaming Laptop", cat: "Laptops", store: "B&H Photo", sale: 3999.99, was: 5299.99, source: "Benzinga", low: false, why: "$1,300 off a flagship gaming laptop.", link: "https://www.bhphotovideo.com/c/search?q=Lenovo+Legion+Pro+7i", alt: [] },
  // ---- Audio ----
  { name: "Sony WH-1000XM5 Noise-Cancelling Headphones", cat: "Audio", store: "Best Buy", sale: 169, was: 398, source: "Best Buy release, via beebulletin", low: false, why: "$229 off Sony's flagship ANC headphones.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", alt: [] },
  { name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", sale: 149, was: 249, source: "9to5Toys", low: true, why: "Amazon's lowest price ever, $100 off.", link: "https://www.amazon.com/s?k=AirPods+Pro+3", alt: [{ store: "Target", price: 149.99 }] },
  { name: "Beats Studio Pro Headphones", cat: "Audio", store: "Walmart", sale: 99, was: 299, source: "Benzinga", low: false, why: "Flagship Beats for $99 — a third of list.", link: "https://www.walmart.com/search?q=Beats+Studio+Pro+headphones", alt: [] },
  { name: "Beats Solo 4 Headphones", cat: "Audio", store: "Target", sale: 79.99, was: 199.99, source: "Benzinga", low: false, why: "$120 off Beats Solo 4 at Target.", link: "https://www.target.com/s?searchTerm=Beats+Solo+4+headphones", alt: [] },
  { name: "Bose QuietComfort Headphones", cat: "Audio", store: "Target", sale: 169.99, was: 359.99, source: "Benzinga", low: false, why: "Top-tier noise cancelling for $170.", link: "https://www.target.com/s?searchTerm=Bose+QuietComfort+headphones", alt: [] },
  { name: "Apple AirPods Max 2", cat: "Audio", store: "Best Buy", sale: 419, was: 549, source: "9to5Toys", low: false, why: "$130 off Apple's over-ear flagship.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Max+2", alt: [] },
  { name: "Marshall Acton III Bluetooth Speaker", cat: "Audio", store: "Best Buy", sale: 250, was: 300, source: "9to5Toys", low: false, why: "$50 off the retro home speaker.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Acton+III", alt: [{ store: "Amazon", price: 170 }] },
  { name: "Marshall Stanmore III Bluetooth Speaker", cat: "Audio", store: "Best Buy", sale: 250, was: 400, source: "9to5Toys", low: false, why: "$150 off the bigger Marshall speaker.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Stanmore+III", alt: [] },
  // ---- Gaming ----
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Amazon", sale: 499, was: 549.99, source: "CNN Underscored", low: false, why: "Bundle + 3 months online for the console's price.", link: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", alt: [{ store: "Best Buy", price: 500 }, { store: "Target", price: 500 }] },
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", cat: "Gaming", store: "Best Buy", sale: 500, was: 549.99, source: "CNN Underscored", low: false, why: "Same bundle, $1 more than Amazon.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+bundle", alt: [{ store: "Amazon", price: 499 }] },
  { name: "NBA 2K27, PlayStation 5", cat: "Gaming", store: "Target", sale: 29.99, was: 67.99, source: "Benzinga", low: false, why: "More than half off the new NBA 2K.", link: "https://www.target.com/s?searchTerm=NBA+2K27+PS5", alt: [] },
  // ---- Wearables ----
  { name: "Apple Watch Series 12, GPS 42mm", cat: "Wearables", store: "Amazon", sale: 299, was: 399, source: "9to5Toys", low: true, why: "All-time low on Apple's newest watch.", link: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", alt: [] },
  { name: "Apple Watch SE 3, 40mm", cat: "Wearables", store: "Amazon", sale: 179, was: 249, source: "9to5Toys", low: false, why: "Best price to date, $70 off.", link: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm", alt: [] },
  { name: "Apple Watch Ultra 4, Ocean Band", cat: "Wearables", store: "Amazon", sale: 649, was: 799, source: "9to5Toys", low: true, why: "New all-time low, $150 off.", link: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4", alt: [] },
  // ---- Phones ----
  { name: "Google Pixel 11 Pro XL", cat: "Phones", store: "Google Store", sale: 899, was: 1299, source: "WIRED", low: false, why: "$400 off the best Android phone.", link: "https://store.google.com/search?q=Pixel+11+Pro+XL", alt: [] },
  { name: "Samsung Galaxy S26 FE", cat: "Phones", store: "Best Buy", sale: 499.99, was: 699.99, source: "Benzinga", low: false, why: "$200 off Samsung's new FE phone.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE", alt: [] },
  // ---- Smart Home ----
  { name: "Google Home Speaker (2026)", cat: "Smart Home", store: "Best Buy", sale: 80, was: 100, source: "9to5Toys", low: true, why: "All-time low on the new Home Speaker.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker+2026", alt: [] },
  { name: "Sonos Arc Ultra Soundbar Bundle", cat: "Smart Home", store: "Costco", sale: 849.99, was: 1099.99, source: "Costco, via beebulletin", low: false, why: "$250 off the Arc Ultra bundle.", link: "https://www.costco.com/CatalogSearch?dept=All&keyword=Sonos+Arc+Ultra", alt: [] },
  { name: "Shark TurboBlade Cool + Heat Fan", cat: "Smart Home", store: "Amazon", sale: 200, was: 400, source: "CNN Underscored", low: false, why: "Heater + fan in one, half price.", link: "https://www.amazon.com/s?k=Shark+TurboBlade+Cool+Heat+fan", alt: [{ store: "Best Buy", price: 210 }, { store: "Shark", price: 200 }] },
  { name: "Reolink 2K Battery Video Doorbell (2nd Gen)", cat: "Smart Home", store: "Reolink", sale: 120, was: 150, source: "CNN Underscored", low: false, why: "20% off the 2K smart doorbell.", link: "https://reolink.com/search/?q=video+doorbell", alt: [] },
  // ---- Accessories ----
  { name: "Anker MagGo 2 Pro Power Bank", cat: "Accessories", store: "Amazon", sale: 86, was: 110, source: "CNN Underscored", low: true, why: "New low price, $24 off.", link: "https://www.amazon.com/s?k=Anker+MagGo+2+Pro+power+bank", alt: [{ store: "Anker", price: 86 }] },
  { name: "Logitech MX Master 3S Wireless Mouse", cat: "Accessories", store: "Amazon", sale: 72, was: 100, source: "CNN Underscored", low: false, why: "28% off the best computer mouse.", link: "https://www.amazon.com/s?k=Logitech+MX+Master+3S", alt: [{ store: "Best Buy", price: 76 }] },
  { name: "Satechi Vegan-Leather Magnetic Wallet Stand", cat: "Accessories", store: "Amazon", sale: 20, was: 40, source: "CNN Underscored", low: false, why: "Half price on the MagSafe wallet.", link: "https://www.amazon.com/s?k=Satechi+magnetic+wallet+stand", alt: [{ store: "Satechi", price: 20 }] },
  { name: "Samsung 9100 Pro 2TB SSD", cat: "Accessories", store: "Amazon", sale: 349.99, was: 679.97, source: "Benzinga", low: false, why: "Nearly half off a 2TB flagship SSD.", link: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD", alt: [] },
  { name: "Gigabyte Z890 Aorus Master Motherboard", cat: "Accessories", store: "Newegg", sale: 289.99, was: 499.99, source: "Benzinga", low: false, why: "$210 off a flagship Z890 board.", link: "https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master", alt: [] },
  // ---- Home ----
  { name: "Shark PowerDetect Speed Cordless Stick Vacuum", cat: "Home", store: "Best Buy", sale: 199.99, was: 499.99, source: "Best Buy release, via beebulletin", low: false, why: "$300 off the cordless stick vacuum.", link: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+vacuum", alt: [] },
  { name: "Robot Vacuum and Mop", cat: "Home", store: "Amazon", sale: 160, was: 500, source: "Passionate Penny Pincher", low: false, why: "Robot vacuum + mop for $160.", link: "https://www.amazon.com/s?k=robot+vacuum+and+mop", alt: [] },
  { name: "14-Piece Knife Set with Sharpener", cat: "Kitchen", store: "Amazon", sale: 10.50, was: 30, source: "Passionate Penny Pincher", low: false, why: "$19.50 off a 14-piece knife set.", link: "https://www.amazon.com/s?k=14-piece+knife+set+sharpener", alt: [] },
  { name: "SlumberPod with Fan", cat: "Home", store: "SlumberPod", sale: 143, was: 220, source: "WIRED", low: false, why: "35% off the blackout sleep pod.", link: "https://www.slumberpod.com/search?q=SlumberPod+fan", alt: [] },
  { name: "DeWalt 20V Max Cordless Drill Driver Set", cat: "Home", store: "Amazon", sale: 99, was: 180, source: "CNN Underscored", low: false, why: "45% off, the year's lowest price.", link: "https://www.amazon.com/s?k=DeWalt+20V+Max+drill+driver+set", alt: [] },
  // ---- Kitchen ----
  { name: "HexClad 10-inch Hybrid Nonstick Frying Pan", cat: "Kitchen", store: "Amazon", sale: 110, was: 119, source: "CNN Underscored", low: true, why: "Lowest price of the year, $9 under October.", link: "https://www.amazon.com/s?k=HexClad+10-inch+hybrid+frying+pan", alt: [{ store: "HexClad", price: 116 }] },
  { name: "HexClad 12-Piece Hybrid Pots & Pans Set", cat: "Kitchen", store: "HexClad", sale: 599, was: 999, source: "USA Today", low: false, why: "$400 off the full cookware set.", link: "https://hexclad.com/search?q=12-piece+hybrid+pots+pans", alt: [] },
  { name: "HexClad 6-Piece Hybrid Fry Pan Set with Lids", cat: "Kitchen", store: "HexClad", sale: 329, was: 532, source: "USA Today", low: false, why: "$203 off the fry pan set.", link: "https://hexclad.com/search?q=6-piece+hybrid+fry+pan+set", alt: [] },
  { name: "Typhur Dome 2 Air Fryer", cat: "Kitchen", store: "Typhur", sale: 285, was: 390, source: "WIRED", low: false, why: "$105 off the do-it-all air fryer.", link: "https://www.typhur.com/search?q=Dome+2+air+fryer", alt: [] },
  { name: "Gourmia 8-Quart Air Fryer", cat: "Kitchen", store: "Walmart", sale: 39, was: 119, source: "Passionate Penny Pincher", low: false, why: "8-quart air fryer for $39.", link: "https://www.walmart.com/search?q=Gourmia+8-quart+air+fryer", alt: [] },
  { name: "Ninja SLUSHi Machine", cat: "Kitchen", store: "Walmart", sale: 169, was: 319, source: "Passionate Penny Pincher", low: false, why: "$150 off the frozen-drink machine.", link: "https://www.walmart.com/search?q=Ninja+SLUSHi+machine", alt: [] },
  { name: "DeLonghi Espresso Machine", cat: "Kitchen", store: "Walmart", sale: 79, was: 150, source: "Passionate Penny Pincher", low: false, why: "Espresso machine for $79.", link: "https://www.walmart.com/search?q=DeLonghi+espresso+machine", alt: [] },
  { name: "Nespresso Espresso Maker", cat: "Kitchen", store: "Walmart", sale: 59, was: 119, source: "Passionate Penny Pincher", low: false, why: "Half price on the Nespresso maker.", link: "https://www.walmart.com/search?q=Nespresso+espresso+maker", alt: [] },
  { name: "Crockpot 7-Quart Slow Cooker + Dipper", cat: "Kitchen", store: "Kohl's", sale: 32.87, was: 110, source: "Passionate Penny Pincher", low: false, why: "70% off the 7-quart slow cooker.", link: "https://www.kohls.com/search.jsp?search=Crockpot+7-quart+slow+cooker", alt: [] },
  { name: "Breville Smart Oven Air Fryer Pro", cat: "Kitchen", store: "Amazon", sale: 216, was: 270, source: "CNN Underscored", low: true, why: "New low price for 2026, $54 off.", link: "https://www.amazon.com/s?k=Breville+Smart+Oven+Air+Fryer+Pro", alt: [] },
  { name: "Zwilling J.A. Henckels Pro 7-Piece Knife Set", cat: "Kitchen", store: "Sur La Table", sale: 370, was: 500, source: "CNN Underscored", low: false, why: "$130 off the chef-tested knife set.", link: "https://www.surlatable.com/search?query=Zwilling+Pro+7-piece+knife+set", alt: [{ store: "Zwilling", price: 400 }] },
  { name: "Misen 12-Piece Misenware Mixed Set", cat: "Kitchen", store: "Misen", sale: 138, was: 184, source: "CNN Underscored", low: false, why: "25% off the metal storage set.", link: "https://www.misen.com/search?q=Misenware+mixed+set", alt: [] },
  { name: "Lodge Cast-Iron Chef Skillet Set of 3", cat: "Kitchen", store: "Lodge", sale: 64, was: 90, source: "CNN Underscored", low: false, why: "$26 off the buy-it-for-life skillets.", link: "https://www.lodgecastiron.com/search?q=chef+collection+skillet+set", alt: [] },
  // ---- Toys ----
  { name: "LEGO Pokemon Iconic Trainer Moments Poke Ball", cat: "Toys", store: "Amazon", sale: 225, was: 300, source: "9to5Toys", low: false, why: "$75 off the 2,386-piece Poke Ball.", link: "https://www.amazon.com/s?k=LEGO+Pokemon+Poke+Ball", alt: [] },
  { name: "LEGO Technic Hypercar", cat: "Toys", store: "Walmart", sale: 24.99, was: 50, source: "Passionate Penny Pincher", low: false, why: "Half price on the Technic Hypercar.", link: "https://www.walmart.com/search?q=LEGO+Technic+Hypercar", alt: [] },
  // ---- Tablets ----
  { name: "Apple iPad, 11th Gen", cat: "Tablets", store: "Amazon", sale: 379, was: 449, source: "CNN Underscored", low: false, why: "$70 off, best discount since June.", link: "https://www.amazon.com/s?k=Apple+iPad+11th+generation", alt: [{ store: "Walmart", price: 379 }, { store: "Best Buy", price: 399 }] },
  { name: "Apple iPad mini, A20 Pro OLED, 128GB", cat: "Tablets", store: "Amazon", sale: 599, was: 699, source: "beebulletin, via 9to5Toys", low: false, why: "$100 off the new iPad mini.", link: "https://www.amazon.com/s?k=iPad+mini+A20+Pro+128GB", alt: [] },
  { name: "Amazon Kindle Paperwhite", cat: "Tablets", store: "Target", sale: 129.99, was: 199.99, source: "Benzinga", low: false, why: "$70 off the Paperwhite at Target.", link: "https://www.target.com/s?searchTerm=Kindle+Paperwhite", alt: [] },
];

// Cross-store comparison rows: the same product at 2-3 stores, every price
// verified from the same named sources as the deals above.
export const COMPARE = [
  { name: "Apple MacBook Air 13-inch, M5, 16GB/512GB", prices: [{ store: "Amazon", price: 989 }, { store: "Best Buy", price: 1049 }], best: "Amazon" },
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", prices: [{ store: "Amazon", price: 499 }, { store: "Best Buy", price: 500 }, { store: "Target", price: 500 }], best: "Amazon" },
  { name: "HexClad 10-inch Hybrid Nonstick Frying Pan", prices: [{ store: "Amazon", price: 110 }, { store: "HexClad", price: 116 }], best: "Amazon" },
  { name: "Philips Sonicare 4100 Electric Toothbrush", prices: [{ store: "Amazon", price: 30 }, { store: "Best Buy", price: 30 }, { store: "Philips", price: 30 }], best: "Amazon" },
  { name: "Shark TurboBlade Cool + Heat Fan", prices: [{ store: "Amazon", price: 200 }, { store: "Shark", price: 200 }, { store: "Best Buy", price: 210 }], best: "Amazon" },
];
