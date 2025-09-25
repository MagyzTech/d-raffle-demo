/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

module.exports = {
  reactStrictMode: true,
  images: {
    domains: ["localhost", "paymentgateway.interswitchgroup.com"],
  },
  env: {
    SERVER_HOST: isProd
      ? "https://server.d-raffles.com/api/v1/user/"
      : "http://localhost:7000/api/v1/user/",
    NEXT_URL: isProd
      ? "https://www.d-raffles.com/api"
      : "http://localhost:3000/api",
    PAYSTCK_KEY: process.env.PAYSTCK_KEY,
    PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY,
    INTERSWITCH_MARCHANT_CODE: "MX45823",
    INTERSWITCH_PAYMENT_ID: "Default_Payable_MX45823",
    facebookId: "373878590739321",
    googleClintID:
      "504719180750-d83pr0dek7pfcqv4cs7d1lgh2h24d94s.apps.googleusercontent.com",
    PLACES_API_KEY: "e3dd3591f9734c53a3c196140824ac71",
    YOUTUBE_CHANEL_APY_KEY: "AIzaSyDPOPXU6xo9aNmP61sCNIBW-J-psKZiD8s",
    YOUTUBE_CHANEL: "UCyQQb0DF7vzea8E-85bl34A",
    propertyId: "62f4db4837898912e9626b78",
    tawkId: "1ga67h5ar",
    TRACK_ID: "G-ZB3LC8CC60"
  },
  pageExtensions: ["mdx", "md", "jsx", "js", "tsx", "ts"],
};
