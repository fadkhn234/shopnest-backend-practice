import { Body, Controller, Get, Put, Req, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { AuthGuard } from '@nestjs/passport';
import { UpdateProfileDto } from './dto/update-profile.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}
  @Get()
  me(@Req() req: any) {
    return this.profileService.getMyProfile(req.user.userId);
  }
  @Put()
  update(@Req() req: any, @Body() dto: UpdateProfileDto) {
    return this.profileService.upsertMyProfile(req.user.userId, dto);
  }
}
