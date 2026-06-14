"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promise_1 = __importDefault(require("mysql2/promise"));
// MySQL Connection Pool
const db = promise_1.default.createPool({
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
    }
    catch (err) {
        console.error('❌ MySQL connection failed:', err);
    }
})();
exports.default = db;
//# sourceMappingURL=db.js.map