import cookie from "cookie";

export default async function (req, res) {
  if (req.method === "POST") {
    // destroy cookie
    res.setHeader(
      "Set-Cookie",
      cookie.serialize("token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        maxAge: new Date(0),
        sameSite: "lax",
        path: "/",
      })
    );
    res.status(200).json({ message: "successful" });
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
}
