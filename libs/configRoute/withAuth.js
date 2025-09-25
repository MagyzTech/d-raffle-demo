import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function WithAuth(WrappedComponent) {
  return (props) => {
    const Router = useRouter();
    const [allow, setAllow] = useState(false);
    useEffect(() => {
      const accessToken = sessionStorage.getItem("user");
      if (accessToken) {
        setAllow(true);
      } else {
        setAllow(false);
        Router.replace("/");
      }
    }, []);
    if (allow) {
      return <WrappedComponent {...props} />;
    }
    return null;
  };
}
