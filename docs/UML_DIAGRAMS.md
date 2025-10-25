# UML Diagrams - Referral & Credit System

## System Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[Next.js App] --> B[React Components]
        B --> C[Zustand Store]
        C --> D[API Services]
    end
    
    subgraph "Backend Layer"
        E[Express Server] --> F[Auth Middleware]
        E --> G[Validation Middleware]
        E --> H[Rate Limiting]
        F --> I[API Routes]
        G --> I
        H --> I
    end
    
    subgraph "Database Layer"
        J[MongoDB] --> K[User Collection]
        J --> L[Referral Collection]
        J --> M[Purchase Collection]
        J --> N[CreditTransaction Collection]
    end
    
    D --> E
    I --> J
    
    style A fill:#e1f5fe
    style E fill:#f3e5f5
    style J fill:#e8f5e8
```

## Database Schema Diagram

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string email UK
        string password
        string name
        string referralCode UK
        number credits
        ObjectId referredBy FK
        Date createdAt
        Date updatedAt
    }
    
    REFERRAL {
        ObjectId _id PK
        ObjectId referrer FK
        ObjectId referred FK
        string status
        boolean creditsAwarded
        Date createdAt
        Date updatedAt
    }
    
    PURCHASE {
        ObjectId _id PK
        ObjectId user FK
        string productId
        string productName
        number amount
        number creditsEarned
        boolean isFirstPurchase
        boolean referralCreditsAwarded
        Date createdAt
    }
    
    CREDITTRANSACTION {
        ObjectId _id PK
        ObjectId user FK
        number amount
        string type
        string source
        string description
        ObjectId relatedPurchase FK
        ObjectId relatedReferral FK
        Date createdAt
    }
    
    USER ||--o{ REFERRAL : "referrer"
    USER ||--o{ REFERRAL : "referred"
    USER ||--o{ PURCHASE : "makes"
    USER ||--o{ CREDITTRANSACTION : "has"
    PURCHASE ||--o{ CREDITTRANSACTION : "generates"
    REFERRAL ||--o{ CREDITTRANSACTION : "generates"
```

## User Registration Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as API
    participant D as Database
    
    U->>F: Submit registration form
    F->>A: POST /api/auth/register
    A->>A: Validate input data
    A->>D: Check if email exists
    D-->>A: Email check result
    
    alt Referral code provided
        A->>D: Validate referral code
        D-->>A: Referral validation result
    end
    
    A->>D: Create user record
    A->>D: Generate referral code
    A->>D: Hash password
    
    alt Referral code valid
        A->>D: Create referral relationship
    end
    
    A->>A: Generate JWT token
    A-->>F: Return user data + token
    F-->>U: Registration success
```

## Purchase Processing Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as API
    participant D as Database
    
    U->>F: Initiate purchase
    F->>A: POST /api/purchase
    A->>A: Validate purchase data
    A->>D: Check existing purchases
    
    alt First purchase
        A->>D: Award first purchase credits (2)
        A->>D: Create credit transaction
    end
    
    A->>D: Check referral relationship
    
    alt User was referred
        A->>D: Award referrer credits (2)
        A->>D: Award referred user credits (2)
        A->>D: Update referral status
        A->>D: Create referral credit transactions
    end
    
    A->>D: Create purchase record
    A->>D: Update user credit balance
    A-->>F: Return purchase result
    F-->>U: Purchase success + credits earned
```

## Credit System State Machine

```mermaid
stateDiagram-v2
    [*] --> NewUser
    NewUser --> FirstPurchase : User makes purchase
    FirstPurchase --> RegularUser : Purchase completed
    
    NewUser --> ReferredUser : User registers with referral
    ReferredUser --> FirstPurchaseReferred : User makes first purchase
    FirstPurchaseReferred --> RegularUser : Purchase completed
    
    FirstPurchase --> AwardFirstPurchaseCredits
    AwardFirstPurchaseCredits --> CheckReferral
    CheckReferral --> AwardReferralCredits : If referred
    CheckReferral --> [*] : If not referred
    AwardReferralCredits --> [*]
    
    FirstPurchaseReferred --> AwardFirstPurchaseCredits
    AwardFirstPurchaseCredits --> AwardReferralCredits
    AwardReferralCredits --> [*]
    
    RegularUser --> RegularPurchase : User makes purchase
    RegularPurchase --> [*] : No credits awarded
```

