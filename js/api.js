// Firebase Cloud Database API
// Works on ANY device - appointments sync across all devices in real-time!

// Auto-detect if we're on localhost or production
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const API_URL = isLocalhost ? 'http://localhost:3000/api' : null;

const api = {
  async createAppointment(appointmentData) {
    // If localhost, use backend
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/appointments`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(appointmentData)
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
      } catch (error) {
        console.error('Backend API Error:', error);
        // If backend fails, fall through to Firebase
      }
    }
    
    // For GitHub Pages - use Firebase Cloud Database
    if (typeof firebase !== 'undefined' && window.firebaseDB && window.firebaseDB.isConfigured()) {
      console.log('🔥 Creating appointment in Firebase:', appointmentData);
      
      const database = window.firebaseDB.getDatabase();
      
      const appointment = {
        id: Date.now(),
        appointmentNumber: 'APT' + Date.now(),
        ...appointmentData,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      try {
        // Save to Firebase Realtime Database
        await database.ref('appointments/' + appointment.id).set(appointment);
        
        console.log('✅ Appointment saved to Firebase!');
        
        return {
          success: true,
          appointment: appointment
        };
      } catch (error) {
        console.error('❌ Firebase save error:', error);
        throw error;
      }
    }
    
    // Fallback: Show error if Firebase not configured
    console.error('❌ Firebase not configured! Please setup Firebase.');
    throw new Error('Database not configured. Please contact administrator.');
  },

  async getAllAppointments() {
    // If localhost, use backend
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/appointments`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        console.error('Backend API Error:', error);
        // Fall through to Firebase
      }
    }
    
    // For GitHub Pages - get from Firebase
    if (typeof firebase !== 'undefined' && window.firebaseDB && window.firebaseDB.isConfigured()) {
      console.log('🔥 Fetching appointments from Firebase...');
      
      const database = window.firebaseDB.getDatabase();
      
      try {
        const snapshot = await database.ref('appointments').once('value');
        const data = snapshot.val();
        
        // Convert object to array
        const appointments = data ? Object.values(data) : [];
        
        console.log(`✅ Loaded ${appointments.length} appointments from Firebase`);
        
        return {
          success: true,
          appointments: appointments
        };
      } catch (error) {
        console.error('❌ Firebase read error:', error);
        throw error;
      }
    }
    
    // Fallback
    return {
      success: true,
      appointments: []
    };
  },

  async getAppointment(id) {
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/appointments/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        console.error('Backend API Error:', error);
      }
    }
    
    // For GitHub Pages - get from Firebase
    if (typeof firebase !== 'undefined' && window.firebaseDB && window.firebaseDB.isConfigured()) {
      const database = window.firebaseDB.getDatabase();
      
      try {
        const snapshot = await database.ref('appointments/' + id).once('value');
        const appointment = snapshot.val();
        
        return {
          success: !!appointment,
          appointment: appointment
        };
      } catch (error) {
        console.error('❌ Firebase read error:', error);
        throw error;
      }
    }
    
    return {
      success: false,
      error: 'Database not configured'
    };
  },

  async updateAppointmentStatus(id, status) {
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/appointments/${id}/status`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status })
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        console.error('Backend API Error:', error);
      }
    }
    
    // For GitHub Pages - update in Firebase
    if (typeof firebase !== 'undefined' && window.firebaseDB && window.firebaseDB.isConfigured()) {
      const database = window.firebaseDB.getDatabase();
      
      try {
        await database.ref('appointments/' + id + '/status').set(status);
        
        const snapshot = await database.ref('appointments/' + id).once('value');
        const appointment = snapshot.val();
        
        console.log('✅ Status updated in Firebase');
        
        return {
          success: true,
          appointment: appointment
        };
      } catch (error) {
        console.error('❌ Firebase update error:', error);
        throw error;
      }
    }
    
    return {
      success: false,
      error: 'Database not configured'
    };
  },

  async deleteAppointment(id) {
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/appointments/${id}`, {
          method: 'DELETE'
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        console.error('Backend API Error:', error);
      }
    }
    
    // For GitHub Pages - delete from Firebase
    if (typeof firebase !== 'undefined' && window.firebaseDB && window.firebaseDB.isConfigured()) {
      const database = window.firebaseDB.getDatabase();
      
      try {
        await database.ref('appointments/' + id).remove();
        
        console.log('✅ Appointment deleted from Firebase');
        
        return {
          success: true
        };
      } catch (error) {
        console.error('❌ Firebase delete error:', error);
        throw error;
      }
    }
    
    return {
      success: false,
      error: 'Database not configured'
    };
  }
};


