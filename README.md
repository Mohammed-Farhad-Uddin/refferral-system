# Referral & Credit System

A full-stack referral and credit system for digital product platforms built with Next.js, Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Referral System**: Unique referral links with automatic tracking
- **Credit Rewards**: Earn credits for first purchases and referrals
- **Dashboard**: Real-time analytics and referral management
- **Modern UI**: Responsive design with Framer Motion animations
- **Data Integrity**: Prevents double-crediting and handles concurrent users

## 🏗️ Architecture

### Frontend (Next.js + TypeScript)
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand for global state
- **Animations**: Framer Motion for smooth transitions
- **HTTP Client**: Axios with interceptors
- **Notifications**: React Hot Toast

### Backend (Node.js + Express)
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js with middleware
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcrypt password hashing
- **Validation**: Joi for request validation
- **Security**: Helmet, CORS, rate limiting

### Database Schema
- **Users**: Authentication and profile data
- **Referrals**: Referrer-referred relationships
- **Purchases**: Transaction history and credit tracking
- **CreditTransactions**: Detailed credit audit trail

## 📋 Business Logic

### Credit System
1. **First Purchase Bonus**: Users earn 2 credits on their first purchase
2. **Referral Bonus**: Both referrer and referred user earn 2 credits when referred user makes first purchase
3. **One-time Rewards**: Credits are only awarded once per user for referrals and first purchases
4. **Audit Trail**: All credit transactions are logged for transparency

### Referral Flow
1. User A shares referral link: `https://app.com/register?r=USER123`
2. User B registers using the link
3. System creates referral relationship
4. When User B makes first purchase:
   - User B earns 2 credits (first purchase bonus)
   - User A earns 2 credits (referral bonus)
   - User B earns additional 2 credits (referred user bonus)
   - Total: User B gets 4 credits, User A gets 2 credits

## 🛠️ Installation & Setup

### Prerequisites
- Docker and Docker Compose (recommended)
- OR Node.js 18+ and MongoDB 6+ for local development

### Quick Setup with Docker (Recommended)

#### Windows
```bash
# Run the setup script
setup.bat
```

#### Linux/macOS
```bash
# Make script executable and run
chmod +x setup.sh
./setup.sh
```

#### Manual Docker Setup
```bash
# Clone the repository
git clone <repository-url>
cd referral-credit-system

# Start all services
docker-compose up --build -d

# Check service status
docker-compose ps
```

### Local Development Setup

#### Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your configuration
npm run dev
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

#### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/referral-system
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Docker (Recommended)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Development Mode (Local)
```bash
# Install all dependencies
npm run install:all

# Start both frontend and backend
npm run dev
```

### Production Build (Local)
```bash
npm run build
npm start
```

### Docker Production
```bash
# Build and start in production mode
docker-compose -f docker-compose.yml up --build -d
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Management
- `GET /api/user/profile` - Get user profile
- `GET /api/user/dashboard` - Get dashboard data
- `GET /api/user/referral-link` - Get referral link

### Purchases
- `POST /api/purchase` - Make a purchase
- `GET /api/purchase/history` - Get purchase history

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: Prevents abuse
- **Input Validation**: Server-side validation with Joi
- **CORS Protection**: Configured for frontend domain
- **Helmet**: Security headers
- **Environment Variables**: Sensitive data protection

## 🎨 UI/UX Features

- **Responsive Design**: Works on all device sizes
- **Modern Interface**: Clean, professional design
- **Smooth Animations**: Framer Motion transitions
- **Loading States**: User feedback during operations
- **Error Handling**: Graceful error messages
- **Accessibility**: Semantic HTML and ARIA labels

## 📈 Dashboard Features

- **Real-time Stats**: Total referrals, conversions, credits
- **Referral Link**: Easy copy/share functionality
- **Recent Activity**: Latest referrals and purchases
- **Credit Tracking**: Detailed transaction history
- **Purchase Simulation**: Test the credit system

## 🧪 Testing the System

1. **Register a new user** - No referral code
2. **Make first purchase** - Should earn 2 credits
3. **Copy referral link** - Share with another user
4. **Register with referral** - Should create referral relationship
5. **Make purchase as referred user** - Both users should earn credits

## 🔧 Development

### Project Structure
```
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth, validation
│   │   └── index.ts         # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/             # Next.js app router
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   └── store/           # Zustand stores
│   └── package.json
└── README.md
```

### Key Technologies
- **Frontend**: Next.js, TypeScript, Tailwind CSS, Framer Motion, Zustand
- **Backend**: Node.js, Express, TypeScript, MongoDB, Mongoose
- **Security**: JWT, bcrypt, Helmet, CORS
- **Validation**: Joi, React Hook Form
- **Notifications**: React Hot Toast

## 📝 System Design

The system follows a clean architecture pattern with clear separation of concerns:

1. **Presentation Layer**: Next.js frontend with React components
2. **Business Logic Layer**: Express.js API with route handlers
3. **Data Access Layer**: Mongoose ODM with MongoDB
4. **Security Layer**: JWT authentication and input validation

## 🐳 Docker Commands

### Basic Operations
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# Restart services
docker-compose restart

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### Development
```bash
# Rebuild and start
docker-compose up --build

# Run in development mode with volume mounts
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up
```

### Database Operations
```bash
# Access MongoDB shell
docker-compose exec mongodb mongosh -u admin -p password123

# Backup database
docker-compose exec mongodb mongodump --uri="mongodb://admin:password123@localhost:27017/referral-system?authSource=admin"

# Restore database
docker-compose exec mongodb mongorestore --uri="mongodb://admin:password123@localhost:27017/referral-system?authSource=admin"
```

### Troubleshooting
```bash
# Check service status
docker-compose ps

# Check resource usage
docker stats

# Remove all containers and volumes
docker-compose down -v

# Clean up unused images
docker system prune -a
```

## 🚀 Deployment

### Docker Deployment
1. Set up a server with Docker and Docker Compose
2. Clone the repository
3. Configure environment variables in `.env` files
4. Run `docker-compose up -d`
5. Set up reverse proxy (nginx) for SSL

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to platforms like Heroku, Railway, or DigitalOcean
4. Set up SSL certificates

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or similar platforms
3. Configure environment variables for API URL

## 📄 License

This project is created for the FileSure Full Stack Developer assignment.

## 🤝 Contributing

This is an assignment project, but feel free to suggest improvements or report issues.

---

**Note**: This system is designed for demonstration purposes. For production use, consider additional security measures, monitoring, and scalability improvements.
