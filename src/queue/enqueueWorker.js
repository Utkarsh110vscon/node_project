import { Worker } from "bullmq";
import { connection, matchQueue } from "./queue.js";
import MatchResult from "../models/matchresult.js";
import connectDB from "../db/connect.db.js";

// Connect to MongoDB when worker starts
let isConnected = false;

const worker = new Worker("matches", async (job) => {
  // Ensure MongoDB is connected before processing any job
  if (!isConnected) {
    await connectDB();
    isConnected = true;
  }

  if (job.name === 'enqueue-matches') {
    console.log("🔁 Running enqueue cycle...");
    
    try {
      const matches = await MatchResult.find();
      console.log(`Found ${matches.length} matches`);

      for (const match of matches) {
        await matchQueue.add("process-match", { 
          matchDetail: match 
        }, { 
          removeOnComplete: true 
        });

        console.log('inside loop queuing match in the queue')
      }

      console.log(`✅ Enqueued ${matches.length} matches for processing`);
    } catch (err) {
      console.error('Failed to process matches:', err);
      throw err; // Allows BullMQ to handle the failure
    }finally{

    }
  }
}, { 
  connection,
  concurrency: 1
});

worker.on('completed', job => {
  console.log(`✅ Enqueue job completed ${job.id}`);
});

worker.on('failed', (job, error) => {
  console.error(`❌ Enqueue job failed ${job?.id}:`, error.message);
});

// Handle worker errors (including connection issues)
worker.on('error', error => {
  console.error('Worker error on enqueue match:', error);
  // If MongoDB connection is lost, reset the connection flag
  if (error.name === 'MongoError') {
    isConnected = false;
  }
});

export default worker;