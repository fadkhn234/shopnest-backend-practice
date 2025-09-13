import { Body, Controller, Post } from '@nestjs/common';
import { RefreshTokenService } from './refresh-token.service';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Controller('auth')
export class RefreshTokenController {
  constructor(
    private refreshTokenService: RefreshTokenService,
    private jwtService: JwtService,
  ) {}

  @Post('refresh')
  async refresh(@Body() body: RefreshTokenDto) {
    const { userId, refreshToken } = body;

    const isValid = await this.refreshTokenService.validate(
      userId,
      refreshToken,
    );
    if (!isValid) {
      return { message: 'Invalid refresh token' };
    }

    const payload = { sub: userId };
    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });

    return { accessToken };
  }
}
