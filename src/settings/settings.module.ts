import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Account } from '../accounts/accounts.model';
import { AuthModule } from '../auth/auth.module';
import { SettingsController } from './settings.controller';
import { Settings } from './settings.model';
import { SettingsService } from './settings.service';

@Module({
  imports: [SequelizeModule.forFeature([Settings, Account]), AuthModule],
  controllers: [SettingsController],
  providers: [SettingsService],
})
export class SettingsModule { }
