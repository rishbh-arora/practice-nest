import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { DataType } from '../../types/datatype.type';
import { IsValidSettingValue } from '../validators/datatype-value.validator';

export class CreateSettingDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(DataType)
  @IsNotEmpty()
  dataType: DataType;

  @IsValidSettingValue({
    message: "Value type does not match datatype"
  })
  value: unknown;
}