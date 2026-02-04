const { Client } = require('pg');

(async () => {
  console.log('KRB5_CONFIG:', process.env.KRB5_CONFIG);
  console.log('KRB5CCNAME:', process.env.KRB5CCNAME);
  console.log('PGSSLMODE:', process.env.PGSSLMODE);

  const client = new Client({
    host: 'YOUR_DB_HOSTNAME',   
    port: 5432,
    database: 'YOUR_DB_NAME',
    user: 'YOUR_AD_USER@YOUR.REALM',


    ssl: false,                   
    gssEncMode: 'disable',         
  });

  try {
    console.log('Connecting to DB...');
    await client.connect();

    console.log('Connected via Kerberos');

    const res = await client.query(
      'select current_user, inet_client_addr(), now()'
    );

    console.log('Query result:', res.rows);
  } catch (err) {
    console.error('❌ Kerberos connection failed');
    console.error(err);
  } finally {
    await client.end();
    console.log('Connection closed');
  }
})();