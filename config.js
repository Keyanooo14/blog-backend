export const config = {
    port: process.env.PORT || 5000,
    jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    jwtExpiresIn: '7d',
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:8081'
};
