// MongoDB initialization script
db = db.getSiblingDB('referral-system');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'password', 'name', 'referralCode'],
      properties: {
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        },
        password: {
          bsonType: 'string',
          minLength: 6
        },
        name: {
          bsonType: 'string',
          minLength: 2,
          maxLength: 50
        },
        referralCode: {
          bsonType: 'string',
          minLength: 4
        },
        credits: {
          bsonType: 'number',
          minimum: 0
        }
      }
    }
  }
});

db.createCollection('referrals');
db.createCollection('purchases');
db.createCollection('credittransactions');

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ referralCode: 1 }, { unique: true });
db.referrals.createIndex({ referred: 1 }, { unique: true });
db.referrals.createIndex({ referrer: 1 });
db.purchases.createIndex({ user: 1 });
db.purchases.createIndex({ createdAt: -1 });
db.credittransactions.createIndex({ user: 1 });
db.credittransactions.createIndex({ createdAt: -1 });

print('Database initialized successfully');
