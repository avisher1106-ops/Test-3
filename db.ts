import mysql from 'mysql2/promise';

// MySQL Connection Pool
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'rootpassword',
    database: 'DevelopmentMeetingsDB',
    charset: 'utf8mb4',
    waitForConnections: true,
    connectionLimit: 10,
});

// Test Database Connection
(async () => {
    try {
        const connection = await db.getConnection();
        console.log('✅ Connected to MySQL database successfully!');
        connection.release();
    } catch (err) {
        console.error('❌ MySQL connection failed:', err);
    }
})();

export default db;
