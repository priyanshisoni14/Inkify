import jwt from "jsonwebtoken";

const authprotect = (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token) {
      return res.status(403).json({ message: "Not Authorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_USER_SECRET);

    req.user = { id: decoded.id };

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    res.status(403).json({ message: "Invalid Token" });
  }
};

export default authprotect;
