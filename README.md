
# 📚 Library Management System

A Library Management System backend built using **Node.js, Express.js, and MongoDB**. It provides REST APIs for managing books, users, borrowing records, returns, fines, and admin dashboard statistics.

## 🚀 Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization (Student and Admin)
- Add, view, update, and delete books
- Search books by title, author, and category
- Borrow and return books
- Automatic overdue fine calculation
- Fine payment status management
- View borrowing history
- View unpaid fines
- Admin borrowing records
- Overdue books management
- Admin dashboard statistics

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Postman | API testing |
| dotenv | Environment variables |
| cors | Cross-origin resource sharing |

## 📂 Project Structure

```text
library-management-system/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── userController.js
│   ├── bookController.js
│   ├── borrowController.js
│   └── dashboardController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── adminMiddleware.js
│
├── models/
│   ├── Users.js
│   ├── Book.js
│   └── Borrow.js
│
├── routes/
│   ├── userRoutes.js
│   ├── bookRoutes.js
│   ├── borrowRoutes.js
│   └── dashboardRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/bharathsatya73-tech/library-management-system.git
```

### 2. Open the project folder

```bash
cd library-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own credentials.

### 5. Start the server

```bash
npm run dev
```

Server runs at:

```text
http://localhost:5000
```

## 🔗 API Endpoints

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users/profile` | Get user profile |
| GET | `/api/users/students` | Get all students (Admin) |

### Book APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add book (Admin) |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get book by ID |
| GET | `/api/books/search` | Search books |
| PUT | `/api/books/:id` | Update book (Admin) |
| DELETE | `/api/books/:id` | Delete book (Admin) |

### Borrow APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/borrows` | Borrow book |
| PUT | `/api/borrows/return/:borrowId` | Return book |
| GET | `/api/borrows/my-books` | Borrowing history |
| GET | `/api/borrows/my-fines` | View unpaid fines |
| PUT | `/api/borrows/pay/:borrowId` | Mark fine as paid |
| GET | `/api/borrows/all` | All borrowing records (Admin) |
| GET | `/api/borrows/overdue` | Overdue books (Admin) |

### Dashboard API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Admin dashboard statistics |

## 💰 Fine Calculation

- Borrowing period: 7 days
- Fine per overdue day: ₹5
- Fine is calculated when a book is returned.
- Fine payment status is maintained in MongoDB.

**Note:** Fine payment currently updates the payment status; it does not process real online payments.

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT tokens protect authenticated routes.
- Admin routes use role-based authorization.
- Environment variables are excluded from GitHub using `.gitignore`.

## 🧪 API Testing

All APIs were tested using Postman.

Tested features include:
- User registration and login
- Authentication and authorization
- Book management
- Borrowing and returning books
- Fine calculation
- Dashboard statistics
- Invalid token rejection
- Duplicate fine payment prevention

## 🔮 Future Enhancements

- React.js frontend
- Online payment gateway
- Email notifications
- Book reservation system
- Advanced admin dashboard

## 👨‍💻 Author

**Bharath Satya Chelluboina**

B.Tech – Artificial Intelligence and Machine Learning

## ⭐ Support

If you find this project useful, consider giving this repository a star!
