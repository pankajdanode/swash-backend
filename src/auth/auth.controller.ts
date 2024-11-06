import { Controller, Request, UseGuards, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) {}

  // User Login Method
  @UseGuards(AuthGuard('local'))
  @Post("/login")
  async login(@Request() req) {
    return this.authService.login(req.user);
  }

  // User Logout Method
  @UseGuards(AuthGuard('jwt')) // Protect this route
  @Post('logout')
  async logout() {
    // No action needed on server-side for JWT logout
    return { message: 'Logged out successfully' };
  }


}