import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ForeignKeyConstraintError, UniqueConstraintError } from 'sequelize';
import { DataType } from '../types/datatype.type';
import { InvalidValueException } from './exceptions/invalid-value.exception';
import { Settings } from './settings.model';
import { validateValue, serializeValue, SettingValue } from './utils/value-normalization.util';
import { checkAllOrNone } from '../common/utils/require-all-or-none.util';

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Settings) private readonly settingsModel: typeof Settings,
  ) { }

  async create(input: { name: string; dataType: DataType; accountId: number; value: unknown }): Promise<Settings> {
    const { name, dataType, accountId, value } = input;

    if (value === undefined) {
      throw new BadRequestException('value is required');
    }

    let validatedValue: SettingValue;
    try {
      validatedValue = validateValue(dataType, value);
    } catch (error) {
      if (error instanceof InvalidValueException) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }

    try {
      return await this.settingsModel.create({
        name,
        dataType,
        accountId,
        value: serializeValue(dataType, validatedValue),
      });
    } catch (error) {
      if (error instanceof ForeignKeyConstraintError) {
        throw new NotFoundException(`Account ${accountId} not found`);
      }
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(`Setting '${name}' already exists for account ${accountId}`);
      }
      throw error;
    }
  }

  async update(
    id: number,
    accountId: number,
    input: { name?: string; dataType?: DataType; value?: unknown },
  ): Promise<Settings> {
    const { name, dataType, value } = input;

    if (name !== undefined && name.trim() === '') {
      throw new BadRequestException('name cannot be empty');
    }

    if (!checkAllOrNone(input, ['dataType', 'value'])) {
      throw new BadRequestException('dataType and value must be provided together');
    }

    const updateData: Partial<{ name: string; dataType: DataType; value: string }> = {};
    if (name !== undefined) {
      updateData.name = name;
    }
    if (dataType !== undefined && value !== undefined) {
      updateData.dataType = dataType;
      try {
        const validatedValue = validateValue(dataType, value);
        updateData.value = serializeValue(dataType, validatedValue);
      } catch (error) {
        if (error instanceof InvalidValueException) {
          throw new BadRequestException(error.message);
        }
        throw error;
      }
    }

    try {
      const [affectedCount, affectedRows] = await this.settingsModel.update(updateData, {
        where: { id, accountId },
        returning: true,
      });
      if (affectedCount === 0) {
        throw new NotFoundException(`Setting ${id} not found or you do not have permission`);
      }
      return affectedRows[0];
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(`Setting with this name already exists for this account`);
      }
      throw error;
    }
  }

  async delete(id: number, accountId: number): Promise<void> {
    const affectedCount = await this.settingsModel.destroy({ where: { id, accountId } });
    if (affectedCount === 0) {
      throw new NotFoundException(`Setting ${id} not found or you do not have permission`);
    }
  }
}

