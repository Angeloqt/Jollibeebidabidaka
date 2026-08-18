export interface MenuItem {
  id: string;
  name: string;
  category: 'Chickenjoy' | 'Burgers' | 'Spaghetti & Palabok' | 'Rice Meals' | 'Desserts & Sides' | 'Beverages';
  description: string;
  price: number;
  image: string;
  calories?: string;
  prepTime?: string;
  isBestSeller?: boolean;
  isSpicy?: boolean;
  tags?: string[];
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  shortDescription: string;
  location: string;
  contactNumber: string;
  contactEmail: string;
  openingHours: string;
  rating: number;
  totalReviews: string;
  logo: string;
  coverImage: string;
}

export const RESTAURANT_INFO: RestaurantInfo = {
  name: "Jollibee",
  tagline: "Bida ang Saya! Joy at every bite.",
  shortDescription: "Home of the world-famous crispylicious, juicylicious Chickenjoy, savory Jolly Spaghetti, and 100% pure beef Yumburger — bringing the joy of eating to millions of families across the globe!",
  location: "Ground Floor, SM Megamall Building A, EDSA, Mandaluyong City, Metro Manila, Philippines",
  contactNumber: "+63 (02) 8-7000 (Toll-Free Hotline) / #87000",
  contactEmail: "delivery@jollibee.com.ph / customercare@jollibee.com.ph",
  openingHours: "Monday – Sunday: 7:00 AM – 10:00 PM (Dine-in, Take-out & Delivery)",
  rating: 4.9,
  totalReviews: "128.4k ratings",
  logo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80",
  coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
};

export const FEATURED_ITEM: MenuItem = {
  id: "feat-1",
  name: "1-pc Chickenjoy w/ Jolly Spaghetti & Drink",
  category: "Chickenjoy",
  description: "The ultimate classic Filipino comfort combo: One piece crispylicious Chickenjoy served with savory signature gravy and sweet-style Jolly Spaghetti topped with cheese and meaty hotdog slices.",
  price: 175.00,
  image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
  calories: "680 kcal",
  prepTime: "5-7 mins",
  isBestSeller: true,
  tags: ["⭐️ BEST SELLER #1", "🏆 CHEF'S COMBO", "🔥 MOST ORDERED"],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "joll-1",
    name: "1-pc Chickenjoy with Rice & Drink",
    category: "Chickenjoy",
    description: "Famous crispylicious skin on the outside, juicylicious and flavorful on the inside! Served with piping hot steamed rice and rich signature gravy.",
    price: 99.00,
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80",
    calories: "450 kcal",
    prepTime: "3-5 mins",
    isBestSeller: true,
    tags: ["Best Seller", "Signature"],
  },
  {
    id: "joll-2",
    name: "6-pc Chickenjoy Bucket Solo",
    category: "Chickenjoy",
    description: "A hearty bucket of 6 crispylicious and juicylicious fried chicken pieces with 3 cups of signature warm gravy for the whole family.",
    price: 449.00,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
    calories: "1620 kcal",
    prepTime: "8-10 mins",
    isBestSeller: true,
    tags: ["Family Feast", "Party Size"],
  },
  {
    id: "joll-3",
    name: "Jolly Spaghetti with Drink",
    category: "Spaghetti & Palabok",
    description: "Sweet-style tomato spaghetti sauce simmered with ground beef and meaty red hotdogs, generously topped with grated creamy cheddar cheese.",
    price: 79.00,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    calories: "380 kcal",
    prepTime: "3-5 mins",
    isBestSeller: true,
    tags: ["All-Time Favorite", "Sweet Style"],
  },
  {
    id: "joll-4",
    name: "Cheesy Yumburger",
    category: "Burgers",
    description: "100% pure beef patty seasoned with signature burger spices, topped with melted American cheese and creamy dressing in a soft toasted bun.",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    calories: "310 kcal",
    prepTime: "3 mins",
    isBestSeller: false,
    tags: ["100% Pure Beef", "Extra Cheesy"],
  },
  {
    id: "joll-5",
    name: "1-pc Burger Steak with Rice",
    category: "Rice Meals",
    description: "Savory 100% pure beef patty smothered in rich flavorful mushroom gravy and topped with sliced button mushrooms, served with steamed white rice.",
    price: 69.00,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    calories: "340 kcal",
    prepTime: "4 mins",
    isBestSeller: true,
    tags: ["Value Meal", "Mushroom Gravy"],
  },
  {
    id: "joll-6",
    name: "Palabok Fiesta Solo",
    category: "Spaghetti & Palabok",
    description: "Traditional Filipino bihon noodles dressed in savory shrimp sauce, garnished with shrimp flakes, golden crushed chicharon, boiled egg slices, and spring onions.",
    price: 135.00,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    calories: "410 kcal",
    prepTime: "5 mins",
    isBestSeller: false,
    tags: ["Filipino Heritage", "Savory Shrimp"],
  },
  {
    id: "joll-7",
    name: "Peach Mango Pie (2 pcs)",
    category: "Desserts & Sides",
    description: "Crispy golden flaky crust stuffed with sweet Philippine mango chunks and real peach filling served hot and bubbling fresh from the fryer.",
    price: 88.00,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    calories: "280 kcal",
    prepTime: "2 mins",
    isBestSeller: true,
    tags: ["Real Fruit", "Crispy Crust"],
  },
  {
    id: "joll-8",
    name: "Jolly Crispy Fries (Large)",
    category: "Desserts & Sides",
    description: "Premium potato cut into crispy golden shoe-string fries, lightly salted and served piping hot for the crunchiest side companion.",
    price: 79.00,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    calories: "360 kcal",
    prepTime: "3 mins",
    isBestSeller: false,
    tags: ["Crispy", "Golden Fries"],
  },
  {
    id: "joll-9",
    name: "Halo-Halo Supreme Sundae",
    category: "Desserts & Sides",
    description: "Creamy vanilla soft-serve ice cream layered with ube halaya, sweetened red beans, nata de coco, macapuno strings, and crunchy pinipig flakes.",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
    calories: "290 kcal",
    prepTime: "2 mins",
    isBestSeller: false,
    tags: ["Summer Treat", "Ube Special"],
  }
];

