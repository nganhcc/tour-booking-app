Tour Booking Web Application
A full-stack MERN (MongoDB, Express, React, Node.js) tour booking application with authentication, tour management, and booking system.

Features
✅ User Authentication (Login/Signup)
✅ Browse Tours
✅ Book Tours
✅ View My Bookings
✅ Admin Dashboard (Tour Management)
✅ Booking Status Management
✅ MongoDB Integration
Tech Stack
Backend:

Node.js
Express.js
MongoDB with Mongoose
JWT Authentication
bcryptjs for password hashing
Frontend:

React 18
React Router v6
Axios
Context API for state management
Installation & Setup
Prerequisites
Node.js (v14 or higher)
MongoDB (local or MongoDB Atlas)
npm or yarn

1. Clone the Repository
   bash
   git clone <your-repo-url>
   cd tour-booking-app
2. Backend Setup
   bash

# Navigate to backend folder

cd backend

# Install dependencies

npm install

# Create .env file (already provided)

# Update MONGODB_URI in .env file if needed

# For local MongoDB:

MONGODB_URI=mongodb://localhost:27017/tour-booking

# For MongoDB Atlas:

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tour-booking

# Start the backend server

npm run dev
Backend will run on http://localhost:5000

3. Frontend Setup
   Open a new terminal:

bash

# Navigate to frontend folder

cd frontend

# Install dependencies

npm install

# Start the frontend

npm start
Frontend will run on http://localhost:3000

Creating Admin User
Since there's no admin signup endpoint, you need to create an admin user manually:

Option 1: Using MongoDB Compass or Shell
Connect to your MongoDB database
Go to the users collection
Create a new document with role set to 'admin':
json
{
"name": "Admin User",
"email": "admin@example.com",
"password": "$2a$10$<hashed_password>",
"role": "admin",
"createdAt": "2024-01-01T00:00:00.000Z"
}
Option 2: Modify a Regular User
Sign up as a regular user through the app
Find that user in MongoDB
Change the role field from "user" to "admin"
Option 3: Create Admin Signup Route (Temporary)
Add this to backend/routes/auth.js:

javascript
router.post('/create-admin', async (req, res) => {
try {
const { name, email, password } = req.body;
const user = await User.create({
name,
email,
password,
role: 'admin'
});
res.status(201).json({ message: 'Admin created', user });
} catch (error) {
res.status(500).json({ message: error.message });
}
});
Then use Postman or curl to create admin:

bash
curl -X POST http://localhost:5000/api/auth/create-admin \
 -H "Content-Type: application/json" \
 -d '{"name":"Admin","email":"admin@test.com","password":"admin123"}'
Remember to remove this route after creating your admin user!

Adding Sample Tours
Once logged in as admin, you can add tours through the Admin Dashboard or via API:

Example Tour Data:
json
{
"title": "Paris City Tour",
"description": "Explore the beautiful city of Paris with our guided tour. Visit the Eiffel Tower, Louvre Museum, and more!",
"price": 299,
"duration": "3 days",
"location": "Paris, France",
"maxGroupSize": 10,
"image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
}
API Endpoints
Authentication
POST /api/auth/signup - Register new user
POST /api/auth/login - Login user
GET /api/auth/me - Get current user (Protected)
Tours
GET /api/tours - Get all tours
GET /api/tours/:id - Get single tour
POST /api/tours - Create tour (Admin only)
PUT /api/tours/:id - Update tour (Admin only)
DELETE /api/tours/:id - Delete tour (Admin only)
Bookings
POST /api/bookings - Create booking (Protected)
GET /api/bookings/my-bookings - Get user bookings (Protected)
GET /api/bookings - Get all bookings (Admin only)
PUT /api/bookings/:id - Update booking status (Admin only)
DELETE /api/bookings/:id - Cancel booking (Protected)
Project Structure
tour-booking-app/
├── backend/
│ ├── config/
│ │ └── db.js
│ ├── middleware/
│ │ └── auth.js
│ ├── models/
│ │ ├── User.js
│ │ ├── Tour.js
│ │ └── Booking.js
│ ├── routes/
│ │ ├── auth.js
│ │ ├── tours.js
│ │ └── bookings.js
│ ├── .env
│ ├── server.js
│ └── package.json
├── frontend/
│ ├── public/
│ │ └── index.html
│ ├── src/
│ │ ├── components/
│ │ │ ├── Navbar.js
│ │ │ ├── TourCard.js
│ │ │ └── PrivateRoute.js
│ │ ├── context/
│ │ │ └── AuthContext.js
│ │ ├── pages/
│ │ │ ├── Home.js
│ │ │ ├── Login.js
│ │ │ ├── Signup.js
│ │ │ ├── TourDetails.js
│ │ │ ├── MyBookings.js
│ │ │ └── AdminDashboard.js
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
└── README.md
Usage
Register/Login: Create an account or login
Browse Tours: View available tours on the home page
Book a Tour: Click on a tour to view details and make a booking
My Bookings: View and manage your bookings
Admin Panel: (Admin only) Add, edit, delete tours and manage bookings
Environment Variables
Backend (.env)
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
Troubleshooting
MongoDB Connection Issues
Ensure MongoDB is running (if local)
Check MongoDB Atlas whitelist IP (if using Atlas)
Verify connection string format
CORS Issues
Backend already configured with CORS
Ensure frontend proxy is set to http://localhost:5000
Port Already in Use
Change PORT in backend .env file
Update proxy in frontend package.json
Future Enhancements
Add image upload functionality
Implement payment gateway
Email notifications
Reviews and ratings
Search and filter tours
Tour availability calendar
License
MIT

Support
For issues or questions, please create an issue in the repository.
