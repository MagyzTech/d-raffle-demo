export default async (req, res) => {
  if (req.method === "GET") {
    const { number, code } = req.query;
    // making a post request to hit our backend api-endpoint
    const apiRes = await fetch(
      `${process.env.SERVER_HOST}get/getBankDetails?number=${number}&code=${code}`,
      {
        method: "GET",
        headers: {
          "Content-type": "application/json",
        },
      }
    );

    const data = await apiRes.json();

    return res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};
