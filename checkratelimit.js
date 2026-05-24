const client = require("./client");

const WINDOW_TIME = 10; // seconds
const LIMIT = 5;

const rateLimiter = async (req, res, next) => {
    try {
        const userId = req.ip; // ya req.user.id (auth ke baad better)
        const key = `rate:${userId}`;

        let count = await client.incr(key);

        // first request → set expiry
        if (count === 1) {
            await client.expire(key, WINDOW_TIME);
        }

        // limit check
        if (count > LIMIT) {
            return res.status(429).json({
                message: "Too many requests 🚫 Please wait"
            });
        }

        console.log(`Rate limit count: ${count}`);
        next(); // allow request

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = rateLimiter;