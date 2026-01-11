const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
    console.log("About to call next from Protect...");
next();
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.adminId = decoded.id;
            console.log("About to call next from Protect...");
    next();
            
        } catch (error) {
            res.status(401).json({ success: false, message: 'Not authorized' });
  
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" }); 
    }
};

module.exports = { protect };