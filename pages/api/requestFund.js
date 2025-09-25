import { usePostToken } from "../../libs/common";

export default async (req, res) => {
  if (req.method === "POST") {
    // destructure form inputs
    const { amount } = req.body;

    const url = `post/requestFund`;
    const body = {
      amount,
    };
    const apiRes = await usePostToken(req, res, url, body);
    const data = await apiRes.json();
    const success = await data.success;

    if (success) {
      res.status(200).json(data);
    } else {
      res.status(403).json(data);
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
