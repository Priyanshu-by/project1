# MMMUT NSS Blood Donation Camp Management System

A comprehensive MERN stack web application for managing blood donation camps at MMMUT NSS with role-based authentication and file upload capabilities.

## Features

### User Roles
- **User**: View donors, notices, and forms
- **Admin**: Full CRUD operations on donors, notices, and forms + file uploads
- **Super Admin**: Admin management + approve/reject admin requests

### Core Functionality
- JWT-based authentication with role-based access control
- OTP email verification for user signup and admin requests
- File upload support for notices and forms (images/PDFs)
- Comprehensive admin dashboard with pagination
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, React Router
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT, bcrypt
- **File Upload**: Multer (local storage)
- **Email**: Nodemailer
- **Development**: Vite, Concurrently

## Environment Variables

Create a `.env` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/mmmut_nss_blood_camp

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Server Port
PORT=5000
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mmmut-nss-blood-donation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in `.env`

4. **Configure Email**
   - Use Gmail with App Password or any SMTP service
   - Update email credentials in `.env`

5. **Start the application**
   ```bash
   npm run dev
   ```
   This runs both frontend (port 5173) and backend (port 5000) concurrently.

## Default Super Admin

The system automatically creates a Super Admin account:
- **Email**: `superadmin@mmmut.ac.in`
- **Password**: `admin123`

## API Endpoints

### Authentication
- `POST /api/users/signup` - User registration with OTP
- `POST /api/users/verify-otp` - Email verification
- `POST /api/users/login` - User/Admin login
- `POST /api/users/login-otp` - OTP-based login

### Admin Requests
- `POST /api/admin-requests/send-otp` - Send OTP for admin request
- `POST /api/admin-requests/verify-otp` - Verify OTP
- `POST /api/admin-requests/submit` - Submit admin request
- `GET /api/admin-requests` - Get pending requests (Super Admin)
- `POST /api/admin-requests/approve/:id` - Approve request (Super Admin)
- `POST /api/admin-requests/reject/:id` - Reject request (Super Admin)

### Public Endpoints
- `GET /api/donors/list` - Get donors (without medical history)
- `GET /api/notices` - Get active notices
- `GET /api/forms` - Get active forms

### Admin Endpoints
- `GET /api/admin/donors` - Get all donors (with medical history)
- `POST /api/admin/donors` - Create donor
- `PUT /api/admin/donors/:id` - Update donor
- `DELETE /api/admin/donors/:id` - Delete donor

- `GET /api/admin/notices` - Get all notices (paginated)
- `POST /api/admin/notices` - Create notice (with file upload)
- `PUT /api/admin/notices/:id` - Update notice
- `DELETE /api/admin/notices/:id` - Delete notice

- `GET /api/admin/forms` - Get all forms (paginated)
- `POST /api/admin/forms` - Create form (with file uploads)
- `PUT /api/admin/forms/:id` - Update form
- `DELETE /api/admin/forms/:id` - Delete form

## File Upload

- **Supported formats**: Images (JPEG, JPG, PNG, GIF), PDF
- **Size limit**: 10MB per file
- **Storage**: Local filesystem (`server/uploads/`)
- **Access**: Files served at `/uploads/:filename`

## Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  verified: Boolean,
  otp: { code: String, expiresAt: Date }
}
```

### Admins Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['normal', 'main'])
}
```

### AdminRequests Collection
```javascript
{
  name: String,
  email: String,
  rollNo: String,
  branch: String,
  year: String,
  phone: String,
  status: String (enum: ['pending', 'approved', 'rejected']),
  emailVerified: Boolean,
  otp: { code: String, expiresAt: Date }
}
```

### Donors Collection
```javascript
{
  name: String,
  rollNo: String,
  bloodGroup: String (enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
  age: Number (16-65),
  phone: String,
  email: String,
  branch: String,
  year: String,
  medicalHistory: String,
  lastDonation: Date,
  isActive: Boolean
}
```

### Notices Collection
```javascript
{
  title: String,
  content: String,
  priority: String (enum: ['low', 'medium', 'high']),
  file: {
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    path: String
  },
  author: ObjectId (ref: Admin),
  isActive: Boolean
}
```

### Forms Collection
```javascript
{
  title: String,
  description: String,
  link: String (URL),
  eventDate: Date,
  files: [{
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    path: String
  }],
  createdBy: ObjectId (ref: Admin),
  isActive: Boolean
}
```

## Security Features

- Password hashing with bcrypt (12 rounds)
- JWT tokens with expiration
- OTP expiry (5 minutes)
- Role-based route protection
- File type validation
- Input sanitization and validation
- Rate limiting
- CORS configuration
- Helmet security headers

## Development

### Available Scripts
- `npm run dev` - Start both frontend and backend
- `npm run client` - Start frontend only
- `npm run server` - Start backend only
- `npm run build` - Build for production

### Project Structure
```
├── server/
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & upload middleware
│   ├── utils/           # Email service
│   ├── uploads/         # File storage
│   └── server.js        # Express server
├── src/
│   ├── components/      # React components
│   ├── contexts/        # React contexts
│   └── main.tsx         # React entry point
└── package.json
```

## Testing with Postman

Import the provided Postman collection to test all endpoints with proper authentication headers and file uploads.

## Production Deployment

1. Set production environment variables
2. Use a cloud database (MongoDB Atlas)
3. Configure cloud storage (AWS S3) for file uploads
4. Set up email service (SendGrid, AWS SES)
5. Use PM2 for process management
6. Set up reverse proxy (Nginx)
7. Enable HTTPS with SSL certificates

## License

MIT License - see LICENSE file for details.