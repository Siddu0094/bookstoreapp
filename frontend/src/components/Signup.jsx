import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data: ", data);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="modal modal-open border p-5 rounded-md">
        <div className="modal-box">
          <form onSubmit={handleSubmit(onSubmit)}>
            <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </Link>

            <h3 className="font-bold text-lg">Sign Up!</h3>

            {/* Name */}
            <div className="mt-4 space-y-2">
              <span>Name</span>
              <input
                {...register("name", { required: true })}
                className="w-80 px-3 mt-2 border rounded-md outline-none py-1"
                type="text"
                placeholder="Enter your Name"
              />
              {errors.name && <p className="text-red-500 text-sm">Name is required</p>}
            </div>

            {/* Email */}
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <input
                {...register("email", { required: true })}
                className="w-80 px-3 mt-2 border rounded-md outline-none py-1"
                type="email"
                placeholder="Enter your Email"
              />
              {errors.email && <p className="text-red-500 text-sm">Email is required</p>}
            </div>

            {/* Password */}
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <input
                {...register("password", { required: true })}
                className="w-80 px-3 mt-2 border rounded-md outline-none py-1"
                type="password"
                placeholder="Enter your password"
              />
              {errors.password && <p className="text-red-500 text-sm">Password is required</p>}
            </div>

            <div className="flex justify-around mt-4">
              <button className="bg-pink-500 text-white rounded-md cursor-pointer px-3 py-1 hover:bg-pink-700 duration-300">
                Signup
              </button>

              <p>
                Have account?
                <button
                  onClick={() => document.getElementById("my_modal_3").showModal()}
                  className="underline text-blue-500 cursor-pointer ml-1"
                  type="button"
                >
                  Login
                </button>
              </p>
            </div>
          </form>

          {/* Login Modal Component */}
          <Login />
        </div>
      </div>
    </div>
  );
};

export default Signup;
