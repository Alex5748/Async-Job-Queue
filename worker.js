const { Worker } = require("bullmq");
const dotenv = require("dotenv");
const IORedis = require("ioredis");

dotenv.config()

// Redis connection
const connection = new IORedis({
  host: process.env.Host,
    port: Number(process.env.RedisPort),
   maxRetriesPerRequest: null,
});

// Fake email sender
const sendEmail = () =>
  new Promise((resolve) => setTimeout(resolve, 5 * 1000));

// Worker
const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log(`job received: ${job.id}`);
    console.log(`Sending email to: ${job.data.email}`);

    await sendEmail();

    console.log("Email sent Successfully!");
  },
  { connection }
);

// Optional events 
worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});
