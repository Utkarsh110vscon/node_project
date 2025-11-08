import { Queue } from "bullmq";
import IORedis from "ioredis";
import { configDotenv } from "dotenv";

configDotenv();

// Prefer REDIS_URL from environment for security and flexibility
const redisUrl = process.env.REDIS_URL;

export const connection = new IORedis(redisUrl, {
  maxRetriesPerRequest: null,
  enableReadyCheck: false
});

// Single queue for both scheduling and processing
export const matchQueue = new Queue("matches", { connection });
