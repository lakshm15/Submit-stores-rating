# FullStack Intern Coding Challenge - Store Rating System

## Tech Stack
- Frontend: HTML, CSS, JavaScript (Vanilla)
- Database: LocalStorage (simulating MongoDB/MySQL/Redis)

## How to Run
1. Open `index.html` in any web browser
2. No installation or server required!

## Features Implemented

### User Roles
1. **System Administrator**
   - Add new stores with owner credentials
   - View all stores with ratings
   - Access to dashboard displaying store statistics

2. **Normal User**
   - Sign up and log in
   - View list of registered stores
   - Rate stores (1-5 stars)
   - View their own ratings

3. **Store Owner**
   - Log in to platform
   - View their store dashboard
   - See submitted ratings and statistics
   - View rating breakdown

### Form Validations
- Name: 20-80 characters
- Address: Max 400 characters
- Password: 8-15 characters, at least 1 uppercase letter and 1 special character
- Email: Standard email validation

## Usage Instructions

### First Time Setup
1. Create an admin account:
   - Click "Sign Up"
   - Fill in details (Name must be 20+ chars)
   - Select "System Administrator" role
   - Password example: `Admin@123`

2. Admin adds stores:
   - Login as admin
   - Click "Add New Store"
   - Fill store details (this creates store + owner account)

3. Create user accounts:
   - Sign up with "Normal User" role
   - Login and rate stores

4. Store owners can login:
   - Use the email/password created by admin
   - View their store ratings

## Data Persistence
All data is stored in browser's localStorage, so it persists between sessions.

## Notes
- This is a minimal implementation focusing on core functionality
- Uses localStorage instead of actual database for simplicity
- No backend server required - runs entirely in browser
- Responsive design for mobile and desktop
