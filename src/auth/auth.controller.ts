import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiBadRequestResponse, ApiBody, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'User registration' })
  @ApiBody({ type: RegisterDto }) 
  @ApiCreatedResponse({ description: 'User registration successfully' })
  @ApiNotFoundResponse({ description: 'User with this email already exists'})
  @ApiBadRequestResponse({ description: 'Invalid input data' })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'User login' })
  @ApiBody({ type: LoginDto }) 
  @ApiOkResponse({ description: 'User login successfully' })
  @ApiNotFoundResponse({ description: 'User with this email does not exist' })
  @ApiBadRequestResponse({ description: 'Invalid password' })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
