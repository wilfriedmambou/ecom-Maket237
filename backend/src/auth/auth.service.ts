// src/auth/auth.service.ts
import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { RegisterDto } from './register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from './role.enum';

@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private users: Repository<User>, private jwt: JwtService) {}
  private toUserDto(u: User) { return { id: u.id, name: u.name, email: u.email }; }

  async register(dto: RegisterDto) {
    const exists = await this.users.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already in use');
    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.users.save(this.users.create({ name: dto.name, email: dto.email, passwordHash, role: Role.USER }));
    const access_token = await this.jwt.signAsync({ sub: user.id, email: user.email, role: user.role }, { expiresIn: '1h' });
    return { user: this.toUserDto(user), access_token };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findOne({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    const access_token = await this.jwt.signAsync({ sub: user.id, email: user.email, role: user.role }, { expiresIn: '1h' });
    return { user: this.toUserDto(user), access_token };
  }

  async me(id: number) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new UnauthorizedException('User not found');
    return this.toUserDto(user);
  }
}