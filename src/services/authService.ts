import requests from './httpServices';
import { GETUSER, GOOGLE, LOGIN, REGISTER } from './endpoints';

export interface LoginPayload {
    emailOrUsername: string;
    password: string;
}
export interface GooglePayload {
    token: string;
}

export interface RegisterPayload {
    username: string;
    email: string;
    contact: string;
    password: string;
}

export const login = async (payload: LoginPayload) => {
    return await requests.post(LOGIN, payload);
};
export const googleLogin = async (payload: GooglePayload) => {
    return await requests.post(GOOGLE, payload);
};

export const register = async (payload: RegisterPayload) => {
    return await requests.post(REGISTER, payload);
};
export const getUser = async () => {
    return await requests.get(GETUSER);
};
