const bcrypt = require('bcryptjs');
const pw = process.argv[2];
if (!pw) { console.log('Použití: node hash-password.js <heslo>'); process.exit(1); }
bcrypt.genSalt(10, (err, salt) => {
  bcrypt.hash(pw, salt, (err, hash) => {
    console.log(hash);
  });
});
