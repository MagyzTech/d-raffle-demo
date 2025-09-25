import Layout from "../../components/Layout";
import FadeIn from "react-fade-in";
import { Login } from "../../components/AuthModal";
const Register = () => {
  const title = "Login | D-Raffles";

  return (
    <>
      <div className="application">
        <div className="application h-screen overflow-y-scroll">
          <Layout title={title}>
            <div className="w-full flex justify-center text-slate-300 px-4 pb-3">
              <FadeIn>
                <div className="modal-wrapper">
                  <div className="modal-container">
                    <h2 className="font-bold text-black mb-7 text-[1.5rem]">
                      Welcome Back
                    </h2>
                    <Login />
                  </div>
                </div>
              </FadeIn>
            </div>
          </Layout>
        </div>
      </div>
    </>
  );
};

export default Register;
