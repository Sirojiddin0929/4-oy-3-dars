import { Module } from "@nestjs/common";
import { studentController } from "./student.controller";
import { StudentService } from "./student.service";

@Module({
    imports:[],
    controllers:[studentController],
    providers:[StudentService]
})

export class StudentModule {}