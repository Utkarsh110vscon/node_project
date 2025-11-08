import { scheduleRepeatingJob } from "./queue/scheduler.js";
import './queue/startWorkers.js' // Starts workers

async function startServer() {
  await scheduleRepeatingJob();
  console.log("🚀 Scheduler running & workers started");
}

startServer();
