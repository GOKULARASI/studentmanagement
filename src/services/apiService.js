import axios from 'axios';

const API_URL = 'https://localhost:7288/api/Student';

export const getStudents = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching students:", error);
        throw error;
    }
};

export const getStudent = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching student ${id}:`, error);
        throw error;
    }
};

export const createStudent = async (student) => {
    try {
        const response = await axios.post(API_URL, student);
        return response.data;
    } catch (error) {
        console.error("Error creating student:", error);
        throw error;
    }
};

export const updateStudent = async (id, student) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, student);
        return response.data;
    } catch (error) {
        console.error(`Error updating student ${id}:`, error);
        throw error;
    }
};

export const deleteStudent = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting student ${id}:`, error);
        throw error;
    }
};
