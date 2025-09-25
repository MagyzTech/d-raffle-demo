import { usePatchToken } from "../../libs/common";

export default async (req, res) => {
  if (req.method === "PATCH") {
    // destructure form inputs 
    const { oldPassword,newPassword } = req.body;

    const url = `patch/changePassword`;
    const body = {
      oldPassword,
      newPassword,
    };

    const apiRes = await usePatchToken(req, res, url, body);
    const data = await apiRes.json();
    return res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
