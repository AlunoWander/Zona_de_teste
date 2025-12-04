module.exports = {
  secret: process.env.JWT_SECRET || "segredo_super_seguro",
  expiresIn: "1d"
};
export const JWT_SECRET = "super-secret-key";