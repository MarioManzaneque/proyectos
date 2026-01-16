import { Repository } from 'typeorm';
import { User } from './user.entity';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private userRepo;
    private jwtService;
    constructor(userRepo: Repository<User>, jwtService: JwtService);
    register(name: string, email: string, password: string): Promise<{
        token: any;
        user: {
            id: any;
            name: any;
            email: any;
            role: any;
        };
    }>;
    login(email: string, password: string): Promise<{
        token: any;
        user: {
            id: any;
            name: any;
            email: any;
            role: any;
        };
    }>;
}
