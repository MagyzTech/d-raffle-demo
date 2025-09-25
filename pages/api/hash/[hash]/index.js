import { useToken } from "../../../../libs/common";

export default async (req, res) => {
  if (req.method === "GET") {
    const { hash } = req.query;
    const url = `get/wallet_address/${hash}`;
    const apiRes = await useToken(req, res, url);

    const user = await apiRes.json();
    const success = await user.success;

    if (success) {
      res.status(200).json(user);
    } else {
      res.status(403).json(user);
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
