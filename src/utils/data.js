const data = [
  // 🧥 Men's Clothing
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 1099,
    description:
      "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday.",
    category: "men's clothing",
    image:
      "https://images.pexels.com/photos/2452345/pexels-photo-2452345.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 300,
    description:
      "Slim-fitting style with breathable cotton blend. Lightweight, durable and stylish casual wear for all seasons.",
    category: "men's clothing",
    image:
      "https://images.pexels.com/photos/4134210/pexels-photo-4134210.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.1, count: 259 },
  },
  {
    id: 3,
    title: "Mens Cotton Jacket",
    price: 1155,
    description:
      "High-quality cotton jacket with full sleeves and durable stitching, perfect for winter or casual outings.",
    category: "men's clothing",
    image:
      "https://www.pexels.com/photo/man-in-white-long-sleeves-jacket-7764066/?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.7, count: 500 },
  },
  {
    id: 4,
    title: "Mens Casual Slim Fit Shirt",
    price: 900,
    description:
      "Slim-fit stretchable cotton shirt suitable for office and evening wear. Lightweight and breathable.",
    category: "men's clothing",
    image:
      "https://www.pexels.com/photo/handsome-young-man-standing-against-blurred-park-5940019.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 2.1, count: 430 },
  },

  // 💎 Jewelry
  {
    id: 5,
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Bracelet",
    price: 6950,
    description:
      "Elegant handcrafted silver and gold bracelet inspired by the mythical dragon Naga. Perfect for any occasion.",
    category: "jewelery",
    image:
      "https://images.pexels.com/photos/10828766/pexels-photo-10828766.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.6, count: 400 },
  },
  {
    id: 6,
    title: "Solid Gold Petite Micropave",
    price: 7500,
    description:
      "Exquisite solid gold ring with micropave detailing. Timeless, elegant, and perfect for gifting.",
    category: "jewelery",
    image:
      "https://images.pexels.com/photos/34494907/pexels-photo-34494907.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 3.9, count: 70 },
  },
  {
    id: 7,
    title: "White Gold Plated Princess",
    price: 3999,
    description:
      "Classic white gold plated ring with solitaire diamond. Ideal for weddings, engagements, and anniversaries.",
    category: "jewelery",
    image:
      "https://images.pexels.com/photos/4291121/pexels-photo-4291121.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 3, count: 400 },
  },
  {
    id: 8,
    title: "Rose Gold Plated Stainless Steel Double Earrings",
    price: 10999,
    description:
      "Rose gold plated earrings made from 316L stainless steel. Simple, elegant, and perfect for daily wear.",
    category: "jewelery",
    image:
      "https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 1.9, count: 100 },
  },

  // 💻 Electronics
  {
    id: 9,
    title: "WD 2TB Portable External Hard Drive - USB 3.0",
    price: 999,
    description:
      "Fast data transfers and high capacity. Ideal for storing media, games, and backups with reliable USB 3.0 connectivity.",
    category: "electronics",
    image:
      "https://images.pexels.com/photos/5951748/pexels-photo-5951748.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 3.3, count: 203 },
  },
  {
    id: 10,
    title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III",
    price: 699,
    description:
      "Fast boot-up, quick application load, and improved performance with this reliable solid-state drive.",
    category: "electronics",
    image:
      "https://images.pexels.com/photos/11553188/pexels-photo-11553188.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 2.9, count: 470 },
  },
  {
    id: 11,
    title: "Silicon Power 256GB SSD 3D NAND",
    price: 5000,
    description:
      "High-performance 3D NAND SSD offering faster data transfers and reliability for laptops and desktops.",
    category: "electronics",
    image:
      "https://images.pexels.com/photos/17924342/pexels-photo-17924342.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.8, count: 319 },
  },
  {
    id: 12,
    title: "WD 4TB Gaming Drive Works with Playstation 4",
    price: 25000,
    description:
      "Portable external drive designed for gaming consoles, offering fast loading and high capacity.",
    category: "electronics",
    image:
      "https://images.pexels.com/photos/33278/disc-reader-reading-arm-hard-drive.jpg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.8, count: 400 },
  },
  {
    id: 13,
    title: "Acer SB220Q bi 21.5-inch Full HD IPS Monitor",
    price: 19999,
    description:
      "21.5-inch IPS display with vibrant colors and slim design. Perfect for home or office use.",
    category: "electronics",
    image:
      "https://images.pexels.com/photos/14197148/pexels-photo-14197148.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 2.9, count: 250 },
  },
  {
    id: 14,
    title: "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor",
    price: 70000,
    description:
      "49-inch super ultrawide curved monitor with 144Hz refresh rate and HDR QLED technology for immersive gaming.",
    category: "electronics",
    image:
      "https://images.pexels.com/photos/25047802/pexels-photo-25047802.png?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 2.2, count: 140 },
  },

  // 👗 Women's Clothing
  {
    id: 15,
    title: "Women's 3-in-1 Snowboard Jacket Winter Coats",
    price: 2599,
    description:
      "3-in-1 functional jacket with removable fleece lining, waterproof outer shell, and stylish design.",
    category: "women's clothing",
    image:
      "https://images.pexels.com/photos/7625097/pexels-photo-7625097.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 2.6, count: 235 },
  },
  {
    id: 16,
    title: "Women's Faux Leather Moto Biker Jacket",
    price: 2599,
    description:
      "Stylish faux leather jacket with zip pockets and adjustable waist. Perfect for cool weather fashion.",
    category: "women's clothing",
    image:
      "https://images.pexels.com/photos/1103995/pexels-photo-1103995.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 2.9, count: 340 },
  },
  {
    id: 17,
    title: "Rain Jacket Women Windbreaker Striped Raincoat",
    price: 3333,
    description:
      "Lightweight waterproof windbreaker with hood, striped design, and adjustable waist for a flattering fit.",
    category: "women's clothing",
    image:
      "https://images.pexels.com/photos/8499860/pexels-photo-8499860.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 3.8, count: 679 },
  },
  {
    id: 18,
    title: "Women's Solid Short Sleeve Boat Neck Tee",
    price: 799,
    description:
      "Soft, breathable cotton T-shirt with boat neck and short sleeves. Great for casual or office wear.",
    category: "women's clothing",
    image:
      "https://images.pexels.com/photos/6311573/pexels-photo-6311573.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.7, count: 130 },
  },
  {
    id: 19,
    title: "Women's Short Sleeve Moisture-Wicking Tee",
    price: 699,
    description:
      "Lightweight polyester tee designed for comfort, quick drying, and a flattering fit during workouts.",
    category: "women's clothing",
    image:
      "https://images.pexels.com/photos/10956680/pexels-photo-10956680.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 4.5, count: 146 },
  },
  {
    id: 20,
    title: "Women's Casual Cotton Short Sleeve T-Shirt",
    price: 999,
    description:
      "Casual cotton T-shirt with stretch fabric and printed design. Ideal for everyday wear.",
    category: "women's clothing",
    image:
      "https://images.pexels.com/photos/32199960/pexels-photo-32199960.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: { rate: 3.6, count: 145 },
  },
];

export default data;