## API Request/Response Flow

```mermaid
graph LR
    subgraph "Client Side"
        A[User Action] --> B[Form Validation]
        B --> C[API Call]
        C --> D[Response Handling]
        D --> E[State Update]
        E --> F[UI Update]
    end
    
    subgraph "Server Side"
        G[Request Received] --> H[Rate Limiting]
        H --> I[Authentication]
        I --> J[Input Validation]
        J --> K[Business Logic]
        K --> L[Database Operation]
        L --> M[Response Generation]
    end
    
    C --> G
    M --> D
    
    style A fill:#e3f2fd
    style G fill:#f1f8e9
```

## Component Architecture

```mermaid
graph TD
    subgraph "Pages"
        A[Home Page] --> B[Landing Components]
        C[Register Page] --> D[Registration Form]
        E[Login Page] --> F[Login Form]
        G[Dashboard Page] --> H[Dashboard Components]
    end
    
    subgraph "Components"
        I[AuthForm] --> J[Input Fields]
        I --> K[Submit Button]
        L[StatsCard] --> M[Icon]
        L --> N[Metric Display]
        O[ReferralLink] --> P[Copy Button]
        O --> Q[Share Button]
    end
    
    subgraph "Services"
        R[AuthService] --> S[API Client]
        T[DashboardService] --> S
        U[PurchaseService] --> S
    end
    
    subgraph "Store"
        V[AuthStore] --> W[User State]
        V --> X[Token State]
        Y[DashboardStore] --> Z[Stats State]
        Y --> AA[Activity State]
    end
    
    D --> I
    F --> I
    H --> L
    H --> O
    I --> R
    L --> T
    O --> T
    R --> V
    T --> Y
```

## Security Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant D as Database
    participant A as Auth Service
    
    C->>S: Login Request
    S->>D: Find User by Email
    D-->>S: User Data
    S->>A: Verify Password
    A-->>S: Password Valid
    S->>A: Generate JWT Token
    A-->>S: Token
    S-->>C: Login Success + Token
    
    Note over C: Store Token in Local Storage
    
    C->>S: Protected API Request
    S->>A: Verify JWT Token
    A-->>S: Token Valid
    S->>D: Process Request
    D-->>S: Data
    S-->>C: Response
    
    Note over C: Token Expired
    C->>S: API Request with Expired Token
    S->>A: Verify JWT Token
    A-->>S: Token Invalid
    S-->>C: 401 Unauthorized
    C->>C: Redirect to Login
```

## Error Handling Flow

```mermaid
graph TD
    A[Error Occurs] --> B{Error Type}
    
    B -->|Validation Error| C[Return 400 Bad Request]
    B -->|Authentication Error| D[Return 401 Unauthorized]
    B -->|Authorization Error| E[Return 403 Forbidden]
    B -->|Not Found Error| F[Return 404 Not Found]
    B -->|Server Error| G[Return 500 Internal Server Error]
    
    C --> H[Log Error Details]
    D --> H
    E --> H
    F --> H
    G --> H
    
    H --> I[Send Error Response]
    I --> J[Client Handles Error]
    J --> K[Display User-Friendly Message]
    
    style A fill:#ffebee
    style H fill:#fff3e0
    style K fill:#e8f5e8
```

## Deployment Architecture

```mermaid
graph TB
    subgraph "Production Environment"
        A[Load Balancer] --> B[Frontend Server 1]
        A --> C[Frontend Server 2]
        A --> D[Backend Server 1]
        A --> E[Backend Server 2]
        
        B --> F[CDN]
        C --> F
        
        D --> G[MongoDB Cluster]
        E --> G
        
        H[Redis Cache] --> D
        H --> E
        
        I[Monitoring] --> D
        I --> E
        I --> G
    end
    
    subgraph "Development Environment"
        J[Local Frontend] --> K[Local Backend]
        K --> L[Local MongoDB]
    end
    
    style A fill:#e3f2fd
    style G fill:#e8f5e8
    style I fill:#fff3e0
```

These UML diagrams provide a comprehensive visual representation of the Referral & Credit System architecture, data flow, and component relationships. They help understand the system design and can be used for documentation, onboarding new developers, and system maintenance.
