const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { id: '64f7b6d19a1a2e345b123456', role: 'manager' },
  'super_long_random_secret',
  { expiresIn: '1h' }
);

console.log('Test Manager Token:');
console.log(token);
