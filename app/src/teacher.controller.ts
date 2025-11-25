import { Controller,Get,Post,Put,Delete,Param,Body } from "@nestjs/common";
import { TeacherService } from "./teacher.service";

@Controller('teacher')
export class teacherController{
    constructor(private readonly teacherService:TeacherService){}

    @Get()
    findAll(){
        return this.teacherService.findAll()
    }

    @Get(':id')
    findOne(@Param('id') id:string){
        return this.teacherService.findOne(+id)
    }

    @Post()
    create(@Body() createTeacherDto:any){
        return this.teacherService.create(createTeacherDto)

    }

    @Put(':id')
    update(@Param('id') id:string,@Body() updateTeacherDto:any){
         return this.teacherService.update(+id,updateTeacherDto)
    }

    @Delete(':id')
    remove(@Param('id') id :string){
        return this.teacherService.remove(+id)
    }
}