export default async (req, res) => {
  if (req.method === "PATCH") {
    // destructure form inputs
    const { password, token } = req.body;

    const apiRes = await fetch(
      `${process.env.SERVER_HOST}patch/resetPassword`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          access_token: token,
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          password: password,
        }),
      }
    );

    const data = await apiRes.json();
    return res.status(200).json(data);
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ mesage: `Method ${req.method} not allowed` });
  }
};

// export default user;
