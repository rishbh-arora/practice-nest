import {
    registerDecorator,
    ValidationOptions,
    ValidationArguments,
} from 'class-validator';
import { checkAllOrNone } from '../../common/utils/require-all-or-none.util';

export function RequireAllOrNone(
    properties: string[],
    validationOptions?: ValidationOptions,
) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'requireAllOrNone',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            validator: {
                validate(_: any, args: ValidationArguments) {
                    return checkAllOrNone(args.object as Record<string, unknown>, properties);
                },

                defaultMessage() {
                    return `${properties.join(', ')} must all be provided or all be omitted`;
                },
            },
        });
    };
}
