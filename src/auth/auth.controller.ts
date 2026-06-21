import { Controller, Post, Body, Request, BadRequestException, UnauthorizedException, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, SignUpDto } from './dto/auth.dto';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('/login')
  @HttpCode(200)
  async login(@Body() login: LoginDto) {
    const result = await this.authService.login(login);
    if (!result.status) throw new BadRequestException(result);
    return result
  }

  @Post('/signup')
  @HttpCode(201)
  async signup(@Body() signup: SignUpDto) {
    const result = await this.authService.signup(signup);
    if (!result.status) throw new BadRequestException(result);
    return result
  }

}
