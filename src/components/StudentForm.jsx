import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createStudent, updateStudent } from '../services/apiService';
import { FiSave, FiX, FiUser, FiBriefcase, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';

const StudentForm = ({ currentStudent, onSave, onCancel }) => {
    const [student, setStudent] = useState({
        name: '',
        age: '',
        department: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (currentStudent) {
            setStudent({
                id: currentStudent.id,
                name: currentStudent.name || currentStudent.Name || '',
                age: currentStudent.age || currentStudent.Age || '',
                department: currentStudent.department || currentStudent.Department || ''
            });
        }
    }, [currentStudent]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent((prev) => ({ 
            ...prev, 
            [name]: name === 'age' ? (value ? parseInt(value, 10) : '') : value 
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const payload = {
                id: student.id || 0,
                name: student.name,
                age: Number(student.age),
                department: student.department
            };

            if (student.id) {
                await updateStudent(student.id, payload);
                toast.success('Student updated successfully!');
            } else {
                await createStudent(payload);
                toast.success('New student added successfully!');
            }
            onSave();
            setStudent({ name: '', age: '', department: '' });
        } catch (err) {
            console.error(err);
            toast.error('Failed to save student. Please check the backend connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="form-wrapper-card"
        >
            <div className="form-card-header">
                <h3>{student.id ? 'Edit Student Details' : 'Onboard New Student'}</h3>
                <button type="button" className="close-btn-minimal" onClick={onCancel}>
                    <FiX size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="modern-form">
                <div className="input-group-modern">
                    <label htmlFor="name">Full Name</label>
                    <div className="input-with-icon">
                        <FiUser className="input-icon" />
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={student.name}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Eleanor Shellstrop"
                        />
                    </div>
                </div>

                <div className="input-group-modern">
                    <label htmlFor="age">Age</label>
                    <div className="input-with-icon">
                        <FiCalendar className="input-icon" />
                        <input
                            type="number"
                            id="age"
                            name="age"
                            value={student.age}
                            onChange={handleChange}
                            required
                            min="1"
                            max="120"
                            placeholder="e.g. 24"
                        />
                    </div>
                </div>

                <div className="input-group-modern">
                    <label htmlFor="department">Department</label>
                    <div className="input-with-icon">
                        <FiBriefcase className="input-icon" />
                        <input
                            type="text"
                            id="department"
                            name="department"
                            value={student.department}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Data Science"
                        />
                    </div>
                </div>

                <div className="form-actions-modern">
                    <button type="button" className="btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        <FiSave className="btn-icon" />
                        {loading ? 'Processing...' : 'Save Record'}
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default StudentForm;
