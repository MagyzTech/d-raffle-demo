import { useToken } from "../../../libs/common";

export default async (req, res) => {
  const {limit}= req.body
  if (req.method === "GET") {
    const url = `get/ticketLimited?limit=${limit}`;
    const apiRes = await useToken(req, res, url);

    const tickets = await apiRes.json();
    return res.status(200).json(tickets);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
