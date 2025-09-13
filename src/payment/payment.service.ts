import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async createPayment(orderId: number, amount: number, method: string) {
    return this.prisma.payment.create({
      data: {
        orderId,
        amount,
        method,
        status: 'PENDING',
      },
    });
  }

  async updatePaymentStatus(paymentId: number, status: string) {
    return this.prisma.payment.update({
      where: { id: paymentId },
      data: { status },
    });
  }

  async getPaymentById(id: number) {
    return this.prisma.payment.findUnique({
      where: { id },
      include: { order: true },
    });
  }

  async getAllPayments() {
    return this.prisma.payment.findMany({
      include: { order: true },
    });
  }
}
