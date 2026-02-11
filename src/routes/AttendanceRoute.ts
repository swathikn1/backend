import express from "express";
import { AttendanceController } from "../controller/AttendanceController";

const Router=express.Router();

Router.get('/',AttendanceController.getAttendance)
Router.get('/:id',AttendanceController.getAttendanceById)
Router.post('/',AttendanceController.createAttendance)
Router.put('/:id',AttendanceController.updateAttendance)
Router.delete('/:id',AttendanceController.deleteAttendance)
Router.patch('/:id',AttendanceController.patchAttendance)

export default Router;