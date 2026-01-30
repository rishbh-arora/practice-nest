import { IsEnum, IsNotEmpty, IsOptional, IsString, ValidateIf } from 'class-validator';
import { DataType } from '../../types/datatype.type';
import { RequireAllOrNone } from '../validators/require-all.validator';
import { IsValidSettingValue } from '../validators/datatype-value.validator';

export class UpdateSettingDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @RequireAllOrNone(['dataType', 'value'], {
    message: 'dataType and value must both be provided or both be omitted',
  })
  @IsOptional()
  @IsEnum(DataType)
  dataType?: DataType;

  @IsOptional()
  @ValidateIf(e => e !== undefined)
  @IsValidSettingValue({
    message: "Value type does not match datatype"
  })
  value?: unknown;
}

