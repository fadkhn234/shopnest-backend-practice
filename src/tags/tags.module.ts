import { Module } from '@nestjs/common';
import { TagController } from './tags.controller';
import { TagService } from './tags.service';
@Module({
  providers: [TagService],
  controllers: [TagController],
})
export class TagsModule {}
