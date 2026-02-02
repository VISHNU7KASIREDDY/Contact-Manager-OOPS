# Contact Manager - OOP Backend

A Contact Manager backend built with **Object-Oriented MVC Architecture** using **TypeScript**, **Express.js**, and **MongoDB**.

## 🏗️ Architecture

This project follows the **Object-Oriented MVC pattern** inspired by the [SESD Workshop](https://github.com/onlyaditya/sesd_workshop) with CRUD operations from the [original Contact Manager](https://github.com/VISHNU7KASIREDDY/Contact-Manager).

### Project Structure

```
contact-manager-oops/
├── src/
│   ├── controllers/          # Business logic
│   │   └── contact.controller.ts
│   ├── models/              # Mongoose schemas
│   │   └── contact.model.ts
│   ├── routes/              # Route definitions
│   │   └── contact.routes.ts
│   ├── utils/               # Interfaces and utilities
│   │   └── route.interface.ts
│   ├── app.ts              # Express app configuration
│   └── server.ts           # Application entry point
├── .env                    # Environment variables
├── .env.example           # Environment template
├── .gitignore
├── package.json
└── tsconfig.json
```

## 🚀 Technology Stack

- **Language**: TypeScript
- **Framework**: Express.js (v5.2.1)
- **Database**: MongoDB
- **ODM**: Mongoose (v9.1.5)
- **Architecture**: Object-Oriented MVC
- **Pattern**: Dependency Injection

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or remote instance)
- npm or yarn

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/VISHNU7KASIREDDY/Contact-Manager-OOPS.git
   cd Contact-Manager-OOPS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your MongoDB connection string:
   ```env
   DATABASE_URL=mongodb://localhost:27017/contact-manager
   PORT=3000
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## 📡 API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/contacts` | Get all contacts | - |
| `GET` | `/contacts/:name` | Search contacts by name | - |
| `POST` | `/contacts` | Create a new contact | `{ name, email, phone }` |
| `PUT` | `/contacts/:id` | Update a contact | `{ name, email, phone }` |
| `DELETE` | `/contacts/:id` | Delete a contact | - |

### Example Requests

#### Create a Contact
```bash
curl -X POST http://localhost:3000/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890"
  }'
```

#### Get All Contacts
```bash
curl http://localhost:3000/contacts
```

#### Search by Name
```bash
curl http://localhost:3000/contacts/John
```

#### Update a Contact
```bash
curl -X PUT http://localhost:3000/contacts/<contact-id> \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "johnsmith@example.com",
    "phone": "0987654321"
  }'
```

#### Delete a Contact
```bash
curl -X DELETE http://localhost:3000/contacts/<contact-id>
```

## 🎯 Key Features

### Object-Oriented Design
- **Class-based Controllers**: Encapsulated business logic
- **Interface-driven Routes**: Consistent route structure
- **Dependency Injection**: Scalable and testable architecture

### CRUD Operations
- ✅ Create contacts with validation
- ✅ Read all contacts or search by name
- ✅ Update existing contacts
- ✅ Delete contacts
- ✅ Duplicate email/phone prevention
- ✅ Error handling and validation

### Database
- MongoDB with Mongoose ODM
- Schema validation
- Unique constraints on email and phone
- Timestamps (createdAt, updatedAt)

## 🏛️ Architecture Highlights

### Routes Interface
All route classes implement a common `Routes` interface:
```typescript
interface Routes {
  path: string;
  router: Router;
}
```

### Dependency Injection
Routes are injected into the App class:
```typescript
const app = new App([new ContactRoutes()]);
```

### Separation of Concerns
- **Models**: Data structure and validation
- **Controllers**: Business logic
- **Routes**: Endpoint mapping
- **App**: Application configuration

## 📝 Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production build

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

ISC

## 👤 Author

**VISHNU7KASIREDDY**

## 🙏 Acknowledgments

- Architecture inspired by [SESD Workshop](https://github.com/onlyaditya/sesd_workshop)
- CRUD operations from [Contact Manager](https://github.com/VISHNU7KASIREDDY/Contact-Manager)
