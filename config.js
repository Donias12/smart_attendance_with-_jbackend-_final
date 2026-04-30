require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  database: {
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT || '3306', 10),
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME     || 'new_attendance',
    // Railway provides SSL on their MySQL — enable it in production
    ssl: process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  },
  jwtSecret:     process.env.JWT_SECRET    || 'new_attendance_secure_jwt_secret_2025',
  jwtExpiration: process.env.JWT_EXPIRATION || '24h',
  // Comma-separated list of allowed frontend origins, e.g.:
  //   https://new-attendance-frontend.onrender.com
  allowedOrigins: (process.env.ALLOWED_ORIGINS || 'http://localhost:5500,http://127.0.0.1:5500').split(',')
};
