const fetchApi = async (body, url, method, token) => {
  if (method === "POST" || method === "PATCH") {
    // making a post request to hit our backend api-endpoint
    try {
      const apiRes = await fetch(`${process.env.SERVER_HOST}${url}`, {
        method: method,
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token || ""}`,
          access_token: token || "",
        },

        body: JSON.stringify({
          ...body,
        }),
      });

      const data = await apiRes.json();
      return data;
    } catch (error) {
      return error;
    }
  } else {
    // making a post request to hit our backend api-endpoint
    try {
      const apiRes = await fetch(`${process.env.SERVER_HOST}${url}`, {
        method: method,
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
          access_token: token || "",
        },
      });

      const data = await apiRes.json();
      return data;
    } catch (error) {
      return error;
    }
  }
};

export default fetchApi;
