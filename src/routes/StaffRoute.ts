import express from 'express';
import { StaffController } from '../controller/StaffController';

const Router=express.Router()

Router.get("/",StaffController.getStaff)
Router.get("/:id",StaffController.getStaffById)
Router.post("/",StaffController.createStaff)
Router.put("/:id",StaffController.updateStaff)
Router.delete("/:id",StaffController.deleteStaff)
Router.patch("/:id",StaffController.patchStaff)



export default Router;