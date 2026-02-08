import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService:JwtService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>) {}

  async register(registerDto: RegisterDto) {
      const existingUser = await this.userRepository.findOne({ where: { email: registerDto.email } });
      if (existingUser) {
          throw new Error('User with this email already exists');
      }

      const hash = await bcrypt.hash(registerDto.password, 10);

      const newUser = this.userRepository.create({
          ...registerDto,
          password: hash,
      });

      const savedUser = await this.userRepository.save(newUser);
      const tokens = await this.generateTokens(savedUser);

      return { ...savedUser, ...tokens };
  }

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.findOne({ where: { email: loginDto.email } });
      if (!user) {
          throw new Error('User with this email does not exist');
      }

      const isPasswordValid:boolean = await bcrypt.compare(loginDto.password, user.password);
      if (!isPasswordValid) {
          throw new Error('Invalid password');
      }

      const tokens = await this.generateTokens(user);
      
      return { ...user, ...tokens };
  }

  private async generateTokens(user: User) {
    const payload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_ACCESS_SECRET,
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN as any,
    });
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN as any,
    });

    return { accessToken, refreshToken };
  }
}
