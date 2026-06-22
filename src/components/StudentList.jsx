import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, TablePagination, TextField, InputAdornment, IconButton, Tooltip 
} from '@mui/material';
import { FiSearch, FiEdit2, FiTrash2, FiUserPlus, FiEye } from 'react-icons/fi';

const MotionTableRow = motion(TableRow);

const StudentList = ({ students, onEdit, onDelete, onCreate }) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const getVal = (obj, key) => {
        const pascalKey = key.charAt(0).toUpperCase() + key.slice(1);
        return obj[key] !== undefined ? obj[key] : obj[pascalKey];
    };

    const filteredStudents = students.filter(student => {
        const sName = getVal(student, 'name') || '';
        const sAge = getVal(student, 'age') || '';
        const sDept = getVal(student, 'department') || '';
        const term = searchTerm.toLowerCase();

        return (
            String(sName).toLowerCase().includes(term) ||
            String(sAge).includes(term) ||
            String(sDept).toLowerCase().includes(term)
        );
    });

    // Pagination
    const displayedStudents = filteredStudents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="student-list-container"
        >
            <div className="table-toolbar">
                <div className="search-wrapper">
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Search students..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FiSearch color="var(--text-secondary)" />
                                </InputAdornment>
                            ),
                            className: 'search-input'
                        }}
                    />
                </div>
                <button className="btn-primary" onClick={onCreate}>
                    <FiUserPlus className="btn-icon" /> Add Student
                </button>
            </div>

            <TableContainer component={Paper} className="table-container-paper">
                <Table aria-label="student table">
                    <TableHead>
                        <TableRow>
                            <TableCell><strong>Name</strong></TableCell>
                            <TableCell align="center"><strong>Age</strong></TableCell>
                            <TableCell><strong>Department</strong></TableCell>
                            <TableCell align="right"><strong>Actions</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <AnimatePresence>
                            {displayedStudents.map((student, index) => {
                                const name = getVal(student, 'name') || '';
                                const age = getVal(student, 'age') || '';
                                const department = getVal(student, 'department') || '';
                                return (
                                    <MotionTableRow
                                        key={student.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.2, delay: index * 0.05 }}
                                        hover
                                        className="styled-table-row"
                                    >
                                        <TableCell component="th" scope="row">
                                            <div className="student-name-cell">
                                                <div className="avatar-small">{name.charAt(0).toUpperCase()}</div>
                                                <span>{name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell align="center">{age}</TableCell>
                                        <TableCell>
                                            <span className="dept-badge">{department}</span>
                                        </TableCell>
                                        <TableCell align="right">
                                            <div className="action-buttons-group">
                                                <Tooltip title="View Details">
                                                    <IconButton size="small" className="action-icon view">
                                                        <FiEye />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Edit Student">
                                                    <IconButton size="small" className="action-icon edit" onClick={() => onEdit(student)}>
                                                        <FiEdit2 />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Delete Student">
                                                    <IconButton size="small" className="action-icon delete" onClick={() => onDelete(student.id)}>
                                                        <FiTrash2 />
                                                    </IconButton>
                                                </Tooltip>
                                            </div>
                                        </TableCell>
                                    </MotionTableRow>
                                );
                            })}
                            {displayedStudents.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} align="center" style={{ padding: '3rem' }}>
                                        <div className="empty-state-text">No students found</div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </AnimatePresence>
                    </TableBody>
                </Table>
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={filteredStudents.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    className="pagination-controls"
                />
            </TableContainer>
        </motion.div>
    );
};

export default StudentList;
