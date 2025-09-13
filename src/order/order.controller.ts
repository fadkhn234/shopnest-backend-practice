import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/decorators/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('order')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post(':userId')
  async create(@Param('userId', ParseIntPipe) userId: number) {
    return this.orderService.create(userId);
  }

  @Get('my/:userId')
  async findMyOrders(@Param('userId', ParseIntPipe) userId: number) {
    return this.orderService.findMyOrders(userId);
  }

  @Get('my/:userId/:id')
  async findMyOrderById(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.orderService.findMyOrderById(userId, id);
  }

  @Patch('my/:userId/:id/cancel')
  async cancelMyOrder(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.orderService.cancelMyOrder(userId, id);
  }

  @Get()
  @Roles('ADMIN')
  async findAll() {
    return this.orderService.findAll();
  }

  @Get(':id')
  @Roles('ADMIN')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.orderService.findOne(id);
  }

  @Patch(':id/status')
  // @Roles('ADMIN')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: string,
  ) {
    return this.orderService.updateStatus(id, status);
  }

  @Delete(':id')
  @Roles('ADMIN')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.orderService.remove(id);
  }
}
