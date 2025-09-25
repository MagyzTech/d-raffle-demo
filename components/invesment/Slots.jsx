import React from "react";
import { Formik, Form, Field } from "formik";
import { useEffect, useState } from "react";
import LoadingButton from "../LoadingButton";
import { useAuthContext } from "../../context/AuthContext";
import { useMoney } from "../../libs/common";
import FadeIn from "react-fade-in";
const Slots = () => {
  const {
    _update_investment_slots,
    topUp,
    setTopUp,
    setStepFour,
    setStepFive,
  } = useAuthContext();
  const [loading, setLoading] = useState(false);
  function handleBack() {
     setStepFour(true);
    setStepFive(true);
    setTopUp(false);
  }

  const slots = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  const RadioItem = ({ number }) => {
    return (
      <label
        htmlFor={`slot${number}`}
        className="flex items-center space-x-4 text-sm font-semibold text-slate-700"
      >
        <Field type="radio" id={`slot${number}`} name="slots" value={number} />
        <p>
          {number} Slot{number !== "1" && "s"}
          <span className="text-slate-500"> - {useMoney(number * 50000)}</span>
        </p>
      </label>
    );
  };
  return (
    <div className="relative">
      <FadeIn>
        <div className="w-full min-h-full flex flex-col justify-center relative">
          <div className="p-[1rem] lg:p-[4rem] flex flex-col space-y-2 lg:space-y-4">
            <h4 className="mb-4 font-semibold text-lg text-slate-600">
              06. Select Slots
            </h4>
            <div className="bg-white rounded w-[700px] shadow max-w-full p-[2rem]">
              <Formik
                enableReinitialize
                initialValues={{
                  slots: "1",
                }}
                onSubmit={async (values) => {
                  setLoading(true);
                  const obj = {
                    slots: parseInt(values.slots),
                    amount: values.slots * 50000,
                  };
                  await _update_investment_slots(obj);
                  setLoading(false);
                }}
              >
                {(formik) => (
                  <Form>
                    <div>
                      <p>Select number of investment of slots</p>
                    </div>

                    <div className="flex flex-col space-y-4 my-5">
                      {slots.map((number) => (
                        <RadioItem key={number} number={number} />
                      ))}
                    </div>

                    <div className="my-5">
                      {loading ? (
                        <LoadingButton text="Saving Slots" width={true} />
                      ) : (
                        <div className="flex gap-x-3">
                          <button type="submit" className="btn btn-primary">
                            Save and make Payment of {""}
                            {useMoney(formik.values.slots * 50000)}
                          </button>
                          {topUp && (
                            <button
                              onClick={handleBack}
                              type="button"
                              className="btn bg-white border-2 border-slate-300 px-[2rem]"
                            >
                              Back
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

export default Slots;
