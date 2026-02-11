import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Attendance {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  date!: string;

  @Column()
  timings!: string;
}