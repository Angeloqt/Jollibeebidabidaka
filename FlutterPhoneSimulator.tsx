import React, { useState } from 'react';
import { 
  RESTAURANT_INFO, 
  FEATURED_ITEM, 
  MENU_ITEMS, 
  CATEGORIES, 
  MenuItem 
} from '../data/jollibeeMenu';
import { 
  Phone, 
  MapPin, 
  Clock, 
  PhoneCall, 
  Star, 
  Flame, 
  Plus, 
  Minus, 
  ShoppingBag, 
  X, 
  Check, 
  Info, 
  Heart, 
  Search, 
  Layers, 
  ChevronRight,
  Share2,
  Sparkles,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface FlutterPhoneSimulatorProps {
  inspectWidgets: boolean;
  onSelectWidget?: (widgetName: string) => void;
}

export const FlutterPhoneSimulator: React.FC<FlutterPhoneSimulatorProps> = ({
  inspectWidgets,
  onSelectWidget
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Items');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeSnackBar, setActiveSnackBar] = useState<{ message: string; sub?: string } | null>(null);
  const [showContactDialog, setShowContactDialog] = useState<boolean>(false);
  const [showCartDialog, setShowCartDialog] = useState<boolean>(false);
  const [selectedItemDetail, setSelectedItemDetail] = useState<MenuItem | null>(null);
  const [showOrderSuccessDialog, setShowOrderSuccessDialog] = useState<boolean>(false);
  const [lastOrderedItem, setLastOrderedItem] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>(['feat-1', 'joll-1']);

  // Cart total calculations
  const totalCartCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalCartPrice = cart.reduce((sum, ci) => sum + (ci.item.price * ci.quantity), 0);

  // Filtered menu items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All Items' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // SnackBar Trigger
  const triggerSnackBar = (message: string, sub?: string) => {
    setActiveSnackBar({ message, sub });
    setTimeout(() => {
      setActiveSnackBar((current) => (current?.message === message ? null : current));
    }, 3500);
  };

  // Add to cart handler
  const handleAddToCart = (item: MenuItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });

    setLastOrderedItem(item.name);
    triggerSnackBar(
      `Added to order: ${item.name}!`,
      `₱${item.price.toFixed(2)} added to tray`
    );
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const widgetTag = (name: string) => {
    if (!inspectWidgets) return null;
    return (
      <span 
        onClick={(e) => {
          e.stopPropagation();
          onSelectWidget?.(name);
        }}
        className="absolute top-0 right-0 z-30 transform -translate-y-1/2 translate-x-1 text-[9px] font-mono font-bold bg-amber-500 text-black px-1.5 py-0.5 rounded shadow cursor-pointer border border-amber-600 hover:scale-110 transition-transform"
      >
        &lt;{name}&gt;
      </span>
    );
  };

  const widgetWrapperClass = (name: string, extra = '') => {
    if (!inspectWidgets) return extra;
    return `${extra} relative outline outline-1 outline-dashed outline-amber-400 hover:outline-amber-600 transition-all`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-2 sm:p-4">
      {/* Mobile Device Frame */}
      <div className="w-full max-w-[430px] bg-slate-900 rounded-[44px] p-3 shadow-2xl border-4 border-slate-800 relative">
        {/* Device Notch & Speaker */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-36 h-5 bg-slate-900 rounded-full flex items-center justify-center gap-3 z-40">
          <div className="w-12 h-1 bg-slate-700 rounded-full" />
          <div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-700" />
        </div>

        {/* Screen Bezel / Container */}
        <div className="w-full h-[760px] bg-[#F8F9FA] rounded-[34px] overflow-hidden flex flex-col relative text-slate-800 select-none">
          
          {/* Status Bar */}
          <div className="bg-[#D62300] text-white px-5 pt-3 pb-1.5 flex justify-between items-center text-xs font-semibold z-30">
            <span>9:41 AM</span>
            <div className="flex items-center gap-1.5 text-[11px]">
              <span>5G</span>
              <div className="w-4 h-2.5 border border-white rounded-sm p-0.5 flex items-center">
                <div className="w-full h-full bg-white rounded-2xs" />
              </div>
            </div>
          </div>

          {/* FLUTTER DEBUG BANNER */}
          <div className="absolute top-8 right-0 bg-[#D62300] text-white text-[8px] font-mono font-bold tracking-widest px-6 py-0.5 transform rotate-45 translate-x-4 -translate-y-1 shadow-sm z-30 pointer-events-none border-b border-white/30">
            FLUTTER
          </div>

          {/* [WIDGET: Scaffold] -> [WIDGET: AppBar] */}
          <header 
            id="flutter-appbar"
            className={widgetWrapperClass('AppBar', 'bg-[#D62300] text-white px-4 py-3 shadow-md flex items-center justify-between z-20 sticky top-0')}
          >
            {widgetTag('AppBar')}
            <div className="flex items-center gap-2.5">
              {/* [WIDGET: CircleAvatar] */}
              <div className={widgetWrapperClass('CircleAvatar', 'w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-inner border border-amber-300')}>
                {widgetTag('CircleAvatar')}
                <span className="text-xl">🐝</span>
              </div>
              <div className={widgetWrapperClass('Column', 'flex flex-col')}>
                {widgetTag('Column')}
                {/* [WIDGET: Text] */}
                <h1 className="text-base font-extrabold tracking-tight leading-none text-white flex items-center gap-1">
                  Jollibee Menu
                </h1>
                <span className="text-[10px] text-amber-200 font-medium">Bida ang Saya!</span>
              </div>
            </div>

            {/* AppBar Actions */}
            <div className="flex items-center gap-1">
              <button
                id="btn-store-info-appbar"
                onClick={() => setShowContactDialog(true)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors active:scale-95 text-white"
                title="Store Information"
              >
                <Info className="w-5 h-5 text-white" />
              </button>

              <button
                id="btn-cart-appbar"
                onClick={() => setShowCartDialog(true)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors active:scale-95 text-white relative"
                title="View Tray"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                {totalCartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-[#F9A01B] text-slate-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce shadow">
                    {totalCartCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* [WIDGET: SingleChildScrollView] - Main App Body */}
          <div 
            id="flutter-singlechildscrollview"
            className={widgetWrapperClass('SingleChildScrollView', 'flex-1 overflow-y-auto pb-24 scroll-smooth')}
          >
            {widgetTag('SingleChildScrollView')}

            {/* ============================================================= */}
            {/* SECTION 1: RESTAURANT INFORMATION (Requirement 1) */}
            {/* ============================================================= */}
            <div 
              id="section-restaurant-info"
              className={widgetWrapperClass('Container', 'bg-white p-4 border-b border-slate-200 shadow-xs')}
            >
              {widgetTag('Container')}
              {/* [WIDGET: Row] */}
              <div className="flex items-start gap-3.5">
                {/* [WIDGET: CircleAvatar] - Restaurant Logo */}
                <div className={widgetWrapperClass('CircleAvatar', 'w-16 h-16 rounded-full bg-linear-to-tr from-[#D62300] to-[#E65100] flex items-center justify-center shrink-0 shadow-md border-2 border-amber-300 relative')}>
                  {widgetTag('CircleAvatar')}
                  <span className="text-3xl">🐝</span>
                  <span className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white" title="Open Now" />
                </div>

                <div className={widgetWrapperClass('Column', 'flex-1')}>
                  {widgetTag('Column')}
                  <div className="flex items-center justify-between">
                    {/* [WIDGET: Text] - Restaurant Name */}
                    <h2 className="text-xl font-black text-[#D62300] tracking-tight">
                      {RESTAURANT_INFO.name}
                    </h2>
                    <div className="flex items-center gap-1 bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full text-xs font-bold">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{RESTAURANT_INFO.rating}</span>
                    </div>
                  </div>
                  {/* [WIDGET: Text] - Short Description */}
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                    {RESTAURANT_INFO.shortDescription}
                  </p>
                </div>
              </div>

              {/* [WIDGET: SizedBox] */}
              <div className="h-3" />

              {/* Restaurant Details Info Box */}
              <div className="bg-[#FFF9EE] rounded-xl p-3 border border-amber-200/80 space-y-2 text-xs">
                {/* [WIDGET: ListTile] - Location */}
                <div className={widgetWrapperClass('ListTile', 'flex items-start gap-2.5 text-slate-700')}>
                  {widgetTag('ListTile')}
                  {/* [WIDGET: Icon] */}
                  <MapPin className="w-4 h-4 text-[#D62300] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 block">Location:</span>
                    <span className="text-[11px] text-slate-600">{RESTAURANT_INFO.location}</span>
                  </div>
                </div>

                {/* [WIDGET: Divider] */}
                <div className={widgetWrapperClass('Divider', 'border-t border-amber-200/60 my-1')} />

                {/* [WIDGET: ListTile] - Hours & Contact */}
                <div className="grid grid-cols-1 gap-1.5 text-[11px]">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-[#D62300] shrink-0" />
                    <span><strong className="text-slate-900">Hours:</strong> {RESTAURANT_INFO.openingHours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-[#D62300] shrink-0" />
                    <span><strong className="text-slate-900">Contact:</strong> {RESTAURANT_INFO.contactNumber}</span>
                  </div>
                </div>
              </div>

              {/* [WIDGET: SizedBox] */}
              <div className="h-3" />

              {/* Interactive Contact Button (Requirement 4) */}
              <div className="flex gap-2">
                {/* [WIDGET: ElevatedButton] */}
                <button
                  id="btn-contact-restaurant"
                  onClick={() => setShowContactDialog(true)}
                  className={widgetWrapperClass('ElevatedButton', 'flex-1 bg-[#D62300] hover:bg-[#b51c00] active:scale-98 text-white text-xs font-bold py-2.5 px-3 rounded-lg shadow-sm flex items-center justify-center gap-1.5 transition-all')}
                >
                  {widgetTag('ElevatedButton')}
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>VIEW RESTAURANT CONTACT</span>
                </button>

                {/* [WIDGET: TextButton] */}
                <button
                  id="btn-quick-share"
                  onClick={() => triggerSnackBar("Link copied! Share Jollibee menu with friends.")}
                  className={widgetWrapperClass('TextButton', 'bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2.5 px-3 rounded-lg flex items-center justify-center gap-1 transition-all')}
                >
                  {widgetTag('TextButton')}
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* ============================================================= */}
            {/* SECTION 2: FEATURED FOOD ITEM (Requirement 3) */}
            {/* ============================================================= */}
            <div 
              id="section-featured-food"
              className={widgetWrapperClass('Padding', 'p-4')}
            >
              {widgetTag('Padding')}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-[#D62300] fill-[#D62300]" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Featured Food Item
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-[#D62300] bg-red-50 px-2 py-0.5 rounded-md">
                  Laboratory Requirement
                </span>
              </div>

              {/* [WIDGET: Card] - Featured Food Card */}
              <div 
                className={widgetWrapperClass('Card', 'bg-white rounded-2xl border border-amber-200/80 shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200 cursor-pointer group')}
                onClick={() => setSelectedItemDetail(FEATURED_ITEM)}
              >
                {widgetTag('Card')}
                {/* [WIDGET: Image] */}
                <div className="relative h-44 w-full overflow-hidden bg-amber-50">
                  <img
                    src={FEATURED_ITEM.image}
                    alt={FEATURED_ITEM.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Special Label Badge (Requirement 3) */}
                  <div className="absolute top-2.5 left-2.5 bg-[#D62300] text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 border border-white/20">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>{FEATURED_ITEM.tags?.[0] || 'BEST SELLER'}</span>
                  </div>

                  <button
                    onClick={(e) => toggleFavorite(FEATURED_ITEM.id, e)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-slate-700 hover:text-red-600 transition-colors shadow-sm"
                  >
                    <Heart 
                      className={`w-4 h-4 ${favorites.includes(FEATURED_ITEM.id) ? 'fill-red-500 text-red-500' : ''}`} 
                    />
                  </button>

                  <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded font-medium">
                    {FEATURED_ITEM.calories} • {FEATURED_ITEM.prepTime}
                  </div>
                </div>

                <div className="p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    {/* [WIDGET: Text] - Featured Food Name */}
                    <h4 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-[#D62300] transition-colors">
                      {FEATURED_ITEM.name}
                    </h4>
                    {/* [WIDGET: Text] - Featured Price */}
                    <span className="font-black text-[#D62300] text-base shrink-0">
                      ₱{FEATURED_ITEM.price.toFixed(2)}
                    </span>
                  </div>

                  {/* [WIDGET: Text] - Description */}
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {FEATURED_ITEM.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-amber-700 bg-amber-50 font-semibold px-2 py-0.5 rounded">
                      🍗 Signature Chickenjoy + Sweet Spaghetti
                    </span>

                    {/* [WIDGET: ElevatedButton] - Interactive Order Button */}
                    <button
                      id="btn-order-featured"
                      onClick={(e) => handleAddToCart(FEATURED_ITEM, e)}
                      className={widgetWrapperClass('ElevatedButton', 'bg-[#F9A01B] hover:bg-[#e69113] active:scale-95 text-slate-950 text-xs font-black px-3.5 py-1.5 rounded-lg shadow-xs flex items-center gap-1.5 transition-all')}
                    >
                      {widgetTag('ElevatedButton')}
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>ORDER NOW</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================= */}
            {/* SEARCH & CATEGORY FILTER */}
            {/* ============================================================= */}
            <div className="px-4 pb-2">
              {/* Search Bar Container */}
              <div className="relative mb-3">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search Chickenjoy, Burgers, Spaghetti..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#D62300] focus:ring-1 focus:ring-[#D62300] transition-all shadow-2xs"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Horizontal Scrollable Category Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-full font-bold transition-all shrink-0 active:scale-95 text-[11px] ${
                        isActive
                          ? 'bg-[#D62300] text-white shadow-xs'
                          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ============================================================= */}
            {/* SECTION 4: FOOD MENU INFORMATION (>= 6 items - Requirement 2) */}
            {/* ============================================================= */}
            <div 
              id="section-food-menu-list"
              className={widgetWrapperClass('Padding', 'px-4 py-2')}
            >
              {widgetTag('Padding')}
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-bold text-slate-900">
                  {selectedCategory} ({filteredItems.length} items)
                </h3>
                <span className="text-[10px] text-slate-500 font-medium">
                  {filteredItems.length >= 6 ? '✓ 6+ items displayed' : 'Menu Catalog'}
                </span>
              </div>

              {filteredItems.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center border border-dashed border-slate-300 my-4">
                  <div className="text-3xl mb-2">🍗</div>
                  <p className="text-xs font-semibold text-slate-700">No food items found matching "{searchQuery}"</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setSelectedCategory('All Items'); }}
                    className="mt-3 text-xs text-[#D62300] font-bold underline"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredItems.map((item) => {
                    const inCart = cart.find((ci) => ci.item.id === item.id);
                    return (
                      // [WIDGET: Card] - Food item card
                      <div
                        key={item.id}
                        onClick={() => setSelectedItemDetail(item)}
                        className={widgetWrapperClass('Card', 'bg-white rounded-xl border border-slate-200/80 p-3 shadow-2xs hover:shadow-md transition-all cursor-pointer flex gap-3 group')}
                      >
                        {widgetTag('Card')}
                        {/* Food Image (Requirement 2) */}
                        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          {item.isBestSeller && (
                            <span className="absolute top-1 left-1 bg-amber-500 text-slate-950 font-extrabold text-[8px] px-1 py-0.5 rounded shadow">
                              POPULAR
                            </span>
                          )}
                        </div>

                        {/* Food Details (Requirement 2) */}
                        <div className={widgetWrapperClass('Column', 'flex-1 flex flex-col justify-between min-w-0')}>
                          {widgetTag('Column')}
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              {/* Category Badge */}
                              <span className="text-[9px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                                {item.category}
                              </span>
                              {/* Price */}
                              <span className="font-extrabold text-sm text-[#D62300]">
                                ₱{item.price.toFixed(2)}
                              </span>
                            </div>

                            {/* Food Name */}
                            <h4 className="font-bold text-xs text-slate-900 mt-1 leading-tight group-hover:text-[#D62300] transition-colors truncate">
                              {item.name}
                            </h4>

                            {/* Food Description */}
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </div>

                          {/* [WIDGET: Row] - Actions */}
                          <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100">
                            <span className="text-[10px] text-slate-400 font-medium">
                              {item.calories || 'Delicious treat'}
                            </span>

                            {/* Interactive Order Button (Requirement 4) */}
                            {inCart ? (
                              <div className="flex items-center gap-1.5 bg-red-50 p-0.5 rounded-lg border border-red-200">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateQuantity(item.id, -1);
                                  }}
                                  className="w-5 h-5 bg-white text-[#D62300] rounded flex items-center justify-center font-bold text-xs shadow-2xs hover:bg-red-100"
                                >
                                  -
                                </button>
                                <span className="text-xs font-bold text-[#D62300] px-1">
                                  {inCart.quantity}
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateQuantity(item.id, 1);
                                  }}
                                  className="w-5 h-5 bg-[#D62300] text-white rounded flex items-center justify-center font-bold text-xs shadow-2xs hover:bg-[#b51c00]"
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <button
                                id={`btn-order-${item.id}`}
                                onClick={(e) => handleAddToCart(item, e)}
                                className={widgetWrapperClass('ElevatedButton', 'bg-[#D62300] hover:bg-[#b51c00] active:scale-95 text-white text-[11px] font-bold px-3 py-1 rounded-md shadow-2xs flex items-center gap-1 transition-all')}
                              >
                                {widgetTag('ElevatedButton')}
                                <Plus className="w-3 h-3" />
                                <span>Order</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Footer Credits */}
            <div className="p-6 text-center text-slate-400 text-xs space-y-1 border-t border-slate-200 mt-6 bg-white">
              <p className="font-semibold text-slate-600">Jollibee Food Menu App • Flutter Lab Activity</p>
              <p className="text-[10px]">Built with 17+ Flutter Widgets (Scaffold, Card, Row, Column, etc.)</p>
            </div>
          </div>

          {/* ============================================================= */}
          {/* FLOATING SNACKBAR (Requirement 4: Order notification) */}
          {/* ============================================================= */}
          {activeSnackBar && (
            <div 
              id="flutter-snackbar"
              className="absolute bottom-16 left-3 right-3 bg-[#1F2937] text-white p-3 rounded-xl shadow-xl z-40 flex items-center justify-between animate-in fade-in slide-in-from-bottom-4 duration-200 border border-slate-700"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">{activeSnackBar.message}</p>
                  {activeSnackBar.sub && (
                    <p className="text-[10px] text-amber-300">{activeSnackBar.sub}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setShowCartDialog(true)}
                className="text-[11px] font-extrabold text-[#F9A01B] hover:text-amber-300 ml-2 uppercase shrink-0 px-2 py-1 bg-white/10 rounded"
              >
                View Tray
              </button>
            </div>
          )}

          {/* ============================================================= */}
          {/* BOTTOM TRAY BAR (Quick Checkout Summary) */}
          {/* ============================================================= */}
          {totalCartCount > 0 && (
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-2.5 px-4 flex items-center justify-between z-30 shadow-lg">
              <div>
                <span className="text-[10px] text-slate-500 font-medium">Order Subtotal:</span>
                <p className="text-sm font-black text-[#D62300]">
                  ₱{totalCartPrice.toFixed(2)} <span className="text-[10px] font-normal text-slate-600">({totalCartCount} items)</span>
                </p>
              </div>
              <button
                id="btn-checkout-bottom-bar"
                onClick={() => setShowCartDialog(true)}
                className="bg-[#D62300] hover:bg-[#b51c00] text-white text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center gap-1.5 active:scale-95 transition-transform"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>VIEW ORDER TRAY</span>
              </button>
            </div>
          )}

          {/* ============================================================= */}
          {/* DIALOG 1: CONTACT RESTAURANT ALERTDIALOG (Requirement 4) */}
          {/* ============================================================= */}
          {showContactDialog && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
              <div 
                id="flutter-alertdialog-contact"
                className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150"
              >
                {/* Dialog Header */}
                <div className="bg-[#D62300] text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white text-[#D62300] flex items-center justify-center font-bold text-sm shadow">
                      🐝
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">Contact Jollibee</h4>
                      <p className="text-[10px] text-amber-200 font-medium">Store & Delivery Support</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowContactDialog(false)}
                    className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Dialog Body (ListTiles) */}
                <div className="p-4 space-y-3 text-xs">
                  {/* Delivery Hotline ListTile */}
                  <div className="flex items-start gap-3 p-2.5 bg-amber-50/70 rounded-xl border border-amber-100">
                    <div className="w-8 h-8 rounded-lg bg-[#D62300] text-white flex items-center justify-center shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Nationwide Delivery Hotline:</span>
                      <span className="text-sm font-extrabold text-[#D62300]">{RESTAURANT_INFO.contactNumber}</span>
                      <p className="text-[10px] text-slate-500 mt-0.5">Press 1 for Delivery • Toll-Free via landline</p>
                    </div>
                  </div>

                  {/* Location ListTile */}
                  <div className="flex items-start gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Store Location:</span>
                      <span className="text-[11px] text-slate-600 leading-snug block">{RESTAURANT_INFO.location}</span>
                    </div>
                  </div>

                  {/* Hours ListTile */}
                  <div className="flex items-start gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">Operating Hours:</span>
                      <span className="text-[11px] text-slate-600 block">{RESTAURANT_INFO.openingHours}</span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="text-[11px] text-slate-500 pt-1 text-center">
                    Email: <span className="font-semibold text-slate-800">{RESTAURANT_INFO.contactEmail}</span>
                  </div>
                </div>

                {/* Dialog Actions (TextButton & ElevatedButton) */}
                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setShowContactDialog(false)}
                    className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-slate-800"
                  >
                    CLOSE
                  </button>
                  <button
                    onClick={() => {
                      setShowContactDialog(false);
                      triggerSnackBar("Simulating phone call to Jollibee Hotline #8-7000...");
                    }}
                    className="px-4 py-2 text-xs font-bold bg-[#D62300] hover:bg-[#b51c00] text-white rounded-lg shadow-sm flex items-center gap-1.5 active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>CALL HOTLINE</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* DIALOG 2: CART / ORDER TRAY MODAL */}
          {/* ============================================================= */}
          {showCartDialog && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
              <div 
                id="flutter-cart-modal"
                className="bg-white rounded-2xl w-full max-w-sm max-h-[85%] flex flex-col overflow-hidden shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150"
              >
                {/* Cart Header */}
                <div className="bg-[#D62300] text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-amber-300" />
                    <h4 className="font-extrabold text-sm text-white">Your Jollibee Tray</h4>
                  </div>
                  <button 
                    onClick={() => setShowCartDialog(false)}
                    className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Cart Items List */}
                <div className="p-4 overflow-y-auto flex-1 space-y-2.5">
                  {cart.length === 0 ? (
                    <div className="text-center py-8 text-slate-400">
                      <div className="text-4xl mb-2">🛒</div>
                      <p className="text-xs font-semibold text-slate-700">Your food tray is empty</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Click 'Order' on any item to add it.</p>
                    </div>
                  ) : (
                    cart.map((ci) => (
                      <div 
                        key={ci.item.id}
                        className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img 
                            src={ci.item.image} 
                            alt={ci.item.name} 
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div className="min-w-0">
                            <h5 className="font-bold text-slate-900 truncate text-[11px]">{ci.item.name}</h5>
                            <span className="text-[10px] text-[#D62300] font-semibold">
                              ₱{ci.item.price.toFixed(2)} each
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-md p-0.5">
                            <button
                              onClick={() => handleUpdateQuantity(ci.item.id, -1)}
                              className="w-5 h-5 text-slate-600 hover:text-red-600 font-bold flex items-center justify-center text-xs"
                            >
                              -
                            </button>
                            <span className="font-bold px-1 text-slate-800 text-xs">{ci.quantity}</span>
                            <button
                              onClick={() => handleUpdateQuantity(ci.item.id, 1)}
                              className="w-5 h-5 text-slate-600 hover:text-green-600 font-bold flex items-center justify-center text-xs"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-black text-slate-900 text-xs w-14 text-right">
                            ₱{(ci.item.price * ci.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Cart Footer */}
                {cart.length > 0 && (
                  <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Items Total ({totalCartCount})</span>
                        <span>₱{totalCartPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Estimated Tax & Delivery</span>
                        <span className="text-green-600 font-bold">FREE</span>
                      </div>
                      <div className="flex justify-between font-black text-sm text-slate-900 pt-1 border-t border-slate-200">
                        <span>Total Amount</span>
                        <span className="text-[#D62300]">₱{totalCartPrice.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setCart([])}
                        className="px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        CLEAR
                      </button>
                      <button
                        id="btn-confirm-order-checkout"
                        onClick={() => {
                          setShowCartDialog(false);
                          setShowOrderSuccessDialog(true);
                        }}
                        className="flex-1 bg-[#D62300] hover:bg-[#b51c00] text-white text-xs font-bold py-2.5 rounded-xl shadow flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>PLACE ORDER NOW</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* DIALOG 3: ORDER SUCCESS ALERTDIALOG (Requirement 4) */}
          {/* ============================================================= */}
          {showOrderSuccessDialog && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs z-50 flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white rounded-2xl w-full max-w-xs p-5 text-center shadow-2xl border border-amber-200 animate-in zoom-in-95">
                <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-3 text-2xl">
                  🎉
                </div>
                <h4 className="text-base font-black text-slate-900">Order Placed Successfully!</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Your delicious Jollibee order has been received by the kitchen!
                </p>
                <div className="my-3 p-2 bg-amber-50 rounded-lg text-xs font-semibold text-amber-900 border border-amber-200">
                  Estimated Delivery: 20–30 mins 🛵
                </div>
                <button
                  onClick={() => {
                    setShowOrderSuccessDialog(false);
                    setCart([]);
                  }}
                  className="w-full bg-[#D62300] text-white font-bold py-2 rounded-xl text-xs shadow active:scale-95"
                >
                  AWESOME, THANKS!
                </button>
              </div>
            </div>
          )}

          {/* ============================================================= */}
          {/* MODAL 4: FOOD ITEM DETAIL BOTTOM SHEET */}
          {/* ============================================================= */}
          {selectedItemDetail && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xs z-50 flex flex-col justify-end animate-in fade-in duration-150">
              <div className="bg-white rounded-t-3xl max-h-[88%] overflow-y-auto p-4 space-y-3 animate-in slide-in-from-bottom duration-200 border-t border-slate-200">
                <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-1" />
                
                <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-100">
                  <img 
                    src={selectedItemDetail.image} 
                    alt={selectedItemDetail.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedItemDetail(null)}
                    className="absolute top-2 right-2 bg-black/60 text-white p-1.5 rounded-full hover:bg-black/80"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                      {selectedItemDetail.category}
                    </span>
                    <span className="text-lg font-black text-[#D62300]">
                      ₱{selectedItemDetail.price.toFixed(2)}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 mt-1">
                    {selectedItemDetail.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {selectedItemDetail.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs py-1">
                  <div className="bg-slate-50 p-2 rounded-lg text-slate-700">
                    <span className="text-[10px] text-slate-400 block">Energy</span>
                    <strong>{selectedItemDetail.calories || '350 kcal'}</strong>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-lg text-slate-700">
                    <span className="text-[10px] text-slate-400 block">Prep Time</span>
                    <strong>{selectedItemDetail.prepTime || '3-5 mins'}</strong>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => {
                      handleAddToCart(selectedItemDetail);
                      setSelectedItemDetail(null);
                    }}
                    className="flex-1 bg-[#D62300] hover:bg-[#b51c00] text-white text-xs font-black py-3 rounded-xl shadow flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>ADD TO TRAY (₱{selectedItemDetail.price.toFixed(2)})</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
