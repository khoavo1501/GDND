# K-Shop E-Commerce Frontend

Modern, responsive e-commerce website built with React and Tailwind CSS.

## 🚀 Features

### Customer Features
- **Homepage**: Hero slider, product categories, featured products, flash sales
- **Product Catalog**: Advanced filtering (brand, price), sorting, grid/list view
- **Product Details**: Image gallery, color/storage selection, quantity selector, reviews
- **Shopping Cart**: Add/remove items, quantity management, coupon codes
- **Checkout**: Multi-step process (shipping info, payment, confirmation)
- **Authentication**: Login, register, forgot password, social login (mock)
- **Responsive Design**: Mobile-first approach, works on all devices
- **Dark Mode**: Toggle between light and dark themes

### Admin Features
- **Dashboard**: Revenue charts, order statistics, KPI cards
- **Order Management**: Search, filter, status tracking, order details
- **Product Management**: (Placeholder for future development)
- **Customer Management**: (Placeholder for future development)
- **Analytics**: Top products, revenue trends, order breakdown

### Technical Features
- **State Management**: Context API for cart, auth, and theme
- **Local Storage**: Persistent cart and user preferences
- **Mock Data**: Pre-populated products, orders, and statistics
- **Animations**: Smooth transitions and micro-interactions
- **Form Validation**: Real-time validation on forms
- **Toast Notifications**: User feedback for actions

## 📦 Tech Stack

- **React 18.2.0**: UI library
- **React Router 6.20.0**: Routing
- **Tailwind CSS 3.3.6**: Styling
- **Lucide React**: Icons
- **Recharts 2.10.3**: Charts for admin dashboard
- **Vite 5.0.8**: Build tool

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Layout.jsx
│   ├── ProductCard.jsx
│   ├── Modal.jsx
│   └── Loading.jsx
├── contexts/           # React contexts
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   └── ThemeContext.jsx
├── data/              # Mock data
│   ├── products.js
│   └── orders.js
├── pages/             # Page components
│   ├── HomePage.jsx
│   ├── CategoryPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── OrderSuccessPage.jsx
│   └── AdminDashboard.jsx
├── utils/             # Utility functions
│   └── helpers.js
├── App.jsx            # Main app with routing
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## 👤 Demo Credentials

### Customer Account
- Email: `user@kshop.vn`
- Password: Any password

### Admin Account
- Email: `admin@kshop.vn`
- Password: Any password

## 🎯 Key Features by Page

### Homepage
- Auto-playing hero banner with promotional content
- Category grid with product counts
- Flash sale section with countdown timer
- Featured products grid
- Promotional banners
- Why choose us section

### Category Page
- Breadcrumb navigation
- Promotional banner
- Advanced sidebar filters (brand, price range)
- Sort options (featured, price, name, newest)
- Grid/list view toggle
- Pagination
- Empty state handling

### Product Detail
- Image gallery with thumbnails
- Product information (rating, stock, price)
- Color and storage selection
- Quantity selector
- Add to cart / Buy now buttons
- Tabs (description, specifications, reviews)
- Related products
- Trust badges

### Cart
- Product list with images and details
- Quantity controls
- Remove items
- Coupon code input
- Order summary
- Empty cart state

### Checkout
- 3-step process with progress indicator
- Step 1: Shipping information
- Step 2: Payment method selection
- Step 3: Order confirmation
- Form validation
- Order summary sidebar

### Admin Dashboard
- KPI cards (revenue, orders, customers)
- Revenue line chart
- Order status pie chart
- Top products table
- Recent orders table
- Order management with search/filter
- Responsive sidebar navigation

## 🎨 Design System

### Colors
- Primary: Blue (#3B82F6)
- Secondary: Orange (#F97316)
- Success: Green (#10B981)
- Warning: Yellow (#F59E0B)
- Danger: Red (#EF4444)

### Typography
- Font Family: Inter
- Headings: Bold, various sizes
- Body: Regular, 16px base

### Components
- Cards with hover effects
- Glassmorphism effects
- Gradient backgrounds
- Smooth animations
- Custom scrollbar

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔐 Authentication Flow

1. User visits login/register page
2. Form validation on submit
3. Mock API call (1 second delay)
4. Store user in context and localStorage
5. Redirect to homepage or intended route
6. Protected routes check authentication

## 🛒 Shopping Flow

1. Browse products on homepage or category pages
2. View product details
3. Select options (color, storage)
4. Add to cart
5. View cart
6. Proceed to checkout (requires login)
7. Fill shipping information
8. Select payment method
9. Review and confirm order
10. Order success page with order ID

## 🚀 Deployment

The app can be deployed to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

Build command: `npm run build`
Output directory: `dist`

## 📝 Future Enhancements

- Real backend API integration
- User profile and order history
- Product search functionality
- Wishlist feature
- Product reviews and ratings
- Real-time notifications
- Payment gateway integration
- Email notifications
- Product comparison
- Advanced analytics

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

This is a demo project. For production use, implement:
- Real authentication
- Backend API
- Database integration
- Payment processing
- Email services
- Image optimization
- SEO optimization

---

Made with ❤️ using React + Tailwind CSS
