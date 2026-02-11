
import { timingSafeEqual } from 'node:crypto';
import { Attendance } from '../entity/AttendanceTable';
import { AppDataSource } from '../utils/database';
import type {Request, Response} from 'express'

export class AttendanceController{
    static async getAttendance(_req:Request,res:Response){
        try{
            const attendanceRepository=AppDataSource.getRepository(Attendance)
            const AttendanceData=await attendanceRepository.find()

            return res.status(200).json({message:"Attendance data fetched",AttendanceData})
        }catch(error){
            return res.status(500).json({message:"Failed to fetch attendance"})
        }
    }

    static async getAttendanceById(req:Request,res:Response){
        try{
            const id=Number(req.params.id)
            const attendanceRepository=AppDataSource.getRepository(Attendance)
            const AttendanceData=await attendanceRepository.findOne({
                where:{id},
            })
            return res.status(200).json({message:"Attendance data fetched",AttendanceData})

        }catch(error){
            return res.status(500).json({message:"Failed to fetch attendance"})
        }
    }


    static async createAttendance(req:Request,res:Response){
        try{
            const{id,name,date,timings}=req.body;

            const attendance=new Attendance();
            attendance.id=id;
            attendance.name=name;
            attendance.date=date;
            attendance.timings=timings;

            const attendanceRepository=AppDataSource.getRepository(Attendance)
            const savedAttendance=await attendanceRepository.save(attendance)

            return res.status(201).json({message:"Attendance Created Successfully",attendance:savedAttendance})
        }catch(error){
           return res.status(500).json({message:"Failed to create attendance"})
        }
    }
    static async updateAttendance(req:Request,res:Response){
        try{
            const id=Number(req.params.id);
            const {name,date,timings}=req.body;
            const attendanceRepository=AppDataSource.getRepository(Attendance)
            const attendance=(await attendanceRepository.findOne({
                where:{id},
            }))!;

            attendance.id=id;
            attendance.name=name;
            attendance.date=date;
            attendance.timings=timings;
            await attendanceRepository.save(attendance)
            return res.status(201).json({message:"Upadated Attendance Successfully"})
        }catch(error){
             return res.status(500).json({message:"Failed to update attendance"})
        }
    }

    static async deleteAttendance(req:Request,res:Response){
        try{
        const id=Number(req.params.id);
        const attendanceRepository=AppDataSource.getRepository(Attendance);
        const attendance=(await attendanceRepository.findOne({
            where:{id},
        }))!;
        await attendanceRepository.remove(attendance);
        return res.status(200).json({message:"Attendance Deleted Successfully"})
    }catch(error){
         return res.status(500).json({message:"Failed to delete attendance"})
    }
}
static async patchAttendance(req:Request,res:Response){
    try{
        const id=Number(req.params.id);
        const attendanceRepository=AppDataSource.getRepository(Attendance);
        const attendance=await attendanceRepository.update(id,req.body)
        
        const updateAttendance=await attendanceRepository.findOne({
            where:{id},
        });
        return res.status(200).json({message:"Upadated Attendance Successfully"})
    }catch(error){
        return res.status(500).json({message:"Failed to delete attendance"})
    }
}
}