export const CATEGORIES = [
  "All Items",
  "Chickenjoy",
  "Burgers",
  "Spaghetti & Palabok",
  "Rice Meals",
  "Desserts & Sides"
] as const;

export const FLUTTER_WIDGETS_USED = [
  { name: "Scaffold", desc: "Provides the top-level visual structure with AppBar, Body, FloatingActionButton, and BottomNavigationBar." },
  { name: "AppBar", desc: "Displays the top bar with restaurant title, logo avatar, and interactive action icons." },
  { name: "Container", desc: "Decorates badges, headers, background gradients, and border-radius wrappers." },
  { name: "Text", desc: "Renders headings, descriptions, prices (₱), and nutritional tags with TextStyle styling." },
  { name: "Image", desc: "Loads network food illustrations, hero banners, and restaurant cover pictures." },
  { name: "Card", desc: "Provides elevated Material surface cards for food menu items and restaurant info." },
  { name: "Column", desc: "Stacks vertical widgets hierarchically (header, featured item, menu items list)." },
  { name: "Row", desc: "Arranges horizontal widget elements like prices, action buttons, rating stars, and icons." },
  { name: "Padding", desc: "Adds systematic spacing, screen margins, and consistent content insets." },
  { name: "SizedBox", desc: "Provides fixed dimension gaps, button spacers, and image placeholder heights." },
  { name: "CircleAvatar", desc: "Displays circular restaurant logo in the AppBar and chef profile avatar." },
  { name: "Icon", desc: "Displays Material Design icons (location_on, phone, star, shopping_bag, schedule)." },
  { name: "ElevatedButton", desc: "Provides primary action buttons ('Order Now', 'Add to Cart', 'Call Hotline')." },
  { name: "TextButton", desc: "Provides secondary and tertiary text actions ('View Details', 'Contact Us', 'Clear')." },
  { name: "Divider", desc: "Draws subtle separating lines between restaurant metadata and menu categories." },
  { name: "ListTile", desc: "Renders standard rows for restaurant contact details (leading icon, title, subtitle)." },
  { name: "SingleChildScrollView", desc: "Enables smooth vertical scrollable viewport for responsive layout on any screen." },
  { name: "SnackBar", desc: "Displays reactive bottom feedback notifications when items are added to the order." },
  { name: "AlertDialog", desc: "Shows popup dialog modal with full restaurant location & contact details." }
];
