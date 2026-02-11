import "reflect-metadata";
import { DataSource } from "typeorm";
import { Staff } from "../entity/StaffTable"; 
import { Category } from "../entity/CategoryTable";
import { Items } from "../entity/ItemsTabIe";
import { Attendance } from "../entity/AttendanceTable";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.
  env.DB_DATABASE,
  synchronize: true, 
  logging: false,
  entities: [Staff,Category,Items,Attendance],
});