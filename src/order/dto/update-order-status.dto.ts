import { IsString, IsIn } from 'class-validator';

export class UpdateOrderStatusDto {
  @IsString()
  @IsIn(['PENDING', 'SHIPPED', 'COMPLETED', 'CANCELLED'])
  status: string;
}
