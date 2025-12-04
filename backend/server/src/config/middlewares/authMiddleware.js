// middleware parte da autenticação de JWT - [Heloysa]
import jwt from "jsonwebtoken";

const SECRET = "MINHA_CHAVE_SECRETA_123";

export function autenticar(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ msg: "Token não enviado" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET, (err, usuario) => {
    if (err) return res.status(403).json({ msg: "Token inválido" });

    req.usuario = usuario;
    next();
  });
}
