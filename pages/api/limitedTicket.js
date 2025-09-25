import { useQuery } from "../../libs/common";

export default async (req, res) => {
  const {options} = req.body;
    const apiRes = await useQuery(req, res, options);

    const result = apiRes.data;

    if (result?.success) {
      res.status(200).json(result);
    } else {
      res.status(403).json(result?.message);
    }
};

// export default user;
