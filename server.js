const express = require('express');
const cors    = require('cors');
const mysql   = require('mysql2');
const config  = require('./config');

// Import routes
const studentRoutes    = require('./routes/student');
const lecturerRoutes   = require('./routes/lecturer');
const moduleRoutes     = require('./routes/module');
const attendanceRoutes = require('./routes/attendance');

// Create Express app
const app = express();

// ---------------------------------------------------------------------------
// Database — use a connection pool so the server survives dropped connections
// ---------------------------------------------------------------------------
const pool = mysql.createPool(config.database);

// Verify the pool can reach the database on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌  Could not connect to MySQL database:', err.message);
    process.exit(1);
  }
  console.log('✅  Connected to MySQL database');
  connection.release();
});

// Expose pool globally so routes can use global.db.query(...)
global.db = pool;

// ---------------------------------------------------------------------------
// CORS — allow listed origins defined in ALLOWED_ORIGINS env var
// ---------------------------------------------------------------------------
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (curl, mobile apps, Render health checks)
    if (!origin) return callback(null, true);
    if (config.allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error(`CORS policy: origin ${origin} is not allowed`));
  },
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
app.use('/student',    studentRoutes);
app.use('/lecturer',   lecturerRoutes);
app.use('/module',     moduleRoutes);
app.use('/attendance', attendanceRoutes);

// Health check — used by Render to confirm the service is alive
app.get('/', (req, res) => {
  res.json({ message: 'New Attendance System API is running ✅' });
});

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`🚀  Server is running on port ${PORT}`);
});
