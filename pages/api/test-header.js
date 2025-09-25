export default async (req, res) => {
  if (req.method === "POST") {
    return res.status(200).json("ok");
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};
