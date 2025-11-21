import React, { useEffect, useState } from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    Button, IconButton, Typography, Box, Container
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { getStudents, deleteStudent } from '../services/api';
import { useNavigate } from 'react-router-dom';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        try {
            const response = await getStudents();
            console.log(response)
            setStudents(response.data.data);
        } catch (error) {
            console.error("Error loading students:", error);
        }
    };

    const handleDelete = async (event) => {
        console.log(event)
        if (window.confirm("Are you sure you want to delete this student?")) {
            try {
                await deleteStudent(event._id);
                loadStudents();
            } catch (error) {
                console.error("Error deleting student:", error);
            }
        }
    };

    return (
        <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', my: 4 }}>
                <Typography variant="h4" component="h1">
                    Student List
                </Typography>
                <Button variant="contained" color="primary" onClick={() => navigate('/add')}>
                    Add Student
                </Button>
            </Box>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell align="right">Age</TableCell>
                            <TableCell align="right">Grade</TableCell>
                            <TableCell align="right">Email</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {students.map((student) => (
                            <TableRow
                                key={student.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {student.name}
                                </TableCell>
                                <TableCell align="right">{student.age}</TableCell>
                                <TableCell align="right">{student.grade}</TableCell>
                                <TableCell align="right">{student.email}</TableCell>
                                <TableCell align="center">
                                    <IconButton
                                        color="primary"
                                        aria-label="edit"
                                        onClick={() => navigate(`/edit/${student._id}`, { state: { student } })}
                                    >
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton
                                        color="error"
                                        aria-label="delete"
                                        onClick={() => handleDelete(student)}
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default StudentList;
