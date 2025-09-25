import cookie from "cookie";

export default async (req, res) => {
  if (req.method === "POST") {
    res.setHeader(
      "Set-Cookie",
      cookie.serialize("notify", Boolean(true), {
        maxAge: 60 * 60 * 24,
        sameSite: "lax",
        path: "/",
      })
    );
    return res.status(200).json({});
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};
