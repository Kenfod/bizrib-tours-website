"use client";

import { useState } from "react";

function UpdateProfileForm({ children }) {
  const [count, setCount] = useState();

  // CHANGE
  const countryFlag = "pt.jpg";
  const nationality = "portugal";

  return (
    <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <img
            src={countryFlag}
            alt="Country flag"
            className="h-5 rounded-sm"
          />
        </div>

        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="passportNo">Passport number</label>
        <input
          name="passportNo"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
          Update profile
        </button>
      </div>
    </form>
  );
}

export default UpdateProfileForm;

// "use client";

// function UpdateProfileForm({ children }) {
//   return (
//     <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
//       <div className="space-y-2">
//         <label htmlFor="fullName">Full name</label>
//         <input
//           disabled
//           id="fullName"
//           className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
//         />
//       </div>

//       <div className="space-y-2">
//         <label htmlFor="email">Email address</label>
//         <input
//           disabled
//           id="email"
//           className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
//         />
//       </div>

//       <div className="space-y-2">
//         <div className="flex items-center justify-between">
//           <label htmlFor="nationality">Where are you from?</label>
//         </div>

//         {children}
//       </div>

//       <div className="space-y-2">
//         <label htmlFor="passportNo">Passport number</label>
//         <input
//           name="passportNo"
//           id="passportNo"
//           className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
//         />
//       </div>

//       <div className="flex justify-end items-center gap-6">
//         <button
//           type="submit"
//           className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
//         >
//           Update profile
//         </button>
//       </div>
//     </form>
//   );
// }

// export default UpdateProfileForm;
