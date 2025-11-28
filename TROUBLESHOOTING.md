# Server and Database Connection Guide

## ✅ Current Status
- **Database**: SQLite (file-based, no installation needed)
- **Server**: Express.js on Node.js
- **Port**: 3000
- **Database File**: `server/appointments.db`

## 🚀 How to Start the Server

### Method 1: Using the batch file
```bash
# Double-click or run:
start-server.bat
```

### Method 2: Manual start
```bash
cd server
npm start
```

### Method 3: Development mode (auto-restart)
```bash
cd server
npm run dev
```

## 🌐 How to Access the Website

### ✅ CORRECT WAY
Always access through the server:
```
http://localhost:3000/
http://localhost:3000/appointment.html
http://localhost:3000/index.html
```

### ❌ WRONG WAY
DO NOT open HTML files directly by double-clicking them or using file:// protocol.
This will cause CORS errors and the API won't work.

## 🔍 Testing the Connection

### Test Pages
I've created test pages to help diagnose issues:

1. **Test Connection**: http://localhost:3000/test-connection.html
   - Tests if the API is reachable
   - Shows all appointments

2. **Test Submit**: http://localhost:3000/test-submit.html
   - Tests creating an appointment
   - Shows detailed error messages

### Manual API Tests
Open browser console (F12) and run:
```javascript
// Test 1: Check if API is loaded
console.log(api);

// Test 2: Get appointments
api.getAllAppointments().then(console.log);

// Test 3: Create appointment
api.createAppointment({
    service: 'consultation',
    date: '2025-12-01',
    time: '10:00',
    ownerName: 'Test User',
    phone: '0612345678',
    email: 'test@test.com',
    petName: 'Fluffy',
    petType: 'cat'
}).then(console.log);
```

## 🐛 Troubleshooting

### Problem: "Failed to connect to server"

**Check 1: Is the server running?**
```bash
# Windows - Check if port 3000 is in use
netstat -ano | findstr :3000

# If nothing shows, server is not running. Start it:
cd server
npm start
```

**Check 2: Are you accessing via localhost:3000?**
- ✅ Good: `http://localhost:3000/appointment.html`
- ❌ Bad: `file:///C:/Users/.../appointment.html`
- ❌ Bad: Just double-clicking the HTML file

**Check 3: Check browser console (F12)**
Look for error messages like:
- `net::ERR_CONNECTION_REFUSED` → Server not running
- `CORS error` → Accessing via file:// instead of localhost
- `404 Not Found` → Wrong URL

### Problem: "Error saving appointment"

**Check 1: Are all required fields filled?**
Required fields:
- Service
- Date and Time
- Owner Name, Phone, Email
- Pet Name and Type

**Check 2: Check server logs**
Look at the terminal where server is running for error messages

**Check 3: Test the API directly**
Visit: http://localhost:3000/test-submit.html
Click "Submit Test Appointment"

### Problem: Database not saving data

**Check 1: Database file exists**
```bash
# Check if database file exists
dir server\appointments.db

# If it doesn't exist, the server will create it on first start
```

**Check 2: Database permissions**
Make sure the server folder is writable

**Check 3: View database contents**
```bash
# Using PowerShell
cd server
sqlite3 appointments.db "SELECT * FROM appointments;"

# Or use a SQLite browser tool like DB Browser for SQLite
```

### Problem: Server crashes or stops

**Check 1: Check for Node.js errors**
Look at the terminal output for error messages

**Check 2: Check dependencies**
```bash
cd server
npm install
```

**Check 3: Restart the server**
```bash
# Stop: Press Ctrl+C in the terminal
# Start: npm start
```

## 📊 Database Management

### View all appointments
```bash
cd server
node -e "const db = require('./database'); db.all('SELECT * FROM appointments', [], (err, rows) => { console.log(rows); process.exit(); });"
```

### Clear all appointments
```bash
cd server
node -e "const db = require('./database'); db.run('DELETE FROM appointments', [], (err) => { console.log('Cleared'); process.exit(); });"
```

### Backup database
```bash
# Simply copy the file
copy server\appointments.db server\appointments_backup.db
```

### Reset database
```bash
# Delete the file and restart server
del server\appointments.db
cd server
npm start
```

## 🔧 Common Fixes

### Fix 1: Clear browser cache
1. Press Ctrl+Shift+Delete
2. Select "Cached images and files"
3. Clear
4. Refresh page (Ctrl+F5)

### Fix 2: Check firewall
Make sure Windows Firewall allows Node.js:
1. Windows Security → Firewall & network protection
2. Allow an app through firewall
3. Find Node.js and make sure it's checked

### Fix 3: Use different port
If port 3000 is busy:
1. Edit `server/.env`: Change `PORT=3000` to `PORT=3001`
2. Edit `js/api.js`: Change `localhost:3000` to `localhost:3001`
3. Restart server
4. Access via `http://localhost:3001`

## 💡 Best Practices

1. **Always start the server first** before opening the website
2. **Access via localhost:3000** not by opening files
3. **Check browser console** (F12) for JavaScript errors
4. **Check server terminal** for backend errors
5. **Use test pages** when troubleshooting
6. **Backup database** regularly by copying `appointments.db`

## 📞 Quick Reference

| What | How |
|------|-----|
| Start server | `cd server && npm start` |
| Stop server | Press `Ctrl+C` in terminal |
| Website URL | http://localhost:3000 |
| Appointment page | http://localhost:3000/appointment.html |
| Test connection | http://localhost:3000/test-connection.html |
| Test submit | http://localhost:3000/test-submit.html |
| Database file | `server/appointments.db` |
| Server logs | Look at terminal where server is running |
| Browser console | Press F12 in browser |

## ✅ Everything Working Checklist

- [ ] Server starts without errors
- [ ] Can access http://localhost:3000
- [ ] Test connection page shows success
- [ ] Can submit test appointment
- [ ] Browser console shows no errors
- [ ] Server terminal shows no errors
- [ ] Database file exists: `server/appointments.db`
- [ ] Appointments persist after server restart
