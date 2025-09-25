import Image from "next/image";
import Link from "next/link";
import React from "react";
import { imageSize } from "../libs/common";

const NewFooter = () => {
  const year = new Date().getFullYear();
  return (
    <div className="bg-[#0f172a] py-4 z-20 relative">
      <div className="px-4 sm:px-0 sm:max-w-[95vw] mx-auto">
        <div className="md:grid grid-cols-4 gap-x-10 pb-4 mb-4 border-b border-slate-700 text-slate-200">
          <div className="sm:p-5">
            <div>
              <div className="relative w-[70px] md:w-[80px] h-[40px] md:h-[48px] overflow-hidden mb-2">
                <Image
                  alt="D-Raffles"
                  src="/images/logo.png"
                  fill
                  object-fit="cover"
                  sizes={imageSize({ sm: "70px", lg: "80px" })}
                />
              </div>
              <div>
                <p className="text-[12px] text-slate-300">
                  Copyright © {year} Huums and Life Gaming Ltd.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-5">
              <div className="mr-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 relative ">
                  <Image
                    alt="nlrc"
                    src="/nlrc.png"
                    fill
                    object-fit="cover"
                    sizes={imageSize({ sm: "40px", lg: "48px" })}
                  />
                </div>
              </div>

              <p className="text-[12px] text-slate-300">
                We are certified for operation in Nigeria by the.
                <a
                  href="https://nlrc-gov.ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 underline"
                >
                  {""} National Lottery Regulatory Commission
                </a>{" "}
                with the registration number:{" "}
                <span className="font-semibold text-[16px] text-white">
                  00000822
                </span>
              </p>
            </div>
          </div>
          <div className="sm:p-5 mt-4 lg:mt-0">
            <p className="text-white  text-md mb-4">Customer support:</p>
            <div className="space-y-2 text-slate-300">
              <h3 className="text-pink-600 text-[18px]">
                <a href="tel:+234 904 9004 943">+234 904 9004 943</a>
              </h3>
              <p className="text-sm">
                Monday to Friday - 9 AM till 5PM
                <span className="block text-xs">
                  Weekends including public holidays - 10 AM till 3PM
                </span>
              </p>
              <h3 className="text-pink-600 text-[18px">
                <a href="mailto:+info@d-raffles.com">info@d-raffles.com</a>
              </h3>
            </div>
          </div>
          <div className="sm:p-5">
            <div className="space-y-5">
              <div className="mt-5 sm:mt-0">
                <p className="text-slate-400 text-sm mb-3">Helpful Links</p>
                <div className="flex flex-col  gap-y-3">
                  <Link
                    href="/terms"
                    className="hover:text-gray-300 transition-all ease-in text-[12px]"
                  >
                    Terms of Sevices
                  </Link>
                  <Link
                    href="/privacy"
                    className="hover:text-gray-300 transition-all ease-in text-[12px]"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/faq"
                    className="hover:text-gray-300 transition-all ease-in text-[12px]"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/videos"
                    className="hover:text-gray-300 transition-all ease-in text-[12px]"
                  >
                    Videos
                  </Link>
                  <Link
                    href="/support"
                    className="hover:text-gray-300 transition-all ease-in text-[12px]"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
              <div>
                <div className="flex flex-col  gap-y-3">
                  <p className="text-slate-400 text-sm ">Join Us</p>
                  <a
                    href="https://partners.d-raffles.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-300 transition-all ease-in text-sm flex items-center gap-x-4"
                  >
                    <span>Become a Partner</span>
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-300 transition-all ease-in text-sm flex items-center gap-x-4"
                  >
                    <span>Become an Agent</span>
                    <span className="rounded-sm bg-amber-600 text-white px-1 text-xs font-semibold flex  items-center justify-center h-5">
                      Coming Soon
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="sm:p-5 mt-4 lg:mt-0">
            <p className="text-slate-400 text-sm mb-3">Stay Updated</p>
            <div className="flex flex-col gap-y-2 lg:gap-4 mb-2">
              <a
                href="https://web.facebook.com/D-Raffle-100147079153538/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-all ease-in text-sm flex items-center"
              >
                <svg
                  className="mr-2 fill-blue-500 w-[16px] h-[16px]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="25.929"
                  height="25.772"
                  viewBox="0 0 25.929 25.772"
                >
                  <path
                    d="M26.492,13.527A12.965,12.965,0,1,0,11.5,26.335v-9.06H8.208V13.527H11.5V10.671c0-3.249,1.934-5.044,4.9-5.044a19.952,19.952,0,0,1,2.9.253V9.069H17.665a1.874,1.874,0,0,0-2.113,2.025v2.433h3.6l-.575,3.748H15.553v9.06A12.969,12.969,0,0,0,26.492,13.527Z"
                    transform="translate(-0.563 -0.563)"
                  />
                </svg>

                <span>Facebook</span>
              </a>
              <a
                href="https://www.twitter.com/draffle01"
                target="_blank"
                className="hover:text-gray-300 transition-all ease-in text-sm flex items-center"
              >
                <svg
                  className="mr-2 fill-[#3682CC] w-[16px] h-[16px]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="25.929"
                  height="24"
                  viewBox="0 0 25.929 24"
                >
                  <path
                    d="M23.264,9.362c.016.262.016.525.016.788,0,8.006-5.347,17.231-15.12,17.231A13.716,13.716,0,0,1,0,24.662a9.66,9.66,0,0,0,1.283.075,9.847,9.847,0,0,0,6.6-2.587,5.462,5.462,0,0,1-4.969-4.2,5.9,5.9,0,0,0,1,.094,4.974,4.974,0,0,0,1.4-.206,5.916,5.916,0,0,1-4.261-5.944v-.075a4.868,4.868,0,0,0,2.4.769A6.311,6.311,0,0,1,1.086,7.543,6.664,6.664,0,0,1,1.81,4.487a14.587,14.587,0,0,0,10.957,6.338,7.756,7.756,0,0,1-.132-1.387C12.636,6.1,15,3.381,17.95,3.381a5.023,5.023,0,0,1,3.883,1.913,9.721,9.721,0,0,0,3.373-1.463,5.964,5.964,0,0,1-2.336,3.337,9.646,9.646,0,0,0,3.06-.937,12.422,12.422,0,0,1-2.665,3.131Z"
                    transform="translate(0 -3.381)"
                  />
                </svg>

                <span> Twiiter</span>
              </a>
              <a
                href="https://www.instagram.com/draffle01"
                target="_blank"
                className="hover:text-gray-300 transition-all ease-in text-sm flex items-center"
              >
                <svg
                  className="mr-2 fill-pink-500 w-[16px] h-[16px]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24.005"
                  height="24"
                  viewBox="0 0 24.005 24"
                >
                  <path
                    d="M12,8.084a6.153,6.153,0,1,0,6.153,6.153A6.144,6.144,0,0,0,12,8.084Zm0,10.154a4,4,0,1,1,4-4,4.008,4.008,0,0,1-4,4ZM19.84,7.833A1.435,1.435,0,1,1,18.405,6.4,1.432,1.432,0,0,1,19.84,7.833Zm4.075,1.457a7.1,7.1,0,0,0-1.939-5.029,7.149,7.149,0,0,0-5.029-1.939c-1.981-.112-7.921-.112-9.9,0A7.139,7.139,0,0,0,2.018,4.255,7.126,7.126,0,0,0,.079,9.284c-.112,1.981-.112,7.921,0,9.9a7.1,7.1,0,0,0,1.939,5.029,7.158,7.158,0,0,0,5.029,1.939c1.981.112,7.921.112,9.9,0a7.1,7.1,0,0,0,5.029-1.939,7.149,7.149,0,0,0,1.939-5.029c.112-1.981.112-7.915,0-9.9Zm-2.56,12.023a4.05,4.05,0,0,1-2.281,2.281c-1.58.627-5.329.482-7.074.482s-5.5.139-7.074-.482a4.05,4.05,0,0,1-2.281-2.281c-.627-1.58-.482-5.329-.482-7.074s-.139-5.5.482-7.074A4.05,4.05,0,0,1,4.926,4.882C6.506,4.255,10.254,4.4,12,4.4s5.5-.139,7.074.482a4.05,4.05,0,0,1,2.281,2.281c.627,1.58.482,5.329.482,7.074S21.983,19.738,21.356,21.312Z"
                    transform="translate(0.005 -2.238)"
                  />
                </svg>

                <span> Instagram</span>
              </a>

              <a
                href="https://www.youtube.com/channel/UCyQQb0DF7vzea8E-85bl34A"
                target="_blank"
                className="hover:text-gray-300 transition-all ease-in text-sm flex items-center"
              >
                <img src="/youtube.svg" alt="Youtube" className="mr-2 w-[16px] h-[16px]" />

                <span>Youtube</span>
              </a>
            </div>
          </div>
        </div>
        <div>
          <div className="flex flex-wrap justify-between items-center">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2">
              <div className="lg:mt-7 md:mt-0 flex items-center gap-x-2 flex-wrap md:flex-nowrap">
                <div className="flex items-center">
                  {/* play store button */}
                  <a
                    href="https://play.google.com/store/apps/details?id=drafflesAppdd_raffles.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-[80px] sm:h-[120px] w-[80px] sm:w-[120px] relative overflow-hidden"
                  >
                    <Image
                      src="/playstore.png"
                      alt="google play"
                      fill
                      object-fit="contain"
                      sizes={imageSize({ sm: "80px", lg: "120px" })}
                    />
                  </a>
                  {/* app store button */}
                  {/* <a
                    href="https://d-raffles.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-[80px] sm:h-[120px] w-[80px] sm:w-[120px]  relative overflow-hidden"
                  >
                    <Image
                      src="/appstore.png"
                      alt="app store"
                      fill
                      object-fit="contain"
                      sizes="(max-width: 768px) 80px, 120px"
                    />
                  </a> */}
                </div>
                {/* <p className="flex gap-x-2 items-center text-slate-400 text-sm font-thin">
                  <span>Easeir to access on the app.</span>
                  <span className="rounded-sm bg-amber-600 text-white px-1 text-xs font-semibold flex  items-center justify-center h-5">
                    Coming Soon
                  </span>
                </p> */}
              </div>
            </div>
            <div className="flex items-center gap-x-2 flex-wrap md:flex-nowrap">
              {/* 18+ png image from / */}
              <p className="text-slate-300 text-sm">Play Responsibly</p>
              <div className="relative w-[30px] lg:w-[50px] h-[30px] sm:h-[50px] overflow-hidden">
                <Image
                  src="/age-limit.png"
                  alt="18+"
                  fill
                  object-fit="contain"
                   sizes={imageSize({ sm: "50px", lg: "50px" })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewFooter;
