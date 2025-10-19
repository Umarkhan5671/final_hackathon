// import jwt from "jsonwebtoken";
// import User from "../models/user.js";

// const authMiddleware = async (req, res, next) => {
//   try {
//     const header = req.headers.authorization;
//     if (!header) return res.status(401).json({ msg: "No token" });

//     const token = header.split(" ")[1]; // "Bearer token"
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     const user = await User.findById(decoded.id).select("-password");
//     if (!user) return res.status(401).json({ msg: "Invalid token" });

//     req.user = user; // Attach user to request
//     next();          // Proceed to next middleware/route
//   } catch (err) {
//     return res.status(401).json({ msg: "Auth failed" });
//   }
// };

// export default authMiddleware;


import jwt from "jsonwebtoken";

export default function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ msg: "No token provided" });

  const token = authHeader.split(" ")[1]; // Bearer <token>
  if (!token)
    return res.status(401).json({ msg: "Token missing" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id; // ✅ save user id in req.user
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}
