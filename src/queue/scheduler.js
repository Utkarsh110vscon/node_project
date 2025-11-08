import { matchQueue } from "./queue.js";

export async function scheduleRepeatingJob() {
  await matchQueue.add(
    "enqueue-matches",
    {},
    { 
      repeat: { every: 60 * 1000 },
      removeOnComplete: true
    }
  );

  console.log("⏱ Scheduled: enqueue matches every minute");
}
