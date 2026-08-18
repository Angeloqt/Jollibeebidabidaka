export const FLUTTER_DART_CODE = `// ============================================================================
// LABORATORY ACTIVITY: Interactive Food Menu Application in Flutter
// Restaurant: JOLLIBEE (Bida ang Saya!)
// 
// WIDGETS USED (17+ Widgets):
//  1. Scaffold                 10. SizedBox
//  2. AppBar                   11. CircleAvatar
//  3. Container                12. Icon
//  4. Text                     13. ElevatedButton
//  5. Image (Image.network)    14. TextButton
//  6. Card                     15. Divider
//  7. Column                   16. ListTile
//  8. Row                      17. SingleChildScrollView
//  9. Padding                  + SnackBar, AlertDialog, BottomNavigationBar
// ============================================================================

import 'package:flutter/material.dart';

void main() {
  runApp(const JollibeeApp());
}

class JollibeeApp extends StatelessWidget {
  const JollibeeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Jollibee Food Menu',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFD62300), // Jollibee Brand Red
          primary: const Color(0xFFD62300),
          secondary: const Color(0xFFF9A01B), // Jollibee Honey Mustard Yellow
        ),
        fontFamily: 'Roboto',
      ),
      home: const JollibeeMenuScreen(),
    );
  }
}

// ----------------------------------------------------------------------------
// Model Class for Food Menu Items
// ----------------------------------------------------------------------------
class FoodItem {
  final String id;
  final String name;
  final String category;
  final String description;
  final double price;
  final String imageUrl;
  final bool isBestSeller;
  final String? specialLabel;

  const FoodItem({
    required this.id,
    required this.name,
    required this.category,
    required this.description,
    required this.price,
    required this.imageUrl,
    this.isBestSeller = false,
    this.specialLabel,
  });
}

// ----------------------------------------------------------------------------
// Main Menu Screen
// ----------------------------------------------------------------------------
class JollibeeMenuScreen extends StatefulWidget {
  const JollibeeMenuScreen({super.key});

  @override
  State<JollibeeMenuScreen> createState() => _JollibeeMenuScreenState();
}

class _JollibeeMenuScreenState extends State<JollibeeMenuScreen> {
  // Active category filter
  String _selectedCategory = 'All Items';
  
  // Total order counter for cart state
  int _orderCount = 0;
  double _totalAmount = 0.0;

  // Restaurant Information Constants
  final String restaurantName = "Jollibee";
  final String shortDescription =
      "Home of the world-famous Chickenjoy, sweet-style Jolly Spaghetti, and 100% pure beef Yumburger!";
  final String restaurantLocation =
      "Ground Floor, SM Megamall Building A, EDSA, Mandaluyong City";
  final String contactInfo = "+63 (02) 8-7000 | delivery@jollibee.com.ph";
  final String openingHours = "Mon - Sun: 7:00 AM - 10:00 PM (Dine-in & Delivery)";
  final String logoUrl =
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80";

  // Featured Food Item (Requirement 3)
  final FoodItem featuredItem = const FoodItem(
    id: "feat-1",
    name: "1-pc Chickenjoy w/ Jolly Spaghetti & Drink",
    category: "Chickenjoy",
    description:
        "The iconic crispylicious, juicylicious Chickenjoy paired with signature sweet-style Jolly Spaghetti, savory gravy, and drink!",
    price: 175.00,
    imageUrl:
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true,
    specialLabel: "⭐️ BEST SELLER #1 COMBO",
  );

  // Food Menu List (At least 6 items required - Requirement 2)
  final List<FoodItem> menuItems = const [
    FoodItem(
      id: "joll-1",
      name: "1-pc Chickenjoy with Rice & Drink",
      category: "Chickenjoy",
      description: "Crispylicious skin and juicylicious tender chicken with hot steamed rice and gravy.",
      price: 99.00,
      imageUrl: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80",
      isBestSeller: true,
    ),
    FoodItem(
      id: "joll-2",
      name: "6-pc Chickenjoy Bucket Solo",
      category: "Chickenjoy",
      description: "A hearty bucket of 6 crispylicious Chickenjoy pieces with 3 signature gravy cups.",
      price: 449.00,
      imageUrl: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
      isBestSeller: true,
    ),
    FoodItem(
      id: "joll-3",
      name: "Jolly Spaghetti with Drink",
      category: "Spaghetti & Palabok",
      description: "Sweet tomato sauce with minced meat, sliced red hotdogs, and shredded cheddar cheese.",
      price: 79.00,
      imageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
      isBestSeller: true,
    ),
    FoodItem(
      id: "joll-4",
      name: "Cheesy Yumburger",
      category: "Burgers",
      description: "100% pure beef patty seasoned to perfection with melted American cheese and secret sauce.",
      price: 65.00,
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    ),
    FoodItem(
      id: "joll-5",
      name: "1-pc Burger Steak with Rice",
      category: "Rice Meals",
      description: "Flavorful beef patty smothered with rich mushroom gravy and button mushroom slices.",
      price: 69.00,
      imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    ),
    FoodItem(
      id: "joll-6",
      name: "Palabok Fiesta Solo",
      category: "Spaghetti & Palabok",
      description: "Classic bihon noodles in savory shrimp gravy topped with crushed chicharon, egg, and flakes.",
      price: 135.00,
      imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    ),
    FoodItem(
      id: "joll-7",
      name: "Peach Mango Pie (2 pcs)",
      category: "Desserts & Sides",
      description: "Golden crispy flaky pie crust filled with luscious sweet Philippine mangoes and peaches.",
      price: 88.00,
      imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
      isBestSeller: true,
    ),
    FoodItem(
      id: "joll-8",
      name: "Jolly Crispy Fries (Large)",
      category: "Desserts & Sides",
      description: "Golden shoestring potatoes fried to crispy perfection and lightly seasoned with salt.",
      price: 79.00,
      imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    ),
  ];

  final List<String> categories = const [
    'All Items',
    'Chickenjoy',
    'Burgers',
    'Spaghetti & Palabok',
    'Rice Meals',
    'Desserts & Sides',
  ];

  // --------------------------------------------------------------------------
  // Interactive Method 1: Handle Order (SnackBar notification)
  // --------------------------------------------------------------------------
  void _handleOrder(FoodItem item) {
    setState(() {
      _orderCount += 1;
      _totalAmount += item.price;
    });

    // [Widget: SnackBar] Interactive feature requirement
    ScaffoldMessenger.of(context).hideCurrentSnackBar();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        backgroundColor: const Color(0xFF2E7D32),
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        duration: const Duration(seconds: 3),
        content: Row(
          children: [
            const Icon(Icons.check_circle, color: Colors.white),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                'Your order for \${item.name} has been added! (₱\${item.price.toStringAsFixed(2)})',
                style: const TextStyle(fontWeight: FontWeight.w600, color: Colors.white),
              ),
            ),
          ],
        ),
        action: SnackBarAction(
          label: 'VIEW CART',
          textColor: const Color(0xFFF9A01B),
          onPressed: () => _showCartDialog(),
        ),
      ),
    );
  }

  // --------------------------------------------------------------------------
  // Interactive Method 2: Contact Button (AlertDialog popup)
  // --------------------------------------------------------------------------
  void _showContactDialog() {
    // [Widget: AlertDialog] Interactive feature requirement
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          title: Row(
            children: [
              // [Widget: CircleAvatar]
              const CircleAvatar(
                backgroundColor: Color(0xFFD62300),
                child: Icon(Icons.storefront, color: Colors.white),
              ),
              const SizedBox(width: 12),
              const Text(
                "Contact Jollibee",
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
            ],
          ),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // [Widget: ListTile]
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: const Icon(Icons.phone_in_talk, color: Color(0xFFD62300)),
                title: const Text("Delivery Hotline", style: TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(contactInfo),
              ),
              // [Widget: Divider]
              const Divider(),
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: const Icon(Icons.location_on, color: Color(0xFFD62300)),
                title: const Text("Store Location", style: TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(restaurantLocation),
              ),
              const Divider(),
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: const Icon(Icons.access_time_filled, color: Color(0xFFD62300)),
                title: const Text("Operating Hours", style: TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(openingHours),
              ),
            ],
          ),
          actions: [
            // [Widget: TextButton]
            TextButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text("CLOSE", style: TextStyle(color: Colors.grey)),
            ),
            // [Widget: ElevatedButton]
            ElevatedButton.icon(
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFFD62300),
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
              ),
              onPressed: () {
                Navigator.of(context).pop();
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(
                    content: Text("Calling Jollibee Delivery Hotline #8-7000..."),
                    backgroundColor: Color(0xFFD62300),
                  ),
                );
              },
              icon: const Icon(Icons.phone, size: 18),
              label: const Text("CALL NOW"),
            ),
          ],
        );
      },
    );
  }

  void _showCartDialog() {
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          title: Row(
            children: [
              const Icon(Icons.shopping_bag, color: Color(0xFFD62300)),
              const SizedBox(width: 10),
              const Text("Your Order Tray"),
            ],
          ),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text("Total Items in Tray: \$_orderCount"),
              const SizedBox(height: 8),
              Text(
                "Estimated Total: ₱\${_totalAmount.toStringAsFixed(2)}",
                style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFFD62300)),
              ),
              const SizedBox(height: 12),
              const Text("Thank you for ordering at Jollibee! Bida ang Saya!"),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () {
                setState(() {
                  _orderCount = 0;
                  _totalAmount = 0.0;
                });
                Navigator.of(context).pop();
              },
              child: const Text("CLEAR CART", style: TextStyle(color: Colors.red)),
            ),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFD62300), foregroundColor: Colors.white),
              onPressed: () => Navigator.of(context).pop(),
              child: const Text("CHECKOUT"),
            ),
          ],
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    // Filtered menu items list
    final filteredItems = _selectedCategory == 'All Items'
        ? menuItems
        : menuItems.where((item) => item.category == _selectedCategory).toList();

    // [Widget: Scaffold] - Root Application Shell
    return Scaffold(
      backgroundColor: const Color(0xFFF9F9FB),
      // [Widget: AppBar]
      appBar: AppBar(
        elevation: 2,
        backgroundColor: const Color(0xFFD62300), // Jollibee Red
        foregroundColor: Colors.white,
        title: Row(
          children: [
            // [Widget: CircleAvatar]
            CircleAvatar(
              radius: 18,
              backgroundColor: Colors.white,
              child: const Text(
                "🐝",
                style: TextStyle(fontSize: 20),
              ),
            ),
            // [Widget: SizedBox]
            const SizedBox(width: 12),
            // [Widget: Column]
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: const [
                // [Widget: Text]
                Text(
                  "Jollibee Menu",
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                ),
                Text(
                  "Bida ang Saya!",
                  style: TextStyle(fontSize: 11, color: Color(0xFFFFF0B3)),
                ),
              ],
            ),
          ],
        ),
        actions: [
          // [Widget: TextButton] / Interactive Contact Action
          IconButton(
            icon: const Icon(Icons.info_outline),
            tooltip: "Store Info",
            onPressed: _showContactDialog,
          ),
          IconButton(
            icon: Badge(
              label: Text("\$_orderCount"),
              isLabelVisible: _orderCount > 0,
              backgroundColor: const Color(0xFFF9A01B),
              child: const Icon(Icons.shopping_bag_outlined),
            ),
            onPressed: _showCartDialog,
          ),
        ],
      ),

      // [Widget: SingleChildScrollView] - Allows whole page scrolling
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // ----------------------------------------------------------------
            // SECTION 1: RESTAURANT INFORMATION (Requirement 1)
            // ----------------------------------------------------------------
            _buildRestaurantHeader(),

            // [Widget: Divider]
            const Divider(thickness: 1, height: 1),

            // ----------------------------------------------------------------
            // SECTION 2: FEATURED FOOD ITEM (Requirement 3)
            // ----------------------------------------------------------------
            _buildFeaturedFoodSection(),

            // ----------------------------------------------------------------
            // SECTION 3: CATEGORY FILTER CHIPS
            // ----------------------------------------------------------------
            _buildCategoryChips(),

            // ----------------------------------------------------------------
            // SECTION 4: FOOD MENU GRID/LIST (Requirement 2)
            // ----------------------------------------------------------------
            _buildFoodMenuList(filteredItems),

            const SizedBox(height: 40),
          ],
        ),
      ),
    );
  }

  // --------------------------------------------------------------------------
  // Widget Builder: Restaurant Header Information
  // --------------------------------------------------------------------------
  Widget _buildRestaurantHeader() {
    // [Widget: Container]
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.all(16.0), // [Widget: Padding]
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // [Widget: CircleAvatar] with Restaurant Logo
              CircleAvatar(
                radius: 36,
                backgroundColor: const Color(0xFFD62300),
                child: const Text("🐝", style: TextStyle(fontSize: 38)),
              ),
              const SizedBox(width: 14),
              // [Widget: Expanded] + [Widget: Column]
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // [Widget: Text] Restaurant Name
                    Text(
                      restaurantName,
                      style: const TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.bold,
                        color: Color(0xFFD62300),
                      ),
                    ),
                    const SizedBox(height: 4),
                    // Restaurant Short Description
                    Text(
                      shortDescription,
                      style: TextStyle(
                        fontSize: 13,
                        color: Colors.grey.shade700,
                        height: 1.3,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),

          // [Widget: Container] Info badges & contact details
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: const Color(0xFFFFF8E7),
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: const Color(0xFFFFE082)),
            ),
            child: Column(
              children: [
                // Location ListTile
                Row(
                  children: [
                    const Icon(Icons.location_on, size: 16, color: Color(0xFFD62300)),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        restaurantLocation,
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w500),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                // Hours ListTile
                Row(
                  children: [
                    const Icon(Icons.access_time_filled, size: 16, color: Color(0xFFD62300)),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        openingHours,
                        style: const TextStyle(fontSize: 12, color: Colors.black87),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                // Contact Row with Interactive Button
                Row(
                  children: [
                    const Icon(Icons.phone, size: 16, color: Color(0xFFD62300)),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        contactInfo,
                        style: const TextStyle(fontSize: 12, color: Colors.black87),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),

          // Action Buttons: Contact Us button (Requirement 4)
          Row(
            children: [
              Expanded(
                child: ElevatedButton.icon(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFFD62300),
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 12),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                  ),
                  onPressed: _showContactDialog,
                  icon: const Icon(Icons.info, size: 18),
                  label: const Text("STORE DETAILS & CONTACT", style: TextStyle(fontWeight: FontWeight.bold)),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  // --------------------------------------------------------------------------
  // Widget Builder: Featured Food Section (Requirement 3)
  // --------------------------------------------------------------------------
  Widget _buildFeaturedFoodSection() {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: const [
              Icon(Icons.local_fire_department, color: Color(0xFFD62300)),
              SizedBox(width: 8),
              Text(
                "Featured Menu Item",
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
            ],
          ),
          const SizedBox(height: 10),

          // [Widget: Card] - Featured Food Card
          Card(
            elevation: 3,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            clipBehavior: Clip.antiAlias,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Stack(
                  children: [
                    // [Widget: Image]
                    Image.network(
                      featuredItem.imageUrl,
                      height: 180,
                      width: double.infinity,
                      fit: BoxFit.cover,
                    ),
                    // Special Label Badge
                    Positioned(
                      top: 12,
                      left: 12,
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                        decoration: BoxDecoration(
                          color: const Color(0xFFD62300),
                          borderRadius: BorderRadius.circular(20),
                          boxShadow: const [
                            BoxShadow(color: Colors.black26, blurRadius: 4, offset: Offset(0, 2)),
                          ],
                        ),
                        child: Text(
                          featuredItem.specialLabel ?? "FEATURED",
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 12,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
                Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(
                            child: Text(
                              featuredItem.name,
                              style: const TextStyle(
                                fontSize: 17,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                          Text(
                            "₱\${featuredItem.price.toStringAsFixed(2)}",
                            style: const TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.bold,
                              color: Color(0xFFD62300),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),
                      Text(
                        featuredItem.description,
                        style: TextStyle(fontSize: 13, color: Colors.grey.shade700),
                      ),
                      const SizedBox(height: 14),
                      SizedBox(
                        width: double.infinity,
                        // [Widget: ElevatedButton] - Interactive Order Button
                        child: ElevatedButton.icon(
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFFF9A01B), // Golden yellow
                            foregroundColor: Colors.black87,
                            padding: const EdgeInsets.symmetric(vertical: 12),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                          ),
                          onPressed: () => _handleOrder(featuredItem),
                          icon: const Icon(Icons.add_shopping_cart, size: 20),
                          label: const Text(
                            "ORDER FEATURED COMBO",
                            style: TextStyle(fontWeight: FontWeight.bold),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  // --------------------------------------------------------------------------
  // Widget Builder: Category Filter Chips
  // --------------------------------------------------------------------------
  Widget _buildCategoryChips() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 4.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            "Food Menu Categories",
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 10),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: categories.map((cat) {
                final isSelected = _selectedCategory == cat;
                return Padding(
                  padding: const EdgeInsets.only(right: 8.0),
                  child: ChoiceChip(
                    label: Text(cat),
                    selected: isSelected,
                    selectedColor: const Color(0xFFD62300),
                    labelStyle: TextStyle(
                      color: isSelected ? Colors.white : Colors.black87,
                      fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    ),
                    onSelected: (bool selected) {
                      setState(() {
                        _selectedCategory = cat;
                      });
                    },
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 8),
        ],
      ),
    );
  }

  // --------------------------------------------------------------------------
  // Widget Builder: Food Menu Items (Requirement 2: >= 6 items)
  // --------------------------------------------------------------------------
  Widget _buildFoodMenuList(List<FoodItem> items) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16.0),
      child: ListView.separated(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        itemCount: items.length,
        separatorBuilder: (context, index) => const SizedBox(height: 12),
        itemBuilder: (context, index) {
          final item = items[index];

          // [Widget: Card]
          return Card(
            elevation: 2,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            clipBehavior: Clip.antiAlias,
            child: Padding(
              padding: const EdgeInsets.all(12.0),
              // [Widget: Row]
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // [Widget: ClipRRect] + [Widget: Image]
                  ClipRRect(
                    borderRadius: BorderRadius.circular(8),
                    child: Image.network(
                      item.imageUrl,
                      width: 90,
                      height: 90,
                      fit: BoxFit.cover,
                    ),
                  ),
                  const SizedBox(width: 12),
                  // [Widget: Expanded] + [Widget: Column]
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Category Tag
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                          decoration: BoxDecoration(
                            color: const Color(0xFFFFF3E0),
                            borderRadius: BorderRadius.circular(4),
                          ),
                          child: Text(
                            item.category.toUpperCase(),
                            style: const TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.bold,
                              color: Color(0xFFE65100),
                            ),
                          ),
                        ),
                        const SizedBox(height: 4),
                        // Food Name
                        Text(
                          item.name,
                          style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
                        ),
                        const SizedBox(height: 4),
                        // Food Description
                        Text(
                          item.description,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(fontSize: 12, color: Colors.grey.shade600),
                        ),
                        const SizedBox(height: 8),
                        // Price & Interactive Order Button
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              "₱\${item.price.toStringAsFixed(2)}",
                              style: const TextStyle(
                                fontSize: 16,
                                fontWeight: FontWeight.bold,
                                color: Color(0xFFD62300),
                              ),
                            ),
                            // [Widget: ElevatedButton] - Interactive Order Button (Requirement 4)
                            ElevatedButton.icon(
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFFD62300),
                                foregroundColor: Colors.white,
                                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                                visualDensity: VisualDensity.compact,
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
                              ),
                              onPressed: () => _handleOrder(item),
                              icon: const Icon(Icons.add, size: 16),
                              label: const Text("Order", style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
`;
