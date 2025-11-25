import { JsonDB } from "./common/json-db";
import { Injectable,NotFoundException } from "@nestjs/common";

@Injectable()
export class TeacherService{
    private db=new JsonDB('data/teacher.json')

    create(dto: any){
        return this.db.create(dto)
    }

    findAll(){
        return this.db.findAll()
    }

    findOne(id:number){
        const t=this.db.findOne(id)
        if(!t){
            throw new NotFoundException
        }
        return {
            message:true,
            t
        }

    }

    update(id:number,dto:any){
        const updated=this.db.update(id,dto)
        if(!updated) throw new NotFoundException
        return {
            message:true,
            updated
        }

    }

    remove(id:number){
        const res=this.db.remove(id)
        if(!res.deleted) throw new NotFoundException
        return {message:'Deleted'}
    }

}