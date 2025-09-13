import { IsInt, IsArray, IsNumber } from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  userId: number;

  @IsArray()
  productId: number[];

  @IsNumber()
  totalAmount: number;
}
