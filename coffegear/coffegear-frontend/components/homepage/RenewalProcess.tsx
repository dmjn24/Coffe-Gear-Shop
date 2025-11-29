"use client";

import { FaCircleCheck } from "react-icons/fa6";
import { TbXboxXFilled } from "react-icons/tb";

const RenewalProcess = () => {
  return (
    <section className="renewal-process flex flex-col justify-center items-center text-center py-8 from-gray-50 via-white to-gray-50">
      <div className="w-full max-w-4xl px-6">
        <h3 className="text-3xl md:text-4xl font-bold uppercase text-gray-800 mb-4 tracking-wide">
          Our Renewal Process
        </h3>
        <p className="text-gray-600 mb-12 text-lg md:text-xl">
          We extend the machine's lifespan – we do more than simply fix what's
          broken.
        </p>

        <div className="card mb-4 flex flex-col md:flex-row items-center justify-between bg-white shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300 relative">
          <div className="check-mark mb-4 md:mb-0 md:mr-6 ">
            <FaCircleCheck className="text-green-600 text-5xl" />
          </div>

          <div className="content flex-1">
            <h4 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              Machine Case Cleaning & Evaluation
            </h4>
            <p className="text-gray-600">
              We deep clean the outside and case of the machine. We inspect
              boilers and pipes to ensure they're suitable to refurbish.
            </p>
          </div>

          <div className="x-mark mt-4 md:mt-0 md:ml-6">
            <TbXboxXFilled className="text-red-600 text-5xl" />
          </div>
        </div>

        <div className="card mb-4 flex flex-col md:flex-row items-center justify-between bg-white shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300 relative">
          <div className="check-mark mb-4 md:mb-0 md:mr-6 ">
            <FaCircleCheck className="text-green-600 text-5xl" />
          </div>

          <div className="content flex-1">
            <h4 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              Extend Lifespan
            </h4>
            <p className="text-gray-600">
              We preventatively replace parts based on the age of the machine.
              We do this based on the engineered lifespan of each component,
              even if the part is in perfect working condition.
            </p>
          </div>

          <div className="x-mark mt-4 md:mt-0 md:ml-6">
            <TbXboxXFilled className="text-red-600 text-5xl" />
          </div>
        </div>

        <div className="card mb-4 flex flex-col md:flex-row items-center justify-between bg-white shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300 relative">
          <div className="check-mark mb-4 md:mb-0 md:mr-6 ">
            <FaCircleCheck className="text-green-600 text-5xl" />
          </div>

          <div className="content flex-1">
            <h4 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              Internal Cleaning
            </h4>
            <p className="text-gray-600">
              We descale anything that touches your coffee with our
              environmentally-friendly and non-toxic descale agent. We deep
              clean steam boilers and steam pipes.
            </p>
          </div>

          <div className="x-mark mt-4 md:mt-0 md:ml-6">
            <TbXboxXFilled className="text-red-600 text-5xl" />
          </div>
        </div>

        <div className="card mb-4 flex flex-col md:flex-row items-center justify-between bg-white shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300 relative">
          <div className="check-mark mb-4 md:mb-0 md:mr-6 ">
            <FaCircleCheck className="text-green-600 text-5xl" />
          </div>

          <div className="content flex-1">
            <h4 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              Performance Validation
            </h4>
            <p className="text-gray-600">
              This includes running the machine for hours, electrical safety
              tests, testing thermal stability at the groups, group pressure
              tests, flow rate tests, etc.
            </p>
          </div>

          <div className="x-mark mt-4 md:mt-0 md:ml-6">
            <TbXboxXFilled className="text-red-600 text-5xl" />
          </div>
        </div>

        <div className="card mb-4 flex flex-col md:flex-row items-center justify-between bg-white shadow-xl rounded-2xl p-8 hover:scale-105 transition-transform duration-300 relative">
          <div className="check-mark mb-4 md:mb-0 md:mr-6 ">
            <FaCircleCheck className="text-green-600 text-5xl" />
          </div>

          <div className="content flex-1">
            <h4 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
              Same-as-new 1 year Parts Warranty
            </h4>
            <p className="text-gray-600">
              We offer the same warranty on our Renewed Used equipment as
              manufacturers do on brand new espresso machines! That's 4 times
              longer than anyone else!
            </p>
          </div>

          <div className="x-mark mt-4 md:mt-0 md:ml-6">
            <TbXboxXFilled className="text-red-600 text-5xl" />
          </div>
        </div>

        <div className="shop pt-5 w-full">
          <a
            href="/"
            type="button"
            className="inline-flex text-white w-2/6 justify-center items-center bg-[#c69c6d] border border-transparent rounded-lg uppercase font-semibold text-sm px-5 py-3 hover:scale-105 transition-transform duration-300 relative focus:outline-none"
          >
            shop
          </a>
        </div>
      </div>
    </section>
  );
};

export default RenewalProcess;
