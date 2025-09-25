import { usePostToken } from "../../../libs/common";

export default async (req, res) => {
  if (req.method === "POST") {
    const url = `post/create-visual-account`;
    const body = {
      ...req.body,
    };
    const apiRes = await usePostToken(req, res, url, body);
    const data = await apiRes.json();
    res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
