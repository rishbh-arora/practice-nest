import { Table, Column, PrimaryKey, AutoIncrement, Model } from 'sequelize-typescript';

export type AccountCreationAttributes = {
    name: string;
    password: string;
};

@Table({
    tableName: "accounts",
    timestamps: true,
    paranoid: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
    indexes: [
        {
            name: "accounts_name_unique",
            unique: true,
            fields: ["name"],
            where: { deleted_at: null },
        }
    ],
})
export class Account extends Model<Account, AccountCreationAttributes> {
    @PrimaryKey
    @AutoIncrement
    @Column
    declare id: number;

    @Column
    declare name: string;

    @Column
    declare password: string;
}