import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AccountService } from '../../accounts/accounts.service';

@Injectable()
export class BasicAuthGuard implements CanActivate {
    constructor(private readonly accountService: AccountService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Basic ')) {
            throw new UnauthorizedException('Missing or invalid authorization header');
        }

        const base64Credentials = authHeader.slice(6);
        let credentials: string;
        try {
            credentials = Buffer.from(base64Credentials, 'base64').toString('utf-8');
        } catch {
            throw new UnauthorizedException('Invalid authorization header');
        }

        const [username, password] = credentials.split(':');
        if (!username || !password) {
            throw new UnauthorizedException('Invalid credentials format');
        }

        const account = await this.accountService.validateCredentials(username, password);
        if (!account) {
            throw new UnauthorizedException('Invalid username or password');
        }

        request.account = account;
        return true;
    }
}
