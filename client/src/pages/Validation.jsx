import React from "react";
import { useForm } from "react-hook-form";

const Validation = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  async function onSubmithandler(data) {
    // await setTimeout(()=> {}, 5000)
    await new Promise((resolve) => setTimeout(resolve, 5000))
    console.log("submitted the form", data);

  }
  ``;

  return (
    <div className="flex justify-center h-screen">
      <form
        onSubmit={handleSubmit(onSubmithandler)}
        className="w-1/2 space-y-6 bg-white p-8 rounded shadow"
      >
        <div>
          <label htmlFor="firstname" className="text-2xl block mb-2">
            First Name
          </label>
          <input
            {...register("firstname", {
              required: { value: true, message: "first name required" },
              minLength: { value: 4, message: "name atleased above 4" },
              maxLength: {value: 6, message: 'max length at most 6'},
            })}
            type="text"
            id="firstname"
            name="firstname"
            placeholder="First Name"
            className={`p-3 w-full border rounded outline-none ${errors.firstname ? 'border-b-2 border-red-700' : '' } `}
          />
          {errors.firstname && (
            <p className="text-red-500">{errors.firstname.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="lastname" className="text-2xl block mb-2">
            Last Name
          </label>
          <input
            {...register("lastname")}
            type="text"
            id="lastname"
            name="lastname"
            placeholder="Last Name"
            className="p-3 w-full border rounded outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-2xl block mb-2">
            Email
          </label>
          <input
            {...register("email" )}
            type="email"
            id="email"
            name="email"
            placeholder="Enter your Email"
            className={`p-3 w-full border rounded outline-none ${errors.email ? 'border-b-1 border-red-700' : '' } `}
          />
        </div>
        <div>
          <label htmlFor="password" className="text-2xl block mb-2">
            Password
          </label>
          <input
            {...register("password", {
              required: { value: true, message: "password required" },
              minLength: { value: 10, message: "name atleased above 10" },
              pattern: { value: /[A-Za-z]+$/i, message: 'one special character' }
             
            })}
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            className={`p-3 w-full border rounded outline-none ${errors.password ? 'border-b-2 border-red-700' : '' } `}
          />
           {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}

        </div>
        <div>
          <label htmlFor="confirmpassword" className="text-2xl block mb-2">
            Confirm Password
          </label>
          <input
            {...register("confirmpassword",  {
              required: { value: true, message: "failed required" },
              minLength: { value: 10, message: "name atleased above 10" },
             
            })}
            type="password"
            id="confirmpassword"
            name="confirmpassword"
            placeholder="Confirm Password"
            className="p-3 w-full border rounded"
          />

 {errors.confirmpassword && (
            <p className="text-red-500">{errors.confirmpassword.message}</p>
          )}


        </div>

<input type="submit"  value={isSubmitting ? 'Loading...' : 'Submit'} disabled={isSubmitting} className="bg-blue-950 text-3xl rexr-white rounded-md px-5 py-4 text-white hover:text-black hover:bg-white hover:border disabled:bg-gray-300 disabled:hover:none "></input>

     
      </form>
    </div>
  );
};

export default Validation;
