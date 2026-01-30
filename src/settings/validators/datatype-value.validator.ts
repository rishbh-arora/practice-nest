import {
    registerDecorator,
    ValidationArguments,
    ValidationOptions,
} from 'class-validator';
import { validateValue } from '../utils/value-normalization.util';
import { InvalidValueException } from '../exceptions/invalid-value.exception';
import { checkAllOrNone } from 'src/common/utils/require-all-or-none.util';

export function IsValidSettingValue(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'isValidSettingValue',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            validator: {
                validate(value: any, args: ValidationArguments) {
                    const dto = args.object as any;
                    if (!checkAllOrNone(dto, ["dataType", "value"])) {
                        return true;
                    }
                    try {
                        dto[args.property] = validateValue(dto.dataType, value);
                        return true;
                    } catch (error) {
                        if (error instanceof InvalidValueException) {
                            return false;
                        }
                        throw error;
                    }
                },

                defaultMessage() {
                    return `value does not match dataType`;
                },
            },
        });
    };
}
