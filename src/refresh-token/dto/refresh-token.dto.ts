import { IsInt, IsString } from 'class-validator';

export class RefreshTokenDto {
  @IsInt()
  userId: number;

  @IsString()
  refreshToken: string;
}
