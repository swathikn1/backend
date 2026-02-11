import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Staff {

  @PrimaryGeneratedColumn()
  id!:number;

  @Column()
  name!:string;

  @Column()
  email!:string;

  @Column()
  phone!:string;

  @Column()
  age!:number;

  @Column()
  salary!:number;

  @Column()
  timings!:string;
}