const express = require('express');
const { createClient } = require('redis');

const app = express();
const port = 3000;

const redisHost = process.env.REDIS_HOST || 'localhost';
const redisPort = process.env.REDIS_PORT || 6379;

const client = createClient({
  socket: { host: redisHost, port: Number(redisPort) }
});

client.on('error', (err) => console.error('Redis error:', err));

async function start() {
  await client.connect();
  console.log(`Connected to Redis at ${redisHost}:${redisPort}`);

  app.get('/', async (req, res) => {
    const visits = await client.incr('visits');
    res.send(`Visits: ${visits}\n`);
  });

  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

start();
