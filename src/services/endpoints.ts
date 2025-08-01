//auth endpoints
export const LOGIN = "/api/auth/login";
export const REGISTER = "/api/auth/register";
export const GETUSER = "/api/auth/get-user";
export const GOOGLE = "/api/auth/google";

//cv endpoints
export const GET_CVS = "/api/cv/get-resume";
export const GET_CV_BY_ID = (id: number | string) => `/api/cv/single?id=${id}`;

export const CREATE_CV = "/api/cv/";
export const UPDATE_CV = (id: number | string) => `/api/cv/${id}`;
export const DELETE_CV = (id: number | string) => `/api/cv/${id}`;
