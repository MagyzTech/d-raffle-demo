import Axios from "axios";
import cookie from "cookie";

export default async (req, res) => {
  if (req.method === "POST") {
    // destructure form inputs
    const { email, phone, username, password, avatar, referral, url } = req.body;

    // making a post request to hit our backend api-endpoint
    const apiRes = await fetch(`${process.env.SERVER_HOST}post/register_v2`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        referral: referral,
      },

      body: JSON.stringify({
        email,
        phone,
        username,
        password,
        avatar,
        url,
      }),
    });

    const data = await apiRes.json();
    const success = await data.success;

    if (success) {
      // @todo: set cookie
      res.setHeader(
        "Set-Cookie",
        cookie.serialize("token", String(data.token), {
          httpOnly: true,
          secure: process.env.NODE_ENV !== "development",
          maxAge: 60 * 60 * 24 * 7,
          sameSite: "lax",
          path: "/",
        })
      );

      res.status(200).json(data);
    } else {
      res.status(400).json(data);
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};
