const { execSync } = require('child_process');
const path = require('path');

const pathToInspect = path.resolve(__dirname, '../../../app');
const acceptedNumberOfErrors = 0;

console.log(`Running jsinspect with accepted number of errors: ${acceptedNumberOfErrors}`)

try {
  execSync(`jsinspect ${pathToInspect} -r json`);
  process.exit();
} catch(e) {
  const output = e.stdout.toString();
  const parsedOutput = JSON.parse(output);
  if (parsedOutput.length && parsedOutput.length > acceptedNumberOfErrors) {
    console.log('Found errors:')
    console.log(JSON.stringify(parsedOutput, null, 2));
    process.exit(2);
  }
};

