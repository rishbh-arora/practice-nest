import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { AccountService } from "./accounts.service";
import { CreateAccountDto } from "./dto/create-account.dto";

@Controller('accounts')
export class AccountsController {
    constructor(private readonly accountService: AccountService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createAccountDto: CreateAccountDto) {
        const account = await this.accountService.create(
            createAccountDto.name,
            createAccountDto.password,
        );
        const { password, ...result } = account.toJSON();
        return result;
    }
}
