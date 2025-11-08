import { Worker } from "bullmq";
import { connection } from "./queue.js";

const worker = new Worker("matches", async (job) => {
  if (job.name === 'process-match') {
    const { matchDetail } = job.data;
    console.log(`⚽ Processing match ${matchDetail._id}`);
    
    try {
      // Add your match processing logic here
      console.log('Match details:', matchDetail);
      
      // Simulate some processing time
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (err) {
      console.error(`Failed to process match ${matchDetail._id}:`, err);
      throw err; // Allows BullMQ to handle the failure
    }
  }
}, {
  connection,
  concurrency: 2
});

worker.on('completed', job => {
  console.log(`✅ Match processed ${job.id}`);
});

worker.on('error', error => {
  console.error('Worker error on process match:', error);
});

worker.on('failed', (job, error) => {
  console.error(`❌ Match processing failed ${job?.id}:`, error.message);
});

export default worker;
