const env = import.meta.env.MODE || 'prod';
const EnvConfig = {
    development: {
        baseApi: '/api',
        mockApi: 'https://mockapi-dev.example.com',
    },
    prod: {
        baseApi: 'https://api.example.com',
        mockApi: 'https://mockapi.example.com',
    },
    test: {
        baseApi: 'https://api-test.example.com',
        mockApi: 'https://mockapi-test.example.com',
    },
};

export default {
    env,
    mock: false, // 是否开启mock
    ...EnvConfig[env],
};