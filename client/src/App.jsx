import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('menu');
  const [user, setUser] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 9, minutes: 30, seconds: 0 });
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2000);
  };

  const faqs = [
    { q: 'What are your opening hours?', a: 'We are open every day from 8:00 AM to 10:00 PM.' },
    { q: 'Do you offer home delivery?', a: 'Yes! We deliver within 5km. Free delivery on orders above ₹300.' },
    { q: 'Can I customize my order?', a: 'Absolutely — just mention your preferences in the order notes.' },
    { q: 'Do you have vegan options?', a: 'Yes, several of our bakery and coffee items have vegan alternatives available on request.' },
    { q: 'How do I cancel my table reservation?', a: 'Please contact us via the Contact Us page with your reservation details.' }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' });
  const [authMessage, setAuthMessage] = useState('');

  const [checkoutForm, setCheckoutForm] = useState({ customerName: '', phone: '', address: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [myOrders, setMyOrders] = useState([]);

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [paymentError, setPaymentError] = useState('');

  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', category: '', image: '' });
  const [adminMessage, setAdminMessage] = useState('');

  const [reservationForm, setReservationForm] = useState({ name: '', phone: '', date: '', time: '', guests: '', notes: '' });
  const [reservationDone, setReservationDone] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ userName: '', rating: 5, comment: '' });

  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          clearInterval(timer);
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchProducts = () => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log('Error fetching products:', err));
  };

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item._id === product._id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    showToast(`✅ ${product.name} added to cart!`);
  };

  const increaseQty = (id) => {
    setCart(cart.map((item) => (item._id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) => (item._id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const favoriteProducts = products.filter((p) => favorites.includes(p._id));

  const handleSignup = async (e) => {
    e.preventDefault();
    setAuthMessage('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupForm)
      });
      const data = await res.json();
      if (res.ok) {
        setAuthMessage('Account created! Please login.');
        setView('login');
      } else {
        setAuthMessage(data.message);
      }
    } catch (err) {
      setAuthMessage('Something went wrong');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthMessage('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        setView('menu');
        setAuthMessage('');
      } else {
        setAuthMessage(data.message);
      }
    } catch (err) {
      setAuthMessage('Something went wrong');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('menu');
  };

  const goToPayment = (e) => {
    e.preventDefault();
    setPaymentError('');
    setView('payment');
  };

  const handlePlaceOrder = async () => {
    const itemsForOrder = cart.map((item) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }));

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user ? user.id : null,
          customerName: checkoutForm.customerName,
          phone: checkoutForm.phone,
          address: checkoutForm.address,
          items: itemsForOrder,
          totalAmount: totalPrice
        })
      });

      if (res.ok) {
        setOrderPlaced(true);
        setCart([]);
        setCheckoutForm({ customerName: '', phone: '', address: '' });
        setUpiId('');
        setCardDetails({ number: '', expiry: '', cvv: '' });
      }
    } catch (err) {
      console.log('Error placing order:', err);
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setPaymentError('');

    if (paymentMethod === 'upi') {
      if (!upiId.includes('@')) {
        setPaymentError('Please enter a valid UPI ID (e.g. name@bank)');
        return;
      }
    } else {
      if (cardDetails.number.length < 12 || cardDetails.expiry === '' || cardDetails.cvv.length < 3) {
        setPaymentError('Please fill valid card details');
        return;
      }
    }

    setView('checkout');
    handlePlaceOrder();
  };

  const fetchMyOrders = async () => {
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:5000/api/orders/user/${user.id}`);
      const data = await res.json();
      setMyOrders(data);
    } catch (err) {
      console.log('Error fetching orders:', err);
    }
  };

  const openMyOrders = () => {
    fetchMyOrders();
    setView('orders');
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setAdminMessage('');
    try {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price)
        })
      });
      if (res.ok) {
        setAdminMessage('Product added successfully!');
        setNewProduct({ name: '', description: '', price: '', category: '', image: '' });
        fetchProducts();
      } else {
        setAdminMessage('Failed to add product');
      }
    } catch (err) {
      setAdminMessage('Something went wrong');
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (err) {
      console.log('Error deleting product:', err);
    }
  };

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...reservationForm,
          guests: Number(reservationForm.guests)
        })
      });
      if (res.ok) {
        setReservationDone(true);
        setReservationForm({ name: '', phone: '', date: '', time: '', guests: '', notes: '' });
      }
    } catch (err) {
      console.log('Error making reservation:', err);
    }
  };

  const openReviews = async (product) => {
    setSelectedProduct(product);
    setView('reviews');
    try {
      const res = await fetch(`http://localhost:5000/api/reviews/${product._id}`);
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.log('Error fetching reviews:', err);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct._id,
          userName: reviewForm.userName,
          rating: Number(reviewForm.rating),
          comment: reviewForm.comment
        })
      });
      if (res.ok) {
        const newReview = await res.json();
        setReviews([newReview, ...reviews]);
        setReviewForm({ userName: '', rating: 5, comment: '' });
      }
    } catch (err) {
      console.log('Error adding review:', err);
    }
  };

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      if (res.ok) {
        setContactSent(true);
        setContactForm({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.log('Error sending message:', err);
    }
  };

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      <header className="navbar">
        <h1 onClick={() => setView('menu')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="/logo.jpeg" alt="BrewHub" style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
          BrewHub
        </h1>
        <div className="nav-right">
          <button className="nav-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className="nav-btn" onClick={() => { setReservationDone(false); setView('reservation'); }}>🪑 Reserve Table</button>
          {user ? (
            <>
              <span className="user-name">Hi, {user.name}</span>
              <button className="nav-btn" onClick={() => setView('favorites')}>❤️ Favorites</button>
              <button className="nav-btn" onClick={openMyOrders}>My Orders</button>
              <button className="nav-btn" onClick={() => setView('admin')}>Admin</button>
              <button className="nav-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="nav-btn" onClick={() => setView('favorites')}>❤️ Favorites</button>
              <button className="nav-btn" onClick={() => setView('login')}>Login</button>
            </>
          )}
          <div className="cart-info" onClick={() => setView('cart')}>
            🛒 {totalItems} items | ₹{totalPrice}
          </div>
        </div>
      </header>

      {view === 'menu' && (
        <>
          <div className="hero-banner">
            <img src="/logo.jpeg" alt="BrewHub Logo" className="hero-logo" />
            <div className="hero-overlay">
              <h2>Welcome to BrewHub</h2>
              <p>Handcrafted coffee, baked fresh daily, served with love</p>
            </div>
          </div>

          <div className="flash-sale-banner">
            <span className="flash-icon">⚡</span>
            <div className="flash-text">
              <h3>Flash Sale — Extra 15% OFF!</h3>
              <p>Hurry, offer ends in:</p>
            </div>
            <div className="countdown">
              <div className="countdown-box">{String(timeLeft.hours).padStart(2, '0')}<span>hrs</span></div>
              <div className="countdown-box">{String(timeLeft.minutes).padStart(2, '0')}<span>min</span></div>
              <div className="countdown-box">{String(timeLeft.seconds).padStart(2, '0')}<span>sec</span></div>
            </div>
          </div>

          <div className="offers-section">
            <div className="offer-card">
              <span className="offer-badge">20% OFF</span>
              <h4>First Order Special</h4>
              <p>New here? Get 20% off your first purchase</p>
            </div>
            <div className="offer-card">
              <span className="offer-badge">BUY 2 GET 1</span>
              <h4>Bakery Combo</h4>
              <p>On all bakery items every weekend</p>
            </div>
            <div className="offer-card">
              <span className="offer-badge">FREE DELIVERY</span>
              <h4>Orders above ₹300</h4>
              <p>No delivery charges on bigger orders</p>
            </div>
          </div>

          <div className="gallery-section">
            <h2 className="gallery-title">A Glimpse Inside BrewHub</h2>
            <div className="gallery-grid">
              <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400" alt="Cafe interior" />
              <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400" alt="Coffee brewing" />
              <img src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=400" alt="Cafe seating" />
              <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400" alt="Barista at work" />
            </div>
          </div>

          <div className="faq-section">
            <h2 className="faq-title">Frequently Asked Questions</h2>
            {faqs.map((item, index) => (
              <div className="faq-item" key={index}>
                <div className="faq-question" onClick={() => toggleFaq(index)}>
                  <span>{item.q}</span>
                  <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
                </div>
                {openFaq === index && <div className="faq-answer">{item.a}</div>}
              </div>
            ))}
          </div>

          <div className="category-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product._id}>
                <button className="fav-btn" onClick={() => toggleFavorite(product._id)}>
                  {favorites.includes(product._id) ? '❤️' : '🤍'}
                </button>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p className="price">₹{product.price}</p>
                <button className="add-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
                <button className="review-link-btn" onClick={() => openReviews(product)}>
                  ⭐ Reviews
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {view === 'reviews' && selectedProduct && (
        <div className="cart-page">
          <h2>{selectedProduct.name} — Reviews</h2>
          <button className="back-btn" onClick={() => setView('menu')}>← Back to Menu</button>

          {averageRating && (
            <p className="avg-rating">
              ⭐ {averageRating} average ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
            </p>
          )}

          <div className="review-form-box">
            <h3>Write a Review</h3>
            <form onSubmit={handleAddReview}>
              <input
                type="text"
                placeholder="Your Name"
                value={reviewForm.userName}
                onChange={(e) => setReviewForm({ ...reviewForm, userName: e.target.value })}
                required
              />
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
              >
                <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                <option value="4">⭐⭐⭐⭐ (4)</option>
                <option value="3">⭐⭐⭐ (3)</option>
                <option value="2">⭐⭐ (2)</option>
                <option value="1">⭐ (1)</option>
              </select>
              <textarea
                placeholder="Share your experience (optional)"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              ></textarea>
              <button type="submit" className="auth-btn">Submit Review</button>
            </form>
          </div>

          {reviews.length === 0 ? (
            <p className="empty-cart">No reviews yet — be the first!</p>
          ) : (
            reviews.map((review) => (
              <div className="review-card" key={review._id}>
                <div className="review-card-header">
                  <span className="review-name">{review.userName}</span>
                  <span className="review-stars">{'⭐'.repeat(review.rating)}</span>
                </div>
                {review.comment && <p className="review-comment">{review.comment}</p>}
              </div>
            ))
          )}
        </div>
      )}

      {view === 'favorites' && (
        <div className="products-grid" style={{ paddingTop: '30px' }}>
          {favoriteProducts.length === 0 ? (
            <p className="empty-cart" style={{ gridColumn: '1/-1' }}>No favorites yet — tap the heart on any item!</p>
          ) : (
            favoriteProducts.map((product) => (
              <div className="product-card" key={product._id}>
                <button className="fav-btn" onClick={() => toggleFavorite(product._id)}>❤️</button>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p className="price">₹{product.price}</p>
                <button className="add-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {view === 'reservation' && (
        <div className="auth-page">
          {reservationDone ? (
            <div className="order-success">
              <h2>🎉 Table Reserved!</h2>
              <p>We look forward to seeing you at BrewHub!</p>
              <button className="auth-btn" onClick={() => setView('menu')}>Back to Menu</button>
            </div>
          ) : (
            <>
              <h2>Reserve a Table</h2>
              <form onSubmit={handleReservation}>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={reservationForm.name}
                  onChange={(e) => setReservationForm({ ...reservationForm, name: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={reservationForm.phone}
                  onChange={(e) => setReservationForm({ ...reservationForm, phone: e.target.value })}
                  required
                />
                <input
                  type="date"
                  value={reservationForm.date}
                  onChange={(e) => setReservationForm({ ...reservationForm, date: e.target.value })}
                  required
                />
                <input
                  type="time"
                  value={reservationForm.time}
                  onChange={(e) => setReservationForm({ ...reservationForm, time: e.target.value })}
                  required
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Number of Guests"
                  value={reservationForm.guests}
                  onChange={(e) => setReservationForm({ ...reservationForm, guests: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Any special requests? (optional)"
                  value={reservationForm.notes}
                  onChange={(e) => setReservationForm({ ...reservationForm, notes: e.target.value })}
                ></textarea>
                <button type="submit" className="auth-btn">Reserve Table</button>
              </form>
            </>
          )}
        </div>
      )}

      {view === 'story' && (
        <div className="story-page">
          <div className="story-hero">
            <img src="/logo.jpeg" alt="BrewHub" className="story-logo" />
            <h2>Our Story</h2>
          </div>
          <div className="story-content">
            <p>
              BrewHub started with a simple idea — great coffee shouldn't be complicated.
              What began as a small neighborhood coffee cart has grown into a place where
              people come to slow down, connect, and enjoy handcrafted drinks made with care.
            </p>
            <p>
              Every cup we serve is brewed fresh, every pastry baked daily, and every recipe
              perfected through years of passion for good coffee and good company.
            </p>
            <p>
              Our mission is simple: bring warmth, quality, and community together — one cup
              at a time. Whether you're grabbing a quick espresso or settling in with friends,
              BrewHub is your home away from home.
            </p>
          </div>
          <button className="back-btn" onClick={() => setView('menu')} style={{ display: 'block', margin: '20px auto' }}>
            ← Back to Menu
          </button>
        </div>
      )}

      {view === 'contact' && (
        <div className="auth-page">
          {contactSent ? (
            <div className="order-success">
              <h2>✅ Message Sent!</h2>
              <p>Thanks for reaching out. We'll get back to you soon!</p>
              <button className="auth-btn" onClick={() => { setContactSent(false); setView('menu'); }}>
                Back to Menu
              </button>
            </div>
          ) : (
            <>
              <h2>Contact Us</h2>
              <form onSubmit={handleContactSubmit}>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Your Message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  required
                ></textarea>
                <button type="submit" className="auth-btn">Send Message</button>
              </form>
            </>
          )}
        </div>
      )}

      {view === 'cart' && (
        <div className="cart-page">
          <h2>Your Cart</h2>
          <button className="back-btn" onClick={() => setView('menu')}>← Back to Menu</button>
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item._id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>₹{item.price} each</p>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => decreaseQty(item._id)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item._id)}>+</button>
                  </div>
                  <p className="item-subtotal">₹{item.price * item.quantity}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(item._id)}>Remove</button>
                </div>
              ))}
              <div className="cart-total">Total: ₹{totalPrice}</div>
              <button className="checkout-btn" onClick={() => setView('checkout')}>
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      )}

      {view === 'checkout' && (
        <div className="auth-page">
          {orderPlaced ? (
            <div className="order-success">
              <h2>🎉 Order Placed!</h2>
              <p>Thank you for your order. We'll get brewing right away!</p>
              <button className="auth-btn" onClick={() => { setOrderPlaced(false); setView('menu'); }}>
                Back to Menu
              </button>
            </div>
          ) : (
            <>
              <h2>Checkout</h2>
              <p className="checkout-summary">Total: ₹{totalPrice} ({totalItems} items)</p>
              <form onSubmit={goToPayment}>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={checkoutForm.customerName}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, customerName: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={checkoutForm.phone}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Delivery Address"
                  value={checkoutForm.address}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                  required
                ></textarea>
                <button type="submit" className="auth-btn">Continue to Payment</button>
              </form>
            </>
          )}
        </div>
      )}

      {view === 'payment' && (
        <div className="auth-page">
          <h2>Payment</h2>
          <p className="checkout-summary">Amount to Pay: ₹{totalPrice}</p>

          <div className="payment-tabs">
            <button
              className={`payment-tab ${paymentMethod === 'upi' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('upi')}
            >
              UPI
            </button>
            <button
              className={`payment-tab ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              Card
            </button>
          </div>

          {paymentError && <p className="auth-message">{paymentError}</p>}

          <form onSubmit={handlePayment}>
            {paymentMethod === 'upi' ? (
              <input
                type="text"
                placeholder="Enter UPI ID (e.g. name@bank)"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
              />
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Card Number"
                  maxLength="16"
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/\D/g, '') })}
                />
                <div className="card-row">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    maxLength="5"
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    maxLength="3"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })}
                  />
                </div>
              </>
            )}
            <button type="submit" className="auth-btn">Pay ₹{totalPrice}</button>
          </form>
          <button className="back-btn" onClick={() => setView('checkout')} style={{ marginTop: '15px' }}>← Back</button>
        </div>
      )}

      {view === 'orders' && (
        <div className="cart-page">
          <h2>My Orders</h2>
          <button className="back-btn" onClick={() => setView('menu')}>← Back to Menu</button>
          {myOrders.length === 0 ? (
            <p className="empty-cart">No orders yet</p>
          ) : (
            myOrders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-card-header">
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                  <span className="order-status">{order.status}</span>
                </div>
                {order.items.map((item, idx) => (
                  <p key={idx} className="order-item-line">
                    {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                  </p>
                ))}
                <div className="order-card-total">Total: ₹{order.totalAmount}</div>
              </div>
            ))
          )}
        </div>
      )}

      {view === 'admin' && (
        <div className="admin-page">
          <h2>Admin Panel</h2>
          <button className="back-btn" onClick={() => setView('menu')}>← Back to Menu</button>

          <div className="admin-form-section">
            <h3>Add New Item</h3>
            {adminMessage && <p className="auth-message">{adminMessage}</p>}
            <form onSubmit={handleAddProduct} className="admin-form">
              <input
                type="text"
                placeholder="Item Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                required
              />
              <button type="submit" className="auth-btn">Add Item</button>
            </form>
          </div>

          <div className="admin-list-section">
            <h3>Manage Items ({products.length})</h3>
            {products.map((product) => (
              <div className="admin-item-row" key={product._id}>
                <img src={product.image} alt={product.name} />
                <div className="admin-item-info">
                  <h4>{product.name}</h4>
                  <p>{product.category} — ₹{product.price}</p>
                </div>
                <button className="remove-btn" onClick={() => handleDeleteProduct(product._id)}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'login' && (
        <div className="auth-page">
          <h2>Login</h2>
          {authMessage && <p className="auth-message">{authMessage}</p>}
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              required
            />
            <button type="submit" className="auth-btn">Login</button>
          </form>
          <p className="auth-switch">
            Don't have an account? <span onClick={() => { setView('signup'); setAuthMessage(''); }}>Sign up</span>
          </p>
        </div>
      )}

      {view === 'signup' && (
        <div className="auth-page">
          <h2>Sign Up</h2>
          {authMessage && <p className="auth-message">{authMessage}</p>}
          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Name"
              value={signupForm.name}
              onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={signupForm.email}
              onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={signupForm.password}
              onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
              required
            />
            <button type="submit" className="auth-btn">Sign Up</button>
          </form>
          <p className="auth-switch">
            Already have an account? <span onClick={() => { setView('login'); setAuthMessage(''); }}>Login</span>
          </p>
        </div>
      )}

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>☕ BrewHub</h2>
            <p>Freshly brewed happiness, one cup at a time.</p>
          </div>

          <div className="footer-newsletter">
            <h4>Stay in the loop</h4>
            <p>Get updates on new drinks & offers</p>
            <div className="newsletter-input">
              <input type="email" placeholder="Your email" />
              <button>Join</button>
            </div>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Explore</h4>
            <p onClick={() => setView('menu')} style={{ cursor: 'pointer' }}>Menu</p>
            <p onClick={() => setView('story')} style={{ cursor: 'pointer' }}>Our Story</p>
            <p>Locations</p>
          </div>

          <div className="footer-col">
            <h4>Help</h4>
            <p onClick={() => setView('contact')} style={{ cursor: 'pointer' }}>Contact Us</p>
            <p>FAQs</p>
            <p>Track Order</p>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <p>Instagram</p>
            <p>Facebook</p>
            <p>Twitter</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 BrewHub. Made with ☕ and code.</p>
        </div>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;