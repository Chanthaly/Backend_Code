import jwt from "jsonwebtoken";

const PUBLIC_KEY = `-----IIEowIBAAKCAQEA12`;

export const verifyJWT = (req, res, next) => {
  const auth_key = req?.headers?.authorization;

  if (!auth_key || !auth_key?.startsWith("Bearer ")) {
    console.log("unauthorized => ", req?.headers);
    return res.status(401).json({ resultCode: 401, message: "Unauthorized" });
  }

  //Bearer sldfslkdfjlsdfklds

  const token = auth_key?.split(" ")[1];

  jwt?.verify(
    token,
    PUBLIC_KEY,
    {
      algorithms: "HS256",
    },
    (err, plainCode) => {
      if (err) {
        if (err?.name === "TokenExpiredError") {
          console.log(`token is expired`);
          return res
            .status(401)
            .json({ resultCode: 401, message: "Token is expired" });
        } else {
          console.log(`${req?.headers}\t Forbidden on jwt decode error`);
          return res
            .status(403)
            .json({ resultCode: 403, message: "Forbidden" });
        }
      }

      req.id = plainCode?.id;
      req.username = plainCode?.username;
      req.role = plainCode?.role;

      next();
    }
  );
};