// import "nprogress/nprogress.css";
import "swiper/css";
import "swiper/css/pagination";
import dynamic from "next/dynamic";
import "../styles/globals.css";
import "../styles/style.css";
// import type { AppProps } from 'next/app'
import { Provider } from "react-redux";
import store from "../libs/store";
import Axios from "axios";
import { AuthProvider } from "../context/AuthContext";
import ReactGA from "react-ga4";

ReactGA.initialize(process.env.TRACK_ID);

Axios.defaults.baseURL = process.env.SERVER_HOST;
Axios.defaults.withCredentials = true;

// const TopProgressBar = dynamic(
//   () => {
//     return import("../components/TopProgress");
//   },

//   { ssr: false }
// );

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </Provider>
  );
}

// function MyApp({ Component, pageProps }) {
//   return (
//     <Provider store={store}>
//       <AuthProvider>
//         <TopProgressBar />
//         <Component {...pageProps} />
//       </AuthProvider>
//     </Provider>
//   );
// }

export default MyApp;
