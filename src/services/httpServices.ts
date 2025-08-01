import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'https://cvbuilder-backend-38ji.onrender.com';

const instance = axios.create({
    baseURL: `${API_BASE_URL}`,
    timeout: 120000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

instance.interceptors.request.use(function (config) {
    let authToken;
    const cookieArray = document.cookie.split(";");

    for (let i = 0; i < cookieArray.length; i++) {
        const cookie = cookieArray[i].trim();
        if (cookie.startsWith("authToken=")) {
            authToken = cookie.substring("authToken=".length);
            break;
        }
    }

    return {
        ...config,
        headers: {
            ...config.headers,
            authorization: authToken ? `Bearer ${authToken}` : null,
        },
    };
});


const requests = {
    get: (url) => instance.get(url).then((res) => res.data).catch(err => { return err.response ? err.response.data : err; }),
    post: (url, body) => instance.post(url, body).then((res) => res.data).catch(err => { return err.response ? err.response.data : err; }),
    put: (url, body) => instance.put(url, body).then((res) => res.data).catch(err => { return err.response ? err.response.data : err; }),
    delete: (url) => instance.delete(url).then((res) => res.data).catch(err => { return err.response ? err.response.data : err; }),
};

export default requests;
