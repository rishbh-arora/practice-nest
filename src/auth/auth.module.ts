import { Module } from '@nestjs/common';
import { AccountsModule } from '../accounts/accounts.module';
import { BasicAuthGuard } from './guards/basic-auth.guard';

@Module({
    imports: [AccountsModule],
    providers: [BasicAuthGuard],
    exports: [BasicAuthGuard, AccountsModule],
})
export class AuthModule { }
