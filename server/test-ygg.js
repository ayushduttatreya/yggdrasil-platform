const { Client } = require('pg');
const passwords = ['ygg_secret', 'password', 'postgres', 'ayush', 'yggdrasil', 'admin', 'root', '123456'];

async function test() {
  for (let pwd of passwords) {
    const url = `postgresql://ygg_user:${pwd}@localhost:5432/yggdrasil`;
    const client = new Client({ connectionString: url });
    try {
      await client.connect();
      console.log('Connected with password:', pwd);
      await client.end();
      return;
    } catch(e) {
      if (!e.message.includes('password authentication failed')) {
         console.log('Failed with different error:', e.message);
      }
    }
  }
}
test();
