import { commonApi } from "./commonApi";
import { serverURL } from "./serverUrl";

// User Registration
export const userRegister = async (reqBody) => {
  return await commonApi("POST", `${serverURL}/user/register`, reqBody, {"Content-Type":"application/json"});
};

// User Login
export const userLogin = async (reqBody) => {
  return await commonApi("POST", `${serverURL}/user/login`, reqBody, {"Content-Type":"application/json"});
};


// export const userRegister = async (reqBody) => {
//   console.log("API CALLED: REGISTER", reqBody); // 👈 ADD
//   return await commonApi(
//     "POST",
//     `${serverURL}/api/user/register`,
//     reqBody,
//     ""
//   );
// };
