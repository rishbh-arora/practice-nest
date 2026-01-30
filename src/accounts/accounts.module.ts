import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { AccountsController } from './accounts.controller';
import { AccountService } from './accounts.service';
import { Account } from './accounts.model';

@Module({
    imports: [SequelizeModule.forFeature([Account])],
    controllers: [AccountsController],
    providers: [AccountService],
    exports: [AccountService],
})
export class AccountsModule { }
