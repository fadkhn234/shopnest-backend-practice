import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post()
  async create(
    @Body('orderId', ParseIntPipe) orderId: number,
    @Body('amount') amount: number,
    @Body('method') method: string,
  ) {
    return this.paymentService.createPayment(orderId, amount, method);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: string,
  ) {
    return this.paymentService.updatePaymentStatus(id, status);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.paymentService.getPaymentById(id);
  }

  @Get()
  async findAll() {
    return this.paymentService.getAllPayments();
  }
}
