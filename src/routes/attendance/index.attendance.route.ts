import express from 'express';

import fingerPrintRoutes from '../attendance/fingerPrint.route';
import { 
    getAttendanceStats, 
    getEmployeeAttendanceSummary,
    getFingerprintAttendance,
    getDeviceAttendance
} from '../../controllers/Attendace/fingerPrintAttendance.controller';
import attendanceRoutes from './salesPerson.route';
import usersRoutes from './user.routes';
import { requireAuth } from '../../controllers/configuration/login/requireAuth';
const router = express.Router();


router.use('/fingerPrint', requireAuth, fingerPrintRoutes);
router.use('/fingerprint', requireAuth, fingerPrintRoutes);
router.use('/salesperson', requireAuth, attendanceRoutes);
router.use('/users', requireAuth, usersRoutes);

// Direct alias routes under /api/attendance to match frontend requests
router.get('/stats', requireAuth, getAttendanceStats);
router.get('/stats/', requireAuth, getAttendanceStats);
router.get('/summary', requireAuth, getEmployeeAttendanceSummary);
router.get('/summary/', requireAuth, getEmployeeAttendanceSummary);
router.get('/punch-details', requireAuth, getFingerprintAttendance);
router.get('/punch-details/', requireAuth, getFingerprintAttendance);
router.get('/devices/dropdown', requireAuth, getDeviceAttendance);
router.get('/devices/dropdown/', requireAuth, getDeviceAttendance);




export default router;