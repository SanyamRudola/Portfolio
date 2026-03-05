# Portfolio - Full-Stack MERN Website

A premium, production-ready personal portfolio website built with the MERN stack.

## 🚀 Tech Stack

### Frontend
- **Framework:** React 19 (Vite)
- **Language:** JavaScript
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **HTTP Client:** Axios

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (admin-only)
- **Security:** Helmet, Rate Limiting, Spam Protection

## 📁 Project Structure

```
/portfolio
 ├── client/                  # React frontend
 │   ├── src/
 │   │   ├── pages/          # Page components
 │   │   ├── components/     # Reusable components
 │   │   └── services/       # API service layer
 │   └── package.json
 │
 ├── server/                  # Express backend
 │   ├── src/
 │   │   ├── routes/         # API routes
 │   │   ├── controllers/    # Request handlers
 │   │   ├── models/         # MongoDB models
 │   │   ├── middleware/     # Custom middleware
 │   │   └── config/         # Configuration
 │   └── package.json
 │
 ├── README.md
 └── .env.example
```

## 🎯 Features

### Public Features
- **Smooth Page Transitions:** Framer Motion animations between pages
- **Section Scrolling:** Smooth scroll navigation within About page
- **Responsive Design:** Mobile-first approach
- **My Writings:** Dynamic blog posts from MongoDB
- **Contact Form:** Rate-limited with spam protection

### Admin Features
- **Protected Admin Panel:** JWT authentication
- **Writing Management:** Create, edit, delete blog posts
- **Message Management:** View and manage contact form submissions
- **Spam Control:** Block emails and IPs

## 🛠️ Development

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../server
   npm install
   ```

### Environment Setup

1. **Client** - Create `client/.env.local`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

2. **Server** - Create `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:3000
   ```

### Running the Application

**Frontend (Port 3000):**
```bash
cd client
npm run dev
```

**Backend (Port 5000):**
```bash
cd server
npm run dev
```

### First Time Setup

1. Start both frontend and backend
2. Register the first admin at `POST /api/auth/register`
3. After first admin is created, registration endpoint is automatically disabled
4. Login at `/admin` with your credentials

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register first admin (auto-disabled after)
- `POST /api/auth/login` - Admin login

### Writings (Public)
- `GET /api/writings` - Get all published writings
- `GET /api/writings/:slug` - Get single writing by slug

### Writings (Admin)
- `POST /api/writings` - Create new writing
- `PUT /api/writings/:id` - Update writing
- `DELETE /api/writings/:id` - Delete writing

### Messages
- `POST /api/messages` - Submit contact form
- `GET /api/messages` - Get all messages (admin)
- `DELETE /api/messages/:id` - Delete message (admin)

## 🚀 Deployment

### Frontend (Render)
1. Connect GitHub repository
2. Build command: `cd client && npm install && npm run build`
3. Publish directory: `client/dist`
4. Add environment variable: `VITE_API_URL`

### Backend (Render)
1. Connect GitHub repository
2. Build command: `cd server && npm install`
3. Start command: `cd server && npm start`
4. Add all environment variables from `.env.example`

### Database
- MongoDB Atlas (free tier available)
- Whitelist Render's IP addresses

### Custom Domain
- Configure via Namecheap DNS
- Point to Render deployment URLs
- Enable HTTPS (automatic with Render)

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 👤 Author

Sanyam Rudola
- Website: sanyamrudola.com
- GitHub: [@sanyamrudola](https://github.com/sanyamrudola)
- Email: sanyam.rudola@example.com

---

**Status:** ✅ Complete MERN Stack Application
# Portfolio
