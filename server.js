const express = require("express");
const axios = require("axios");
const client = require("./client");
const rateLimiter = require("./checkratelimit");
const runTransaction = require("./transaction");

const app = express();
const port = 9000;

// app.get("/", rateLimiter, async (req, res) => {
//   const cachedData = await client.get("todos");
//   if (cachedData) {
//     console.log("Cache hit");
//     return res.json(JSON.parse(cachedData));
//   }
//   console.log("Cache miss");
//   const { data } = await axios.get("https://jsonplaceholder.typicode.com/todos");
//   await client.set("todos", JSON.stringify(data));
//   await client.expire("todos", 30);
//   return res.json(data);
// });

app.get("/transaction", async (req, res) => {
  await runTransaction();
  return res.send("Transaction completed");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

