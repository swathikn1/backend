import type {Request,Response} from "express";
import {Category} from "../entity/CategoryTable"
import { AppDataSource } from "../utils/database";

export class CategoryController{
    static async getCategory(_req:Request,res:Response){
        try{
        const categoryRepository=AppDataSource.getRepository(Category);
        const categoryData=await categoryRepository.find();

        return res.status(200).json({message:"Category data fetched",categoryData})
        }catch(error){
            return res.status(500).json({message:"Failed to fetch category data"})
        }
    }

    static async getCategoryById(req:Request,res:Response){
        try{
            const id=Number(req.params.id)
            const categoryRepository=AppDataSource.getRepository(Category);
            const categoryData=await categoryRepository.findOne({
                where:{id},
            })
            return res.status(200).json({message:"Category data fetched",categoryData})
        }catch(error){
             return res.status(500).json({message:"Failed to fetch category data"})
        }
    }


    static async createCategory(req:Request,res:Response){
        try{
            const {id,title,items}=req.body;

            const category=new Category();
            category.id=id;
            category.title=title;
            category.items=items;

            const categoryRepository=AppDataSource.getRepository(Category)
            const savedCategory=await categoryRepository.save(category)
            return res.status(201).json({message:"Category created successfully",category:savedCategory})
        }catch(error){
            return res.status(500).json({message:"Failed to create category"})
        }
    }

    static async updateCategory(req:Request,res:Response){
        try{
            const id=Number(req.params.id);
            const{title,items}=req.body;
            const categoryRepository=AppDataSource.getRepository(Category);
            const category=(await categoryRepository.findOne({
                where:{id},
            }))!;

            category.id=id;
            category.title=title;
            category.items=items;
            await categoryRepository.save(category)
            return res.status(201).json({message:"Updated category successfully"})
        }catch(error){
            return res.status(500).json({message:"Failed to update category"})
        }
    }
    static async deleteCategory(req:Request,res:Response){
        try{
            const id=Number(req.params.id);
            const categoryRepository=AppDataSource.getRepository(Category);
            const category=(await categoryRepository.findOne({
                where:{id},
            }))!;

            await categoryRepository.remove(category)
            return res.status(200).json({message:"Attendance Deleted Successfully"})


        }catch(error){
            return res.status(500).json({message:"Failed to delete category"})
        }
    }
    static async patchCategory(req:Request,res:Response){
        try{
            const id=Number(req.params.id);
            const categoryRepository=AppDataSource.getRepository(Category);
            const category=await categoryRepository.update(id,req.body)

            const updateCategory=await categoryRepository.findOne({
                where:{id},
            });
            return res.status(200).json({message:"Updated category successfully",category:updateCategory})
        }catch(error){
            return res.status(200).json({message:"Failed to update category"})
        }
    }
}