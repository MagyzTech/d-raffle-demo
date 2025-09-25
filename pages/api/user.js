import { useToken } from "./../../libs/common";

export default async (req, res) => {
  if (req.method === "GET") {
    const url = "get/verifyToken";
    const apiRes = await useToken(req, res, url);
    if (apiRes) {
      const user = await apiRes?.json();
      const success = await user?.success;
      if (success) {
        return res.status(200).json(user);
      } else {
        return res.status(403).json(user);
      }
    }
    return;
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
