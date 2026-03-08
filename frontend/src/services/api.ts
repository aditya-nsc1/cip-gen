import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const createCIP = async (cipData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/cip`, cipData);
        return response.data;
    } catch (error) {
        throw new Error('Error creating Change Implementation Plan: ' + error.message);
    }
};

export const getCIP = async (cipId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/cip/${cipId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching Change Implementation Plan: ' + error.message);
    }
};

export const updateCIP = async (cipId, cipData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/cip/${cipId}`, cipData);
        return response.data;
    } catch (error) {
        throw new Error('Error updating Change Implementation Plan: ' + error.message);
    }
};

export const deleteCIP = async (cipId) => {
    try {
        await axios.delete(`${API_BASE_URL}/cip/${cipId}`);
    } catch (error) {
        throw new Error('Error deleting Change Implementation Plan: ' + error.message);
    }
};