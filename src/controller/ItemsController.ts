import { AppDataSource } from "../utils/database";
import type { Request, Response } from "express";
import {Items} from '../entity/ItemsTabIe'

export class ItemsController{
    static async getItems(_req:Request,res:Response){
        try{
            const itemsRepository=AppDataSource.getRepository(Items)
            const itemsData=await itemsRepository.find();
            return res.status(201).json({message:"Items data fetched",itemsData});
        }catch(error){
            return res.status(500).json({message:"failed to fetch items data"})
        }
    }

    static async getItemsById(req:Request,res:Response){
        try{
            const id=Number(req.params.id);
            const itemsRepository=AppDataSource.getRepository(Items)
            const itemsData=await itemsRepository.findOne({
                where:{id},
            });
            return res.status(201).json({message:"Items data fetched",itemsData});
        }catch(error){
            return res.status(500).json({message:"failed to fetch items data"})
        }
    }


    static async createItems(req:Request,res:Response){
        try{
        const {id,name,category,stock,price,availability}=req.body;
        const items=new Items();
        items.id=id;
        items.name=name;
        items.category=category;
        items.stock=stock;
        items.price=price;
        items.availability=availability;

        const itemsRepository=AppDataSource.getRepository(Items)
        const savedItems=await itemsRepository.save(items)
        return res.status(201).json({message:"Items Created Successfully",category:savedItems})
        }catch(error){
            return res.status(500).json({message:"Failed to create items"})
        }
    }
    static async updateItems(req:Request,res:Response){
        try{
            const id = Number(req.params.id);
            const {name,category,stock,price,availability}=req.body;
            const itemsRepository=AppDataSource.getRepository(Items)
            const items=(await itemsRepository.findOne({
                where:{id},
            }))!;

            items.id=id;
            items.name=name;
            items.category=category;
            items.stock=stock;
            items.price=price;
            items.availability=availability;

            await itemsRepository.save(items)
            return res.status(201).json({message:"Updated items successfully",update:items})
        }catch(error){
            return res.status(500).json({message:"Failed to update items"})
        }
    }
    
    static async deleteItems(req:Request,res:Response){
        try{
            const id = Number(req.params.id);
            const itemsRepository=AppDataSource.getRepository(Items)
            const items=(await itemsRepository.findOne({
                where:{id},
            }))!;
            await itemsRepository.remove(items)
            return res.status(200).json({message:"Deleted items successfully"})
        }catch(error){
            return res.status(500).json({message:"Failed to delete items"})
        }
    }

    static async patchItems(req:Request,res:Response){
        try{
            const id = Number(req.params.id);
            const itemsRepository=AppDataSource.getRepository(Items)
            const items=await itemsRepository.update(id,req.body);

            const updateditems = await itemsRepository.findOne({
                where: { id },
            });
    return res.status(200).json({message:"Item updated successfully",item:updateditems})
        }catch(error){
            return res.status(500).json({message:"Failed to update item"})
        }
    }
}
