import { Body, Controller, Delete, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { BasicAuthGuard } from '../auth/guards/basic-auth.guard';
import { Account } from '../accounts/accounts.model';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { Settings } from './settings.model';
import { SettingsService } from './settings.service';

@Controller('settings')
@UseGuards(BasicAuthGuard)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateSettingDto, @Req() req: { account: Account }): Promise<Settings> {
    return this.settingsService.create({
      name: dto.name,
      dataType: dto.dataType,
      accountId: req.account.id,
      value: dto.value,
    });
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSettingDto, @Req() req: { account: Account }): Promise<Settings> {
    return this.settingsService.update(id, req.account.id, {
      name: dto.name,
      dataType: dto.dataType,
      value: dto.value,
    });
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: { account: Account }): Promise<void> {
    await this.settingsService.delete(id, req.account.id);
  }
}

