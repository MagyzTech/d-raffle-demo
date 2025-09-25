import { useToken } from "../../../libs/common";

export default async (req, res) => {
  if (req.method === "GET") {
    const url = `get/investment/`;
    const apiRes = await useToken(req, res, url);

    const investment = await apiRes.json();
    return res.status(200).json(investment);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
