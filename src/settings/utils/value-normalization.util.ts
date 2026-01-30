import { DataType } from '../../types/datatype.type';
import { InvalidValueException } from '../exceptions/invalid-value.exception';

export type SettingValue = string | number | boolean | object;

export function validateValue(dataType: DataType, value: unknown): SettingValue {
  switch (dataType) {
    case DataType.STRING: {
      if (typeof value !== 'string') {
        throw new InvalidValueException('value must be a string when data_type is string');
      }
      if (!value.trim()) {
        throw new InvalidValueException('value must be a non-empty string when data_type is string');
      }
      return value;
    }
    case DataType.NUMBER: {
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw new InvalidValueException('value must be a finite number when data_type is number');
      }
      return value;
    }
    case DataType.BOOLEAN: {
      if (typeof value !== 'boolean') {
        throw new InvalidValueException('value must be a boolean when data_type is boolean');
      }
      return value;
    }
    case DataType.JSON: {
      if (typeof value === 'string') {
        try {
          return JSON.parse(value);
        } catch {
          throw new InvalidValueException('value must be valid JSON when data_type is json');
        }
      }
      if (value === null || typeof value !== 'object') {
        throw new InvalidValueException('value must be an object/array or JSON string when data_type is json');
      }
      return value;
    }
    default:
      throw new InvalidValueException('Invalid data_type');
  }
}

export function serializeValue(dataType: DataType, value: SettingValue): string {
  switch (dataType) {
    case DataType.STRING:
      return value as string;
    case DataType.NUMBER:
      return String(value);
    case DataType.BOOLEAN:
      return value ? 'true' : 'false';
    case DataType.JSON:
      return JSON.stringify(value);
    default:
      throw new InvalidValueException('Invalid data_type');
  }
}