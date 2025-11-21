import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
    TextField, Button, Box, Typography, Container, Paper
} from '@mui/material';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { createStudent, updateStudent } from '../services/api';

const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    age: Yup.number().required('Age is required').positive().integer(),
    grade: Yup.string().required('Grade is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
});

const StudentForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();
    const isEditMode = !!id;
    const existingStudent = location.state?.student || {
        name: '',
        age: '',
        grade: '',
        email: '',
    };

    const formik = useFormik({
        initialValues: existingStudent,
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                if (isEditMode) {
                    console.log(id)
                    await updateStudent(id, values);
                } else {
                    await createStudent(values);
                }
                navigate('/');
            } catch (error) {
                console.error("Error saving student:", error);
            }
        },
    });

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                    {isEditMode ? 'Edit Student' : 'Add Student'}
                </Typography>
                <form onSubmit={formik.handleSubmit}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            fullWidth
                            id="name"
                            name="name"
                            label="Name"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            error={formik.touched.name && Boolean(formik.errors.name)}
                            helperText={formik.touched.name && formik.errors.name}
                        />
                        <TextField
                            fullWidth
                            id="age"
                            name="age"
                            label="Age"
                            type="number"
                            value={formik.values.age}
                            onChange={formik.handleChange}
                            error={formik.touched.age && Boolean(formik.errors.age)}
                            helperText={formik.touched.age && formik.errors.age}
                        />
                        <TextField
                            fullWidth
                            id="grade"
                            name="grade"
                            label="Grade"
                            value={formik.values.grade}
                            onChange={formik.handleChange}
                            error={formik.touched.grade && Boolean(formik.errors.grade)}
                            helperText={formik.touched.grade && formik.errors.grade}
                        />
                        <TextField
                            fullWidth
                            id="email"
                            name="email"
                            label="Email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                        />
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                            <Button variant="outlined" onClick={() => navigate('/')}>
                                Cancel
                            </Button>
                            <Button color="primary" variant="contained" type="submit">
                                {isEditMode ? 'Update' : 'Create'}
                            </Button>
                        </Box>
                    </Box>
                </form>
            </Paper>
        </Container>
    );
};

export default StudentForm;
