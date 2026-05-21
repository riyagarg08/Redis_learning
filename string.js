const client = require("./client");

async function init() {
    await client.set("msg:5", "Hello, Redis!");
  const result =await client.get("msg:5");
  console.log(result);
}

init();