import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeLog } from './time-log.entity';
import { TimeLogService } from './time-log.service';
import { TimeLogController } from './time-log.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TimeLog])],
  providers: [TimeLogService],
  controllers: [TimeLogController],
  exports: [TimeLogService],
})
export class TimeLogModule {}
