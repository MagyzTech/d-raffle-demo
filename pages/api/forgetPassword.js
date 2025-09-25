export default async (req, res) => {
  if (req.method === "POST") {
    const apiRes = await fetch(`${process.env.SERVER_HOST}post/forgetPassword`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({...req.body}),
    });

    const data = await apiRes.json();
    return res.status(200).json(data);
    
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

