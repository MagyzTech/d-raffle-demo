import { usePatchToken } from "../../../libs/common";

export default async (req, res) => {
  if (req.method === "PATCH") {
    const url = `patch/investment/slots`;
    const body = {
      ...req.body,
    };
    const apiRes = await usePatchToken(req, res, url, body);
    const data = await apiRes.json();
    return res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["PATCH"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
