const { Client } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

console.log('--- Database Diagnostic Script ---');
console.log('Loaded .env from:', path.resolve(__dirname, '.env'));
console.log('DATABASE_URL:', process.env.DATABASE_URL ? process.env.DATABASE_URL.replace(/:([^:@]+)@/, ':****@') : 'UNDEFINED');

const output = process.env.DATABASE_URL || '';
if (output.includes('ygg_user')) {
    console.log('\n[WARNING] You are using the default "ygg_user". If you have not created this user in your local PostgreSQL, the connection will fail.');
    console.log('SOLUTION: Update .env to use your local postgres user (e.g., postgres://postgres:password@localhost:5432/yggdrasil)');
}

const client = new Client({
    connectionString: process.env.DATABASE_URL,
});

async function testConnection() {
    console.log('\nAttempting to connect to PostgreSQL...');
    try {
        await client.connect();
        console.log('✅ Connection Successful!');

        const res = await client.query('SELECT NOW()');
        console.log('Database Time:', res.rows[0].now);

        await client.end();
        console.log('Connection closed.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Connection Failed:', err.message);
        if (err.message.includes('authentication failed')) {
            console.log('   -> Check your username and password in .env');
        } else if (err.message.includes('does not exist')) {
            console.log('   -> Check if the database "yggdrasil" exists');
        } else if (err.message.includes('ECONNREFUSED')) {
            console.log('   -> Check if PostgreSQL is running on localhost:5432');
        }
        process.exit(1);
    }
}

testConnection();
