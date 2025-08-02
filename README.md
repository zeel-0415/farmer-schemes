# 🌾 Farmer Government Aided Schemes

A web-based platform that connects farmers with government-supported crop information and welfare schemes. Built using **HTML, CSS, JavaScript, and Firebase**, this app enables farmers to register, view crops/schemes, and apply for assistance. It includes both **Admin and User dashboards** for managing and monitoring applications.

---

## 📌 Features

### 👨‍🌾 User Module (Farmer)
- Register/Login using Firebase Authentication
- View available crops and schemes
- Apply for government schemes
- Track your application status
- Profile and logout option in header

### 🛠️ Admin Module
- Secure admin login
- Add and manage:
  - Crops
  - Government schemes
  - View all applications
- Approve or reject applications
- View logged-in admin profile and logout

---

## 🧑‍💻 Technologies Used

| Feature | Stack |
|--------|-------|
| Frontend | HTML, CSS, JavaScript |
| Auth & DB | Firebase Authentication + Firebase Realtime Database |
| UI Components | Responsive layout, clean design with interactive feedback |
| Hosting (optional) | Firebase Hosting / Vercel / Netlify |

---

firebase serve      

=== Serving from 'C:\Uni\Adv\farmer-schemes'...

i  hosting[farmer-government-aided-3dce8]: Serving hosting files from: public
+  hosting[farmer-government-aided-3dce8]: Local server: http://localhost:5002


## 🗂 Folder Structure

root/
│
├── index.html # Home/Login/Register
├── user-dashboard.html # Farmer dashboard
├── admin-dashboard.html # Admin dashboard
│
├── js/
│ ├── auth.js # Authentication logic (login/register/logout)
│ ├── user.js # Logic for user dashboard
│ ├── admin.js # Logic for admin dashboard
│
├── css/
│ └── style.css # Shared styles (if separated)
└── firebase-config.js # Firebase setup

yaml
Copy
Edit

---

## 🔧 Setup Instructions

1. **Clone the Repo**
   ```bash
   git clone https://github.com/your-username/farmer-schemes-app.git
   cd farmer-schemes-app
Setup Firebase

Go to Firebase Console

Create a new project

Enable Authentication → Email/Password

Setup Realtime Database

Create default rules to allow read/write for authenticated users

Copy your Firebase config into firebase-config.js

Run the Project

Open index.html in browser (no server required)

Test registration/login and dashboard features

(Optional) Deploy

Use Firebase Hosting or Vercel to deploy your project.

📸 Screenshots
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
![alt text](image-4.png)


🚀 Future Enhancements
Add mobile support (PWA)

Email notifications

Multi-language support

Role-based access control

📃 License
This project is for educational and demonstration purposes only.

👨‍💻 Developed By
Akil Pathan
FullStack Developer | Mumbai, India