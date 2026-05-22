const bcrypt = require('bcrypt');

async function main() {
  const admin = await bcrypt.hash('Admin1234', 12);
  const meca = await bcrypt.hash('Meca1234', 12);
  console.log('Admin hash:', admin);
  console.log('Mecanico hash:', meca);
}

main();
