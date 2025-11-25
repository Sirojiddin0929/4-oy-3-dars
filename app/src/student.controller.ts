import { Controller,Get,Post,Put,Delete,Param,Body } from "@nestjs/common";
import { StudentService } from "./student.service";

@Controller('student')
export class studentController{
    constructor(private readonly studentService:StudentService) {}

    @Get()
    findAll(){
        return this.studentService.findAll()
    }

    @Get(':id')
    findOne(@Param('id') id:string){
        return this.studentService.findOne(+id)

    }

    @Post()
    create(@Body() createStudentDto:any){
        return this.studentService.create(createStudentDto)
    }

    @Put(':id')
    update(@Param('id') id:string,@Body() updateStudentDto:any){
        return this.studentService.update(+id,updateStudentDto)
    }

    @Delete(':id')
    remove(@Param('id') id:string){
        return this.studentService.remove(+id)
    }
}