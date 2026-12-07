
const Student = require('../models/Student');
const logger = require('../config/logger');

// Send activity to workspace
const sendActivity = (req, action, description) => {
    const activity = {
        action,
        description,
        userName: req.user?.name || 'Unknown User',
        userId: req.user?._id?.toString() || null,
        createdAt: new Date()
    };

    req.app.get('io')?.to('workspace').emit('activity:new', activity);

    logger.info(description, {
        action,
        userId: activity.userId,
        userName: activity.userName
    });
};

// Create Student
const createStudent = async (req, res, next) => {
    try {
        const student = await Student.create(req.body);

        sendActivity(
            req,
            'STUDENT_CREATED',
            `${req.user?.name || 'User'} added a new student`
        );

        res.status(201).json(student);
    } catch (error) {
        next(error);
    }
};

// Get All Students
const getStudents = async (req, res, next) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        next(error);
    }
};

// Get Single Student
const getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
};

// Update Student
const updateStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        sendActivity(
            req,
            'STUDENT_UPDATED',
            `${req.user?.name || 'User'} updated student details`
        );

        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
};

// Delete Student
const deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        sendActivity(
            req,
            'STUDENT_DELETED',
            `${req.user?.name || 'User'} deleted a student`
        );

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};
