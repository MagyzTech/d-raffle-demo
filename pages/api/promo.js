import { usePostToken } from "../../libs/common";

export default async (req, res) => {
  if (req.method === "POST") {
    const url = `post/usePromo`;

    const body = { ...req.body };
    const apiRes = await usePostToken(req, res, url, body);

    const response = await apiRes.json();
    res.status(200).json(response);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
