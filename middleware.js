let callCount = 0;
const rateLimit = 5;

const rateLimitter = (req, res, next) => {
    callCount++;
    if (callCount === rateLimit) {
        return res.json({ success: false, message: 'Rate Limitter activated, Try again after sometimes' });
    } else {
        next();
    }
}

module.exports = { rateLimitter }