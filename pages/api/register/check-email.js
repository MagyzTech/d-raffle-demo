export default async (req, res) => {
  if (req.method === "POST") {
    const { email } = req.body;
    // making a post request to hit our backend api-endpoint
    const apiRes = await fetch(`${process.env.SERVER_HOST}post/checkEmail`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        email,
      }),
    });

    const data = await apiRes.json();

    return res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};
