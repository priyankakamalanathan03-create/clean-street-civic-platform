# Clean Street

Clean Street is a full-stack web application designed to help citizens report and track local urban problems such as garbage overflow, potholes, broken streetlights, and water leakage. The platform connects three key user groups in a single system: community users, volunteers, and administrators.

This project was built to solve a real-world civic issue by making reporting simple, transparent, and collaborative. Instead of relying on traditional manual complaint systems, Clean Street provides a digital workflow where issues can be reported, reviewed, assigned, updated, and resolved efficiently.

## Project Overview

Clean Street allows:
- Community users to report neighborhood issues with photos and location details
- Volunteers to review and take responsibility for nearby complaints
- Administrators to manage users, complaints, and status updates
- Citizens to view community reports and track progress

## Key Features

### 1. User Authentication and Role-Based Access
- Secure login and registration system
- JWT-based authentication
- Different dashboards for users, volunteers, and admins

### 2. Issue Reporting
- Report issues with title, description, type, priority, and location
- Select exact issue location on a map
- Upload supporting photos for better clarity

### 3. Community View
- Browse complaints reported by other users
- Upvote or downvote reports
- View complaint details and comments

### 4. Volunteer Workflow
- Volunteers can view nearby complaints based on location
- Assign complaints to themselves
- Update complaint status as they work on resolving issues

### 5. Admin Management
- Admins can view all complaints and users
- Change user roles
- Update complaint status
- Monitor dashboard statistics and admin activity logs

### 6. Profile Management
- Update personal information
- Upload profile photo
- Change password securely

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- React Leaflet
- React Hot Toast
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Bcrypt
- Multer + Cloudinary for file upload

## Project Structure

```text
backend/
  controller/
  middleware/
  models/
  routes/
  uploads/
  server.js

frontend/
  src/
    Components/
    context/
    pages/
  public/
```

## How the System Works

1. A user registers and logs into the platform.
2. The user reports a civic issue by filling out the form and selecting a location on the map.
3. The complaint is stored in the database and becomes visible in the community reports section.
4. Volunteers can review nearby complaints and take ownership of tasks.
5. Admins oversee the process, update statuses, and manage the system.

## Installation and Setup

### 1. Clone the repository
```bash
git clone <your-repository-link>
cd clean_street
```

### 2. Install backend dependencies
```bash
cd backend
npm install
```

### 3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

### 4. Create environment variables
Create a `.env` file inside the `backend` folder with the following structure:

```env
MONGO_URL=your_mongodb_connection_string
PORT=3002
JWT_SECRET=your_jwt_secret
JWT_USER_SECRET=your_jwt_user_secret
JWT_ADMIN_SECRET=your_jwt_admin_secret
FRONTEND_URLS=http://localhost:4133
```

### 5. Run the project
#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run dev:4133
```

Then open:
```text
http://localhost:4133
```

## Why This Project Matters

This project demonstrates practical full-stack development skills, including:
- Building a real-world web application from scratch
- Implementing authentication and role-based access
- Working with maps, forms, image uploads, and dashboards
- Managing data with MongoDB
- Creating a modern responsive front-end experience

## Future Enhancements

Possible improvements for the next version:
- Real-time notifications
- Email/SMS alerts
- Advanced analytics and reporting
- Government department integration
- Mobile application support



