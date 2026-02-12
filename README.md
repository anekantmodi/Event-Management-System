# Technical Event Management System

A production-ready full-stack application for managing technical events, products, and memberships. Built with the MERN stack (MongoDB, Express, React, Node.js) with modern UI animations and image upload capabilities.

## 🚀 Technologies

- **Frontend**: React (Vite), Tailwind CSS, Context API, Axios, Lucide Icons
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), Multer (file uploads)
- **Authentication**: Session-based (express-session, connect-mongo)
- **Security**: Role-Based Access Control (RBAC), HttpOnly Cookies, Input Validation

## 📂 Structure

- `client/`: React Frontend with modern UI animations
- `server/`: Node.js Backend with file upload support
- `uploads/`: Product images (auto-created, git-ignored)

## 🛠 Setup Instructions

### 1. Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

### 2. Backend Setup
1. Navigate to `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file (see `.env` template below).
4. Seed the Admin user:
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   (Runs on port 5000 by default)

### 3. Frontend Setup
1. Navigate to `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   (Runs on port 5173 by default)

## 🔐 Environment Variables (.env)

**server/.env**
```env
MONGODB_URI=mongodb://localhost:27017/event_management
SESSION_SECRET=your_super_secret_key_change_this
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Important:** Change `SESSION_SECRET` to a strong random string in production!

## 👤 Default Roles

- **Admin**: Created via `npm run seed`
  - Email: `admin@example.com`
  - Password: `adminpassword`
- **User**: Register via the /register page
- **Vendor**: Register via /register (select "Vendor"). Requires Admin approval

## 📦 Features

### Public
- Browse products with beautiful card animations
- View product details with image zoom
- Modern, responsive UI with smooth transitions

### User
- Manage membership (Purchase, Extend, Cancel)
- Add products to cart with animated feedback
- Checkout and place orders
- View transaction history
- Request items

### Vendor
- **Add Products with Image Upload**
  - Drag-and-drop image upload
  - Real-time image preview
  - File validation (type, size)
  - Supported formats: JPEG, PNG, GIF, WebP (max 5MB)
- Manage product stock
- View sales and product status
- Enhanced dashboard with image thumbnails

### Admin
- Approve/reject vendor registrations
- Approve/reject products
- Manage all users and vendors
- View platform reports and transactions
- Complete system oversight

## ✨ UI Features

- **Animations**: Smooth fade-in, slide, scale, and pulse effects
- **Interactive Elements**: Hover lifts, button presses, animated underlines
- **Loading States**: Skeleton loaders with shimmer effects
- **Drag-and-Drop**: Modern image upload interface
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Reduced motion support for users with preferences

## 📸 Image Upload System

Vendors can upload product images with:
- **Drag-and-drop** support with visual feedback
- **File validation**: Type (images only) and size (max 5MB)
- **Real-time preview** before upload
- **Secure storage** in `uploads/products/` directory
- **Automatic fallback** icons for products without images
- **Display optimization**: Hover zoom effects and proper scaling

## 🧪 Verification

1. **Login as Admin**: Use credentials above. Go to Admin Dashboard (Maintenance & Reports)
2. **Register as User**: Create account → Purchase Membership → Add items to Cart → Checkout
3. **Register as Vendor**: Create account → Wait for Admin approval → Add Products with images

## 🎨 Design Highlights

- Custom CSS animation system (390+ lines)
- GPU-accelerated transitions for 60fps performance
- Staggered entrance animations for lists
- Interactive form elements with focus effects
- Premium gradient backgrounds and buttons
- Modern iconography with Lucide React

## 🔒 Security Features

- Password hashing with bcrypt
- Session-based authentication with MongoDB store
- HTTP-only cookies
- CORS configuration
- Input validation with express-validator
- File upload restrictions (type, size)
- Role-based access control

## 📁 Important Files

- `.gitignore`: Excludes node_modules, .env, uploads, etc.
- `server/src/middleware/upload.middleware.js`: Multer configuration
- `client/src/index.css`: Custom animations and utilities
- `server/seed.js`: Admin account creation script

## 🚀 Deployment Notes

1. Set `NODE_ENV=production` in your production environment
2. Use a strong `SESSION_SECRET`
3. Configure MongoDB Atlas for production database
4. Set up proper CORS origins
5. Consider using cloud storage (AWS S3, Cloudinary) for images in production
6. Enable HTTPS for secure cookies

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.


