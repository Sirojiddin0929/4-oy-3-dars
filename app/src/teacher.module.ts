import { Module } from '@nestjs/common';
import { teacherController } from './teacher.controller';
import { TeacherService } from './teacher.service';

@Module({
  imports: [],
  controllers: [teacherController],
  providers: [TeacherService],
})
export class TeacherModule {}
