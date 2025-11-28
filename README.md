# 🐾 VetCare - Veterinary Clinic Website

A modern, responsive veterinary clinic website with appointment booking system, admin dashboard, and multi-language support.

## ✨ Features

### 🎯 Main Features
- **Multi-step Appointment Booking** - Easy 3-step process for scheduling veterinary visits
- **Admin Dashboard** - Manage appointments, update status, view client information
- **Multi-language Support** - Arabic (RTL), French, and English
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Real-time Updates** - Appointments sync instantly with the database
- **Modern UI/UX** - Glass morphism design with smooth animations

### 📱 Pages
- **Homepage** - Welcoming landing page with services overview
- **About** - Information about Dr. Ahmed Gourine
- **Services** - Detailed veterinary services offered
- **Blog** - Pet care tips and articles
- **Contact** - Location, hours, and contact information
- **Appointment Booking** - Interactive booking system
- **Admin Dashboard** - Appointment management interface

### 🐶 Supported Pet Types
- Dogs 🐕
- Cats 🐈
- Rabbits 🐰
- Cattle 🐄
- Sheep 🐑
- Other animals 🐾

### 💉 Services Offered
- General Consultation (30 min)
- Vaccinations (20 min)
- Surgical Consultation (45 min)
- Emergency Care (24/7)

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **TailwindCSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern vanilla JavaScript
- **Material Icons** - Google's icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite3** - File-based SQL database
- **CORS** - Cross-origin resource sharing

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- A modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vetcare.git
   cd vetcare
   ```

2. **Install dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   Or use the batch file (Windows):
   ```bash
   start-server.bat
   ```

4. **Open the website**
   
   Navigate to: `http://localhost:3000`

## 📖 Usage

### For Clients
1. Visit `http://localhost:3000`
2. Click "Book Appointment"
3. Follow the 3-step process
4. Receive confirmation

### For Administrators
1. Visit `http://localhost:3000/admin/dashboard.html`
2. View and manage all appointments
3. Update appointment status
4. Delete appointments if needed

## 🗂️ Project Structure

```
vetcare/
├── admin/                  # Admin dashboard
├── server/                 # Backend server
│   ├── database.js        # SQLite setup
│   ├── server.js          # Express API
│   └── package.json       # Dependencies
├── js/                    # JavaScript files
│   ├── api.js            # API client
│   └── translations.js   # Multi-language
├── images/               # Image assets
├── appointment.html      # Booking page
├── index.html           # Homepage
└── README.md           # This file
```

## 🔌 API Endpoints

- `GET /api/appointments` - Get all appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/:id` - Get single appointment
- `PATCH /api/appointments/:id/status` - Update status
- `DELETE /api/appointments/:id` - Delete appointment

## 🗄️ Database

SQLite database with appointments table:
- id, appointmentNumber, service, date, time
- ownerName, phone, email
- petName, petType, breed, age, weight
- notes, status, createdAt

## 🧪 Testing

Test pages available:
- `http://localhost:3000/test-connection.html` - API connectivity test
- `http://localhost:3000/test-submit.html` - Submission test
- `http://localhost:3000/admin/test-admin.html` - Admin test

## 🐛 Troubleshooting

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed help.

Common issues:
- Make sure server is running on port 3000
- Access via `http://localhost:3000` (not file://)
- Check browser console for errors (F12)

## 🌐 Multi-language Support

Supports Arabic (default), French, and English. Switch languages using the language selector in the navigation.

## 📝 Documentation

- [SETUP_SUMMARY.md](SETUP_SUMMARY.md) - Complete setup guide
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Troubleshooting guide
- [server/README.md](server/README.md) - Backend documentation

## 👨‍⚕️ About

**Dr. Ahmed Gourine** - Veterinary Surgeon

- 📍 Location: Laghouat, Algeria
- 📞 Phone: 0669731744
- ⏰ Hours: Mon-Thu, Sat-Sun: 8 AM - 8 PM (Closed Fridays)

## 🙏 Acknowledgments

- TailwindCSS for the CSS framework
- Google Material Icons
- Node.js and Express.js communities

---

Made with ❤️ for animal care
