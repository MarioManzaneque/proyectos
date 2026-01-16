import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'SECRET_KEY', // la misma que usas en AuthModule
    });
  }

  async validate(payload: any) {
    // 🔹 Este objeto será req.user
    return { id: payload.sub, email: payload.email };
  }
}
