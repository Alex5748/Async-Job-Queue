const { Queue } = require("bullmq")
const dotenv = require('dotenv')

dotenv.config()




const notificationQueue = new Queue("email-queue", {
    connection: {
        host: process.env.Host,
        port: process.env.RedisPort,
        maxRetriesPerRequest: null,
        
    }
})

async function init() {
    const res = await notificationQueue.add("email to alex", {
        email: "test@gmail.com",
        subject: "Welcome message",
        body: " hey alex You are Welcome"
    });
    console.log("job added to queue", res.id)
}

init()