import express from "express";
import { AppDataSource } from "./utils/database";
import StaffRoute from "./routes/StaffRoute"
import CategoryRoute from "./routes/CategoryRoute"
import ItemsRoute from "./routes/ItemsRoute"
import AttendanceRoute from './routes/AttendanceRoute'

const app=express();
app.use(express.json());
app.use('/api/v1/staff',StaffRoute)
app.use('/api/v1/category',CategoryRoute)
app.use('/api/v1/items',ItemsRoute)
app.use('/api/v1/attendance',AttendanceRoute)

AppDataSource.initialize()
  .then(()=> {
    console.log("Database connected");
    app.listen(3000,() => {
      console.log("Server running on port 3000");
    });
  })
  .catch((error)=> {
    console.error("Database connection failed", error);
  });