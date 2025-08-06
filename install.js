const { exec } = require('child_process');
const path = require('path');

function installDependencies(folder) {
  const fullPath = path.join(__dirname, folder);
  console.log(`Installing dependencies in ${folder}...`);

  exec('npm install', { cwd: fullPath }, (error, stdout, stderr) => {
    if (error) {
      console.error(`❌ Failed to install in ${folder}:`, error.message);
      return;
    }
    if (stderr) {
      console.error(`⚠️ stderr in ${folder}:`, stderr);
    }
    console.log(`✅ Finished installing in ${folder}:\n`, stdout);
  });
}

installDependencies('frontend');
installDependencies('backend');
