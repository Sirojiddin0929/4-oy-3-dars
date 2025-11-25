import { Module } from "@nestjs/common";
import { TeacherModule } from "./teacher.module";
import { StudentModule } from "./student.module";

@Module({
    imports:[TeacherModule,StudentModule],
})

export class AppModule {}
