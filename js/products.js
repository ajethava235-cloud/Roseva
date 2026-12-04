// Product list. prices = [[pieces, price in ₹], ...]. Leave prices empty ([]) to show "Price coming soon".
// Photos: images/products/<slug>/1.jpg, 2.jpg ... (set `photos` to how many there are).
const daisy = [[1,21],[2,40],[4,75],[6,110],[8,140],[12,200],[18,300],[24,380]];
const L = [
  { slug:"daisy-bloom-candles", name:"Daisy Bloom Candles", tagline:"Fresh-picked cheer, in wax.", description:"Handmade daisy-shaped candles, available in a range of colours.", photos:2, prices:daisy },
  { slug:"triple-bloom-candles", name:"Triple Bloom Candles", tagline:"Three blooms, one beautiful glow.", description:"Handmade clusters of three blooms, available in a range of colours.", photos:2, prices:daisy },
  { slug:"rose-candle", name:"Rose Candle", tagline:"A rose that glows and never fades.", description:"Handmade rose-shaped candles in soft colours.", photos:3, prices:[[1,35],[2,70],[3,100],[4,130],[5,160],[6,180],[12,350]] },
  { slug:"christmas-tree-candle", name:"Christmas Tree Candle", tagline:"Little trees, big festive glow.", description:"Handmade Christmas tree candles.", photos:1, prices:[[1,35],[2,65],[3,100],[4,135]] },
  { slug:"grid-heart-candle", name:"Grid Heart Candle", tagline:"Lit with love, shaped like a heart.", description:"A handmade heart candle with a textured grid pattern.", photos:3, prices:[[1,50],[2,100],[3,145],[4,190]] },
  { slug:"peony-flower-candle", name:"Peony Flower Candle", tagline:"Soft petals, warm light.", description:"A handmade peony-shaped candle.", photos:2, prices:[[1,30],[2,55],[3,80],[4,110]] },
  { slug:"rosetta-candle", name:"Rosetta Candle", tagline:"Layer by layer, a rose in full bloom.", description:"A handmade rose-shaped candle with layered, ringed petals.", photos:4, prices:[[1,45],[2,90],[3,130],[4,170]] },
  { slug:"dirty-matcha-candle", name:"Dirty Matcha Candle", note:"With coffee fragrance", tagline:"Your matcha moment, made to glow.", description:"A matcha-inspired candle in a glass, with coffee fragrance.", photos:2, prices:[[1,251]] },
  { slug:"iced-latte-coffee-candle", name:"Iced Latte Coffee Candle", note:"With coffee fragrance", tagline:"All the café mood, none of the spills.", description:"An iced latte-inspired candle in a glass, with coffee fragrance.", photos:2, prices:[[1,251]] },
  { slug:"daisy-glass-candle", name:"Daisy Glass Candle", tagline:"A little daisy garden in every glass.", description:"A handmade daisy candle set in a clear glass.", photos:2, prices:[[1,169]] },
  { slug:"rose-glass-candle", name:"Rose Glass Candle", tagline:"Romance in full bloom, set in glass.", description:"A handmade rose candle set in a clear glass.", photos:5, prices:[[1,169]] },
  { slug:"blush-pop-jar-candle", name:"Blush Pop Jar Candle", tagline:"A soft pop of colour for every corner.", description:"A layered jar candle with a lid.", photos:5, prices:[[1,121]] },
  { slug:"heartopia-jar-candle", name:"Heartopia Jar Candle", tagline:"A jar full of little hearts.", description:"A handmade jar candle filled with tiny hearts.", photos:3, prices:[] },
  { slug:"flore-candle", name:"Flore Candle", tagline:"One small flower, one big glow.", description:"A handmade flower candle set in a small glass dish.", photos:3, prices:[[1,75]] },
  // TODO (Roseva): Bubble Candle still needs a tagline, description and prices. Only its name and photo were provided.
  { slug:"bubble-candle", name:"Bubble Candle", tagline:"", description:"", photos:1, prices:[] },
];
window.PRODUCTS = L.map(p => ({ ...p, images: Array.from({ length: p.photos }, (_, i) => `images/products/${p.slug}/${i + 1}.jpg`) }));
