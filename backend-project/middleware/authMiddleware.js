export const protect = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Unauthorized - please login" });
  }
  next();
};

export const admin = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Unauthorized - please login" });
  }
  if (req.session.user.userRole !== "Admin") {
    return res.status(403).json({ message: "Forbidden - admin access required" });
  }
  next();
};
