import * as dotenv from 'dotenv';

// 1️⃣ Load environment variables from a .env file if not running in CI
if (!process.env.CI) {
    dotenv.config({ path: `.env.${process.env.TEST_ENV || 'dev'}` });
}

// 2️⃣ Determine environment
const processENV = process.env.TEST_ENV;
const env = processENV || 'dev';
console.log('Test environment: ' + env);

// 3️⃣ Base config
const config = {
    apiBaseUrl: 'https://restful-booker.herokuapp.com/',
    userName: 'admin',
    password: 'password123',
};

// 4️⃣ Override per environment
if (env === 'qa') {
    config.apiBaseUrl = process.env.API_BASE_URL || 'https://qa.example.com';
    config.userName = process.env.API_USER || 'qaAdmin';
    config.password = process.env.API_PASS || 'qaPassword';
}

if (env === 'prod') {
    config.apiBaseUrl = process.env.API_BASE_URL || 'https://prod.example.com';
    config.userName = process.env.API_USER || 'prodAdmin';
    config.password = process.env.API_PASS || 'prodPassword';
}

export { config, env };
