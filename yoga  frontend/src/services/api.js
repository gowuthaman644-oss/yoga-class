const BASE_URL = 'http://localhost:8080/api';

const getHeaders = () => {
    const token = localStorage.getItem('nebula-token');
    const headers = {
        'Content-Type': 'application/json',
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

export const api = {
    get: async (endpoint) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            headers: getHeaders(),
        });
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('nebula-token');
            window.location.href = '/login';
            throw new Error('Unauthorized');
        }
        if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
        return res.json();
    },

    post: async (endpoint, data) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('nebula-token');
            window.location.href = '/login';
            throw new Error('Unauthorized');
        }
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || `API Error: ${res.statusText}`);
        }
        return res.json();
    },

    put: async (endpoint, data) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data),
        });
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('nebula-token');
            window.location.href = '/login';
            throw new Error('Unauthorized');
        }
        if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
        return res.json();
    },

    delete: async (endpoint) => {
        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'DELETE',
            headers: getHeaders(),
        });
        if (res.status === 401 || res.status === 403) {
            localStorage.removeItem('nebula-token');
            window.location.href = '/login';
            throw new Error('Unauthorized');
        }
        if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
        if (res.status === 204) return null;
        return res.json().catch(() => null);
    },
};
