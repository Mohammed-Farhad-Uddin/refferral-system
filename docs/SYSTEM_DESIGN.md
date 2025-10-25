# System Design Documentation

## Overview

The Referral & Credit System is a full-stack application that implements a referral program for digital product platforms. The system allows users to earn credits through referrals and purchases, with a focus on data integrity and user experience.

## Architecture Overview

The system follows a three-tier architecture:

1. **Presentation Layer**: Next.js frontend with React components
2. **Application Layer**: Node.js/Express API server
3. **Data Layer**: MongoDB database with Mongoose ODM

## Database Schema Design

### User Model
```typescript
interface IUser {
  email: string;           // Unique email address
  password: string;        // Hashed password
  name: string;           // User's full name
  referralCode: string;   // Unique referral code (auto-generated)
  credits: number;        // Current credit balance
  referredBy?: string;    // Reference to referrer's ID
  createdAt: Date;
  updatedAt: Date;
}
```

### Referral Model
```typescript
interface IReferral {
  referrer: ObjectId;     // Reference to User who made the referral
  referred: ObjectId;     // Reference to User who was referred
  status: 'pending' | 'converted' | 'expired';
  creditsAwarded: boolean; // Prevents double-crediting
  createdAt: Date;
  updatedAt: Date;
}
```

### Purchase Model
```typescript
interface IPurchase {
  user: ObjectId;         // Reference to User who made purchase
  productId: string;      // Product identifier
  productName: string;    // Product name
  amount: number;         // Purchase amount
  creditsEarned: number;  // Credits earned from this purchase
  isFirstPurchase: boolean;
  referralCreditsAwarded: boolean;
  createdAt: Date;
}
```

### CreditTransaction Model
```typescript
interface ICreditTransaction {
  user: ObjectId;         // Reference to User
  amount: number;         // Credit amount (positive/negative)
  type: 'earned' | 'spent' | 'bonus';
  source: 'referral' | 'purchase' | 'manual' | 'spending';
  description: string;    // Human-readable description
  relatedPurchase?: ObjectId;
  relatedReferral?: ObjectId;
  createdAt: Date;
}
```

## API Design

### Authentication Endpoints
- `POST /api/auth/register` - User registration with optional referral code
- `POST /api/auth/login` - User authentication

### User Management Endpoints
- `GET /api/user/profile` - Get authenticated user's profile
- `GET /api/user/dashboard` - Get dashboard statistics and recent activity
- `GET /api/user/referral-link` - Get user's referral link

### Purchase Endpoints
- `POST /api/purchase` - Process a purchase and award credits
- `GET /api/purchase/history` - Get user's purchase history

## Business Logic Flow

### User Registration Flow
1. User submits registration form with optional referral code
2. System validates input data
3. If referral code provided, verify it exists
4. Create new user with hashed password
5. Generate unique referral code
6. If referred, create referral relationship
7. Return JWT token and user data

### Purchase Flow
1. User initiates purchase
2. System checks if this is user's first purchase
3. Award first purchase bonus (2 credits) if applicable
4. Check for referral relationship
5. If referred and first purchase:
   - Award referral bonus to referrer (2 credits)
   - Award referred user bonus (2 credits)
   - Mark referral as converted
6. Create purchase and credit transaction records
7. Update user credit balance

### Credit System Rules
- **First Purchase Bonus**: 2 credits for any user's first purchase
- **Referral Bonus**: 2 credits for referrer when referred user makes first purchase
- **Referred User Bonus**: 2 credits for referred user on their first purchase
- **One-time Rewards**: Credits are only awarded once per user/relationship
- **Audit Trail**: All credit transactions are logged

## Security Considerations

### Authentication & Authorization
- JWT tokens with 7-day expiration
- Password hashing with bcrypt (12 salt rounds)
- Protected routes with middleware
- Token refresh mechanism

### Data Protection
- Input validation on both client and server
- SQL injection prevention (NoSQL)
- XSS protection with proper escaping
- CSRF protection with same-origin policy

### Rate Limiting
- 100 requests per 15 minutes per IP
- Separate limits for authentication endpoints
- Graceful degradation on rate limit exceeded

## Performance Optimizations

### Database
- Indexed fields for common queries
- Efficient aggregation pipelines
- Connection pooling
- Query optimization

### Frontend
- Code splitting with Next.js
- Image optimization
- Lazy loading of components
- Efficient state management with Zustand

### Caching
- Browser caching for static assets
- API response caching where appropriate
- Database query result caching

## Error Handling

### Client-Side
- Form validation with real-time feedback
- Network error handling with retry logic
- User-friendly error messages
- Loading states for better UX

### Server-Side
- Comprehensive error logging
- Graceful error responses
- Input validation with detailed messages
- Database transaction rollback on errors

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- Database sharding strategies
- Load balancer configuration
- Microservices architecture potential

### Vertical Scaling
- Efficient database queries
- Memory optimization
- CPU-intensive task optimization
- Resource monitoring

## Monitoring & Logging

### Application Monitoring
- Error tracking and alerting
- Performance metrics
- User activity analytics
- System health checks

### Security Monitoring
- Failed authentication attempts
- Suspicious activity detection
- Rate limit violations
- Data access auditing

## Deployment Architecture

### Development Environment
- Local MongoDB instance
- Hot reloading for both frontend and backend
- Environment variable management
- Development-specific configurations

### Production Environment
- MongoDB Atlas or managed database
- CDN for static assets
- SSL/TLS encryption
- Environment-specific configurations
- Automated deployment pipelines

## Data Flow Diagrams

### User Registration with Referral
```
User → Frontend → API → Database
  ↓
1. Submit registration form
2. Validate referral code
3. Create user record
4. Create referral relationship
5. Return success response
```

### Purchase Processing
```
User → Frontend → API → Database
  ↓
1. Submit purchase request
2. Check first purchase status
3. Award first purchase credits
4. Check referral relationship
5. Award referral credits
6. Update user balances
7. Create transaction records
8. Return success response
```

## Future Enhancements

### Feature Additions
- Email notifications for referrals
- Social media sharing integration
- Advanced analytics dashboard
- Credit expiration system
- Multi-tier referral programs

### Technical Improvements
- Real-time updates with WebSockets
- Advanced caching strategies
- Machine learning for fraud detection
- Mobile app development
- API versioning

### Business Logic Extensions
- Different credit amounts for different products
- Time-limited referral bonuses
- Referral program tiers
- Credit redemption system
- Partner integration APIs

## Conclusion

The Referral & Credit System is designed with scalability, security, and maintainability in mind. The clean architecture allows for easy extension and modification while ensuring data integrity and user experience remain top priorities.

The system successfully implements all required features while providing a solid foundation for future enhancements and scaling requirements.
