import { usePostToken } from "../../libs/common";

export default async (req, res) => {
  if (req.method === "POST") {

      const apiRes = await fetch(`${process.env.SERVER_HOST}post/invest`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        ...req.body
      }),
    });

    const data = await apiRes.json();
    res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
