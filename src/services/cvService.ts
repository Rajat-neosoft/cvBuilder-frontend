
import requests from './httpServices';
import { GET_CVS, GET_CV_BY_ID, CREATE_CV, UPDATE_CV, DELETE_CV } from './endpoints';

export const getCVs = async (id: number | string) => {
    return await requests.post(GET_CVS, { userId: id });
};

export const getCVById = async (id: number | string) => {
    return await requests.get(GET_CV_BY_ID(id));
};

export const createCV = async (cvData: Record<string, unknown>) => {
    return await requests.post(CREATE_CV, cvData);
};

export const updateCV = async (id: number | string, cvData: Record<string, unknown>) => {
    return await requests.put(UPDATE_CV(id), cvData);
};

export const deleteCV = async (id: number | string) => {
    return await requests.delete(DELETE_CV(id));
};
export const downloadCV = async (id: number | string) => {
    return await requests.post(`/api/download-cv`, {
        resumeId: id,
    });
}