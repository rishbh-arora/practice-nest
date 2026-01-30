import { BadRequestException, ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { UniqueConstraintError } from "sequelize";
import * as bcrypt from "bcrypt";
import { Account } from "./accounts.model";

const SALT_ROUNDS = 10;

@Injectable()
export class AccountService {
    constructor(
        @InjectModel(Account)
        private accountModel: typeof Account,
    ) { }

    async create(name: string, password: string): Promise<Account> {
        if (!name || !name.trim()) {
            throw new BadRequestException('Account name must be a non-empty string');
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        try {
            return await this.accountModel.create({
                name: name.trim(),
                password: hashedPassword,
            });
        } catch (error) {
            if (error instanceof UniqueConstraintError) {
                throw new ConflictException(`Account with name "${name.trim()}" already exists`);
            }
            throw error;
        }
    }

    async validateCredentials(name: string, password: string): Promise<Account | null> {
        const account = await this.accountModel.findOne({ where: { name } });
        if (!account) {
            return null;
        }

        const isPasswordValid = await bcrypt.compare(password, account.password);
        if (!isPasswordValid) {
            return null;
        }

        return account;
    }

    async findByName(name: string): Promise<Account | null> {
        return this.accountModel.findOne({ where: { name } });
    }
}