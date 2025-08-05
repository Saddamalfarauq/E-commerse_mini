import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from './components/ProductList';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authFormType, setAuthFormType] = useState('login'); // 'login' or 'register'
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [currentCheckoutStep, setCurrentCheckoutStep] = useState(1);
  const [isOrderHistoryModalOpen, setIsOrderHistoryModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState(500); // For price slider
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Cart functions
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const addToCart = (productId) => {
    const productToAdd = products.find(p => p._id === productId);
    if (productToAdd) {
      setCart(prevCart => {
        const existingItem = prevCart.find(item => item._id === productId);
        if (existingItem) {
          return prevCart.map(item =>
            item._id === productId ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          return [...prevCart, { ...productToAdd, quantity: 1 }];
        }
      });
      showNotification('Product added to cart!');
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item._id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(item =>
        item._id === productId ? { ...item, quantity: item.quantity + change } : item
      );
      return updatedCart.filter(item => item.quantity > 0);
    });
  };

  const calculateCartTotals = () => {
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = subtotalAmount > 0 ? 9.99 : 0;
    const totalAmount = subtotalAmount + shippingCost;
    return { subtotalAmount, shippingCost, totalAmount };
  };

  const { subtotalAmount, shippingCost, totalAmount } = calculateCartTotals();

  // Auth functions
  const showAuthModal = () => {
    setIsAuthModalOpen(true);
    setAuthFormType('login');
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const loadAuthForm = (type) => {
    setAuthFormType(type);
  };

  const simulateLogin = () => {
    setIsLoggedIn(true);
    closeAuthModal();
    showNotification('Successfully signed in!');
  };

  const simulateRegister = () => {
    setIsLoggedIn(true);
    closeAuthModal();
    showNotification('Account created successfully!');
  };

  // Checkout functions
  const startCheckout = () => {
    if (cart.length === 0) {
      showNotification('Your cart is empty!');
      return;
    }
    toggleCart();
    setIsCheckoutModalOpen(true);
    setCurrentCheckoutStep(1);
  };

  const closeCheckout = () => {
    setIsCheckoutModalOpen(false);
  };

  const nextCheckoutStep = () => {
    if (currentCheckoutStep < 3) {
      setCurrentCheckoutStep(prevStep => prevStep + 1);
    }
  };

  const prevCheckoutStep = () => {
    if (currentCheckoutStep > 1) {
      setCurrentCheckoutStep(prevStep => prevStep - 1);
    }
  };

  const completeOrder = () => {
    setCart([]);
    closeCheckout();
    showNotification('Order completed successfully! Check your email for confirmation.');
  };

  // Order History functions
  const showOrderHistory = () => {
    setIsOrderHistoryModalOpen(true);
  };

  const closeOrderHistory = () => {
    setIsOrderHistoryModalOpen(false);
  };

  const toggleOrderDetails = (orderId) => {
    // This would typically involve state management for each order's details visibility
    // For now, we'll just log it.
    console.log(`Toggle details for order: ${orderId}`);
  };

  // Notification function
  const showNotification = (message) => {
    // This would typically involve a notification component or library
    console.log("Notification:", message);
    // For a simple visual, you could add a div to the body and remove it after a timeout
  };

  // Dummy order data for order history
  const orders = [
    {
      id: 'MS-2024001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 299.99,
      items: [
        {
          name: 'Wireless Headphones Pro',
          quantity: 1,
          price: 299.99
        }
      ]
    },
    {
      id: 'MS-2024002',
      date: '2024-01-10',
      status: 'Shipped',
      total: 529.98,
      items: [
        {
          name: 'Smart Watch Series X',
          quantity: 1,
          price: 399.99
        },
        {
          name: 'Designer Backpack',
          quantity: 1,
          price: 129.99
        }
      ]
    }
  ];

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(response => {
        if (Array.isArray(response.data) && response.data.length > 0) {
          setProducts(response.data);
          setFilteredProducts(response.data);
        } else {
          // fallback dummy data jika API kosong
          const dummyProducts = [
            {
              _id: '1',
              name: 'Wireless Headphones Pro',
              price: 299.99,
              imageUrl: 'https://dummyimage.com/300x300/14B8A6/fff&text=Headphones',
              description: 'Premium wireless headphones with noise cancellation',
              rating: 4.8,
              category: 'Electronics'
            },
            {
              _id: '2',
              name: 'Smart Watch Series X',
              price: 399.99,
              imageUrl: 'https://dummyimage.com/300x300/FF6B6B/fff&text=Smart+Watch',
              description: 'Advanced fitness tracking and health monitoring',
              rating: 4.6,
              category: 'Electronics'
            },
            {
              _id: '3',
              name: 'Designer Backpack',
              price: 129.99,
              imageUrl: 'https://dummyimage.com/300x300/4F46E5/fff&text=Backpack',
              description: 'Stylish and functional everyday backpack',
              rating: 4.4,
              category: 'Fashion'
            }
          ];
          setProducts(dummyProducts);
          setFilteredProducts(dummyProducts);
        }
        setLoading(false);
      })
      .catch(error => {
        // fallback dummy data jika error
        const dummyProducts = [
          {
            _id: '1',
            name: 'Wireless Headphones Pro',
            price: 299.99,
            imageUrl: 'https://dummyimage.com/300x300/14B8A6/fff&text=Headphones',
            description: 'Premium wireless headphones with noise cancellation',
            rating: 4.8,
            category: 'Electronics'
          },
          {
            _id: '2',
            name: 'Smart Watch Series X',
            price: 399.99,
            imageUrl: 'https://dummyimage.com/300x300/FF6B6B/fff&text=Smart+Watch',
            description: 'Advanced fitness tracking and health monitoring',
            rating: 4.6,
            category: 'Electronics'
          },
          {
            _id: '3',
            name: 'Designer Backpack',
            price: 129.99,
            imageUrl: 'https://dummyimage.com/300x300/4F46E5/fff&text=Backpack',
            description: 'Stylish and functional everyday backpack',
            rating: 4.4,
            category: 'Fashion'
          }
        ];
        setProducts(dummyProducts);
        setFilteredProducts(dummyProducts);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    const newFilteredProducts = products.filter(product =>
      product.name.toLowerCase().includes(lowercasedSearchTerm) ||
      product.description.toLowerCase().includes(lowercasedSearchTerm)
    );
    setFilteredProducts(newFilteredProducts);
  }, [searchTerm, products]);

  return (
    <div className="bg-neutral min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">ModernShop</h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <input
                  type="text"
                  id="searchInput"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                  <svg className="h-5 w-5 min-h-[20px] min-w-[20px] max-h-5 max-w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {!isLoggedIn ? (
                <button onClick={showAuthModal} className="text-gray-700 hover:text-primary transition-colors">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                </button>
              ) : (
                <div className="relative">
                  <button onClick={() => console.log("Toggle user menu")} className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                      JD
                    </div>
                  </button>
                  {/* User menu placeholder - would need more state/logic */}
                  {/* <div id="userMenu" className="hidden absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                    <div className="py-1">
                      <button onClick={showOrderHistory} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Order History</button>
                      <button onClick={() => setIsLoggedIn(false)} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign Out</button>
                    </div>
                  </div> */}
                </div>
              )}

              {/* Cart Icon */}
              <button onClick={toggleCart} className="relative text-gray-700 hover:text-primary transition-colors">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"></path>
                </svg>
                <span id="cartCounter" className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <aside className="lg:w-64 bg-white rounded-xl shadow-lg p-6 h-fit">
            <h3 className="text-lg font-semibold mb-6 text-gray-800">Filters</h3>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-medium mb-3 text-gray-700">Categories</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" defaultChecked />
                  <span className="ml-2 text-sm text-gray-600">Electronics</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-gray-600">Fashion</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-gray-600">Home & Garden</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-gray-600">Sports</span>
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="font-medium mb-3 text-gray-700">Price Range</h4>
              <div className="space-y-3">
                <input
                  type="range"
                  id="priceSlider"
                  min="0"
                  max="1000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="price-slider w-full"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>$0</span>
                  <span id="priceValue">${priceRange}</span>
                  <span>$1000</span>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
              <h4 className="font-medium mb-3 text-gray-700">Rating</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-gray-600">⭐⭐⭐⭐⭐ & up</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-gray-600">⭐⭐⭐⭐ & up</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-gray-600">⭐⭐⭐ & up</span>
                </label>
              </div>
            </div>

            <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-all">
              Apply Filters
            </button>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
              <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Customer Rating</option>
                <option>Newest First</option>
              </select>
            </div>

            <div id="productGrid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {loading ? (
                <div className="col-span-full flex justify-center items-center py-10">
                  <div className="loading-spinner"></div>
                  <span className="ml-4 text-gray-500">Loading products...</span>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="col-span-full text-center text-gray-500 py-10">No products found.</div>
              ) : (
                filteredProducts.map(product => (
                  <div key={product._id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover flex flex-col h-full">
                    <div className="relative aspect-w-1 aspect-h-1 w-full">
                      <img 
                        src={product.imageUrl || 'https://dummyimage.com/300x300/cccccc/fff&text=No+Image'} 
                        alt={product.name} 
                        className="object-cover w-full h-full bg-gray-100" 
                        onError={e => { e.target.onerror = null; e.target.src = 'https://dummyimage.com/300x300/cccccc/fff&text=No+Image'; }}
                      />
                      <div className="absolute top-2 right-2">
                        <button className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all">
                          <svg className="h-5 w-5 text-gray-600 hover:text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                      <div className="flex items-center mb-3">
                        <div className="flex text-yellow-400">
                          {'★'.repeat(Math.floor(product.rating || 0))}{'☆'.repeat(5 - Math.floor(product.rating || 0))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">({product.rating || 0})</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto pt-2">
                        <span className="text-2xl font-bold text-primary">Rp {product.price}</span>
                        <button onClick={() => addToCart(product._id)} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all flex items-center space-x-2">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"></path>
                          </svg>
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Shopping Cart Slide-out */}
      <div id="cartPanel" className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl transform transition-transform duration-300 z-50 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b">
            <h3 className="text-lg font-semibold">Shopping Cart</h3>
            <button onClick={toggleCart} className="text-gray-400 hover:text-gray-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <div id="cartItems" className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <svg className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"></path>
                </svg>
                <p className="text-gray-500">Your cart is empty</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item._id} className="flex items-center space-x-4 py-4 border-b border-gray-100">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">Rp {item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateQuantity(item._id, -1)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path>
                      </svg>
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, 1)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                      </svg>
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700 transition-colors">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="border-t p-6">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span id="subtotal">Rp {subtotalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span id="shipping">Rp {shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg border-t pt-2">
                <span>Total:</span>
                <span id="total">Rp {totalAmount.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={startCheckout} className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-all font-medium">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutModalOpen && (
        <div id="checkoutModal" className="fixed inset-0 modal-backdrop flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Progress Indicator */}
            <div className="p-6 border-b">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
                <button onClick={closeCheckout} className="text-gray-400 hover:text-gray-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              <div className="flex items-center">
                <div className={`progress-step ${currentCheckoutStep >= 1 ? 'active' : ''} flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium`}>1</div>
                <div className="flex-1 h-1 bg-gray-200 mx-2">
                  <div className="h-full bg-primary rounded transition-all duration-300" style={{ width: `${(currentCheckoutStep - 1) * 50}%` }}></div>
                </div>
                <div className={`progress-step ${currentCheckoutStep >= 2 ? 'active' : ''} flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-sm font-medium`}>2</div>
                <div className="flex-1 h-1 bg-gray-200 mx-2"></div>
                <div className={`progress-step ${currentCheckoutStep >= 3 ? 'active' : ''} flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-sm font-medium`}>3</div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-600">
                <span>Shipping</span>
                <span>Payment</span>
                <span>Confirmation</span>
              </div>
            </div>

            <div id="checkoutContent" className="p-6">
              {currentCheckoutStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold mb-4">Shipping Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input type="text" id="firstName" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input type="text" id="lastName" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <input type="text" id="address" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">City</label>
                      <input type="text" id="city" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">State</label>
                      <select id="state" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent">
                        <option>Select State</option>
                        <option>California</option>
                        <option>New York</option>
                        <option>Texas</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                      <input type="text" id="zipCode" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button onClick={nextCheckoutStep} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all">
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {currentCheckoutStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
                  <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <p className="text-sm text-gray-600 mb-2">⚠️ Demo Mode - This is a sample payment form</p>
                    <p className="text-xs text-gray-500">No real payment will be processed</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                      <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                        <input type="text" id="expiryDate" placeholder="MM/YY" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                        <input type="text" id="cvv" placeholder="123" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="cardholderName" className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                      <input type="text" id="cardholderName" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button onClick={prevCheckoutStep} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-all">
                      Back
                    </button>
                    <button onClick={nextCheckoutStep} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-all">
                      Review Order
                    </button>
                  </div>
                </div>
              )}

              {currentCheckoutStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold mb-4">Order Confirmation</h3>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                      <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <p className="text-green-800 font-medium">Order placed successfully!</p>
                    </div>
                    <p className="text-green-700 text-sm mt-1">Order #MS-{Date.now()}</p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium mb-3">Order Summary</h4>
                    <div className="space-y-2">
                      {cart.map(item => (
                        <div key={item._id} className="flex justify-between text-sm">
                          <span>{item.name} x {item.quantity}</span>
                          <span>Rp {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between text-sm">
                          <span>Subtotal:</span>
                          <span>Rp {subtotalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Shipping:</span>
                          <span>Rp {shippingCost.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <span>Total:</span>
                          <span>Rp {totalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button onClick={prevCheckoutStep} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-all">
                      Back
                    </button>
                    <button onClick={completeOrder} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all">
                      Complete Order
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {isAuthModalOpen && (
        <div id="authModal" className="fixed inset-0 modal-backdrop flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 id="authTitle" className="text-2xl font-bold text-gray-800">{authFormType === 'login' ? 'Sign In' : 'Create Account'}</h2>
                <button onClick={closeAuthModal} className="text-gray-400 hover:text-gray-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              <div id="authContent">
                {authFormType === 'login' ? (
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <p className="text-sm text-gray-600 mb-2">⚠️ Demo Mode - Authentication is simulated</p>
                      <p className="text-xs text-gray-500">Use any email and password to continue</p>
                    </div>
                    <div>
                      <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" id="loginEmail" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                      <input type="password" id="loginPassword" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <button onClick={simulateLogin} className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-all">
                      Sign In
                    </button>
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Or continue with</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                        <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Google
                      </button>
                      <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                        <svg className="h-5 w-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        Facebook
                      </button>
                    </div>
                    <p className="text-center text-sm text-gray-600">
                      Don't have an account?
                      <button onClick={() => loadAuthForm('register')} className="text-primary hover:underline">Sign up</button>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <p className="text-sm text-gray-600 mb-2">⚠️ Demo Mode - Registration is simulated</p>
                      <p className="text-xs text-gray-500">Use any information to continue</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="registerFirstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input type="text" id="registerFirstName" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div>
                        <label htmlFor="registerLastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input type="text" id="registerLastName" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="registerEmail" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" id="registerEmail" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="registerPassword" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                      <input type="password" id="registerPassword" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                      <input type="password" id="confirmPassword" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent" />
                    </div>
                    <button onClick={simulateRegister} className="w-full bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-all">
                      Create Account
                    </button>
                    <p className="text-center text-sm text-gray-600">
                      Already have an account?
                      <button onClick={() => loadAuthForm('login')} className="text-primary hover:underline">Sign in</button>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Order History Modal */}
      {isOrderHistoryModalOpen && (
        <div id="orderHistoryModal" className="fixed inset-0 modal-backdrop flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
                <button onClick={closeOrderHistory} className="text-gray-400 hover:text-gray-600">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div id="orderHistoryContent" className="p-6">
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-800">Order {order.id}</h3>
                        <p className="text-sm text-gray-600">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>{order.status}</span>
                        <p className="font-semibold mt-1">Rp {order.total.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="border-t pt-3">
                      <button onClick={() => toggleOrderDetails(order.id)} className="text-primary hover:underline text-sm">
                        View Details
                      </button>
                      {/* This part would need more complex state to actually show/hide details */}
                      {/* <div id={`details-${order.id}`} className="hidden mt-3 space-y-2">
                        {order.items.map(item => (
                          <div key={item.name} className="flex justify-between text-sm">
                            <span>{item.name} x {item.quantity}</span>
                            <span>Rp {item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div> */}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;