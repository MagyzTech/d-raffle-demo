export default async (req, res) => {
  if (req.method === "GET") {
    try {
      const url = `get/winners/latest`;
      const apiRes = await fetch(`${process.env.SERVER_HOST}${url}`);
      const data = await apiRes.json();
      return res.status(200).json(data);
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: error.message });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};
