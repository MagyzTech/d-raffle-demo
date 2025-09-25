import { usePostToken } from "../../libs/common";

export default async (req, res) => {
  if (req.method === "POST") {
    // destructure form inputs
    const { amount } = req.body;

    const url = `post/referal/withdraw`;
    const body = {
      amount,
    };

    const apiRes = await usePostToken(req, res, url, body);
    const data = await apiRes.json();
    return res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
