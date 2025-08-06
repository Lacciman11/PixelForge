const { spawn } = require("child_process");
const path = require("path");

// Helper to run a command
function runCommand(command, args, cwd, name) {
  const process = spawn(command, args, { cwd, stdio: "inherit", shell: true });

  process.on("error", (err) => {
    console.error(`[${name}] Failed to start:`, err);
  });

  process.on("exit", (code) => {
    console.log(`[${name}] exited with code ${code}`);
  });

  return process;
}

// Define paths (adjust if necessary)
const frontendPath = path.join(__dirname, "frontend");
const backendPath = path.join(__dirname, "backend");

// Start frontend
console.log("Starting frontend...");
const frontend = runCommand("npm", ["run", "dev"], frontendPath, "frontend");

// Start backend
console.log("Starting backend...");
const backend = runCommand("npx", ["nodemon", "server"], backendPath, "backend");
