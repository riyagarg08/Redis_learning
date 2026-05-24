const client = require("./client");

async function runTransaction() {
    const multi = await client.multi();

    multi.set("counter", 100);
    multi.incr("counter");
    multi.decr("counter");

    const result = await multi.exec();
    console.log("result :", result);
}

module.exports = runTransaction;    