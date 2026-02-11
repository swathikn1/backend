import type { Request, Response } from "express";
import { AppDataSource } from "../utils/database";
import { Staff } from "../entity/StaffTable";

export class StaffController{
    static async getStaff(_req:Request,res:Response){
        try{
            const staffRepository=AppDataSource.getRepository(Staff);
            const staffData=await staffRepository.find();

            return res.status(200).json({message:"Staff data fetched",staff:staffData});
        }catch(error){
            return res.status(500).json({message:"failed to fetch staff data"})
        }
    }

    static async getStaffById(req:Request,res:Response){
        try{
            const id=Number(req.params.id)
            const staffRepository=AppDataSource.getRepository(Staff);
            const staffData=await staffRepository.findOne({
                where:{id},
            })
            return res.status(200).json({message:"Staff data fetched",staff:staffData});
        }catch(error){
            return res.status(500).json({message:"failed to fetch staff data"})
        }
    }
static async createStaff(req: Request, res: Response) {
  try {
    const { id, name, email, phone, age, salary, timings } = req.body;

    const staff = new Staff();
    staff.id = id;
    staff.name = name;
    staff.email = email;
    staff.phone = phone;
    staff.age = age;
    staff.salary = salary;
    staff.timings = timings;

    const staffRepository = AppDataSource.getRepository(Staff);
    const savedStaff = await staffRepository.save(staff);

    return res.status(201).json({message: "Staff created successfully",staff: savedStaff});
  } catch (error) {
    console.error(error);
    return res.status(500).json({message: "Failed to create staff"});
  }
}

static async updateStaff(req:Request,res:Response){
    try{
    const id=Number(req.params.id);
    const {name, email, phone, age, salary, timings } = req.body;
    const staffRepository=AppDataSource.getRepository(Staff);
    const staff= (await staffRepository.findOne({
        where:{id},
    }))!;

    staff.id=id;
    staff.name=name;
    staff.email=email;
    staff.phone=phone;
    staff.age=age;
    staff.salary=salary;
    staff.timings=timings;

    await staffRepository.save(staff);
    return res.status(201).json({message: "Updated staff successfully",staff});
    }catch(error){
        return res.status(500).json({message:"Failed to update staff"})
    }
}

static async deleteStaff(req:Request,res:Response){
    try{
        const id=Number(req.params.id);
        const staffRepository=AppDataSource.getRepository(Staff);
        const staff=(await staffRepository.findOne({
            where:{id},
        }))!;

        await staffRepository.remove(staff);
        return res.status(200).json({message:"Deleted Staff sucessfully"})
    }catch(error){
        return res.status(500).json({message:"Failed to delete staff"})
    }
}

static async patchStaff(req:Request,res:Response){
    try{
        const id=Number(req.params.id);
        const staffRepository=AppDataSource.getRepository(Staff);
        const staff=await staffRepository.update(id,req.body)

        const updateStaff=await staffRepository.findOne({
            where:{id},
        });
        return res.status(200).json({message:"Updated staff successfully",staff:updateStaff})
    }catch(error){
        return res.status(500).json({message:"Failed to update staff"})
    }
}

}