// Dependabot-fix fixture: asserts the lodash version the manifest pins.
// A Dependabot bump to 4.17.21 makes this fail until the assertion moves.
const pkg = require('./package.json');
const declared = pkg.dependencies.lodash;
if (declared !== '4.17.20') {
  console.error(`expected lodash 4.17.20 to be declared, found ${declared}`);
  process.exit(1);
}
console.log('lodash version assertion holds');
