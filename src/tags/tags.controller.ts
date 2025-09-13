import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { CreateTagDto } from './dto/create-tag.dto';
import { TagService } from './tags.service';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('tags')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Post()
  @Roles('ADMIN')
  create(@Body() dto: CreateTagDto) {
    return this.tagService.createTag(dto);
  }

  @Get()
  findAll() {
    return this.tagService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tagService.findOne(id);
  }

  @Delete(':id')
  @Roles('ADMIN')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.tagService.delete(id);
  }

  @Post('add-to-product/:productId/:tagId')
  //@Roles('ADMIN')
  addTagToProduct(
    @Param('productId', ParseIntPipe) productId: number,
    @Param('tagId', ParseIntPipe) tagId: number,
  ) {
    return this.tagService.addTagToProduct(productId, tagId);
  }

  @Get('product/:productId')
  getTagsForProduct(@Param('productId', ParseIntPipe) productId: number) {
    return this.tagService.getTagsForProduct(productId);
  }
}
