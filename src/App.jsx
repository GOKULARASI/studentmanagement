import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiMoon, FiSun, FiLayout, FiUsers } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import Dashboard from './components/Dashboard';
import { getStudents, deleteStudent } from './services/apiService';
import './index.css';

function App() {
    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme === 'dark';
    });
    
    const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'students'
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [currentStudent, setCurrentStudent] = useState(null);

    // MUI Theme Configuration
    const theme = createTheme({
        palette: {
            mode: darkMode ? 'dark' : 'light',
            primary: {
                main: '#6366F1',
            },
            secondary: {
                main: '#8B5CF6',
            },
            background: {
                default: darkMode ? '#0f172a' : '#F8FAFC',
                paper: darkMode ? '#1e293b' : '#ffffff',
            },
        },
        typography: {
            fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        },
        components: {
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                    }
                }
            }
        }
    });

    useEffect(() => {
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [darkMode]);

    const fetchAllStudents = async () => {
        setLoading(true);
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (err) {
            toast.error('Unable to connect to the backend API.');
            // Keeping empty array instead of mock data as requested
            setStudents([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllStudents();
    }, []);

    const handleCreate = () => {
        setCurrentStudent(null);
        setIsFormOpen(true);
    };

    const handleEdit = (student) => {
        setCurrentStudent(student);
        setIsFormOpen(true);
    };

    const handleSave = () => {
        setIsFormOpen(false);
        fetchAllStudents();
    };

    const handleCancel = () => {
        setIsFormOpen(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Confirm deletion of this student record?')) {
            try {
                await deleteStudent(id);
                toast.success('Student record deleted successfully.');
                fetchAllStudents();
            } catch (err) {
                toast.error("Failed to delete student.");
            }
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <div className={`app-wrapper ${darkMode ? 'dark-theme' : 'light-theme'}`}>
                {/* Sidebar Navigation */}
                <aside className="sidebar">
                    <div className="sidebar-brand">
                        <div className="brand-logo">SM</div>
                        <h2>NexusEdu</h2>
                    </div>
                    
                    <nav className="sidebar-nav">
                        <button 
                            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                            onClick={() => { setActiveTab('dashboard'); setIsFormOpen(false); }}
                        >
                            <FiLayout className="nav-icon" /> Dashboard
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'students' ? 'active' : ''}`}
                            onClick={() => { setActiveTab('students'); }}
                        >
                            <FiUsers className="nav-icon" /> Directory
                        </button>
                    </nav>

                    <div className="theme-toggle-container">
                        <button 
                            className="theme-toggle-btn"
                            onClick={() => setDarkMode(!darkMode)}
                        >
                            {darkMode ? <><FiSun /> Light Mode</> : <><FiMoon /> Dark Mode</>}
                        </button>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="main-content-area">
                    <header className="top-header">
                        <div>
                            <h1 className="page-title">
                                {activeTab === 'dashboard' ? 'Overview Dashboard' : 'Student Directory'}
                            </h1>
                            <p className="page-subtitle">
                                {activeTab === 'dashboard' 
                                    ? 'Analytics and insights for your institution.' 
                                    : 'Manage and organize student records efficiently.'}
                            </p>
                        </div>
                        <div className="header-actions">
                            <div className="user-profile">
                                <div className="avatar-header">A</div>
                                <span>Admin User</span>
                            </div>
                        </div>
                    </header>

                    <div className="content-scroll-area">
                        {loading && activeTab === 'dashboard' ? (
                            <div className="global-loader">
                                <div className="spinner"></div>
                                <p>Syncing data...</p>
                            </div>
                        ) : (
                            <AnimatePresence mode="wait">
                                {activeTab === 'dashboard' && (
                                    <motion.div
                                        key="dashboard"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Dashboard students={students} />
                                    </motion.div>
                                )}

                                {activeTab === 'students' && (
                                    <motion.div
                                        key="students"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        className={`students-layout ${isFormOpen ? 'with-panel' : ''}`}
                                    >
                                        <div className="table-section">
                                            <StudentList 
                                                students={students}
                                                onEdit={handleEdit} 
                                                onDelete={handleDelete}
                                                onCreate={handleCreate} 
                                            />
                                        </div>
                                        
                                        <AnimatePresence>
                                            {isFormOpen && (
                                                <div className="form-section">
                                                    <StudentForm 
                                                        currentStudent={currentStudent}
                                                        onSave={handleSave}
                                                        onCancel={handleCancel}
                                                    />
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        )}
                    </div>
                </main>

                <ToastContainer 
                    position="bottom-right"
                    theme={darkMode ? 'dark' : 'light'}
                    autoClose={3000}
                />
            </div>
        </ThemeProvider>
    );
}

export default App;
