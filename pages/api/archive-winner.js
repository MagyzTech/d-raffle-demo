import { usePatchToken } from "../../libs/common";

export default async (req, res) => {
  if (req.method === "PATCH") {
    const url = "patch/winner/archive";
    const apiRes = await usePatchToken(req, res, url);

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
