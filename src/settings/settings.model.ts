import {
    Table,
    Column,
    PrimaryKey,
    AutoIncrement,
    DataType,
    AllowNull,
    ForeignKey,
    Model,
    BelongsTo,
} from 'sequelize-typescript';
import { DataType as SettingsDataType } from "../types/datatype.type"
import { Account } from '../accounts/accounts.model';

export type SettingsCreationAttributes = {
    name: string;
    dataType: SettingsDataType;
    accountId: number;
    value: string;
};


@Table({
    tableName: "settings",
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
    indexes: [
        {
            name: "settings_account_name_unique",
            unique: true,
            fields: ["account_id", "name"],
            where: { deleted_at: null },
        }
    ],
})
export class Settings extends Model<Settings, SettingsCreationAttributes> {

    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    declare id: number;


    @AllowNull(false)
    @Column(DataType.STRING)
    declare name: string;


    @AllowNull(false)
    @Column({
        "type": DataType.ENUM(...Object.values(SettingsDataType)),
        "field": "data_type"
    })
    declare dataType: SettingsDataType


    @AllowNull(false)
    @ForeignKey(() => Account)
    @Column({
        "type": DataType.INTEGER,
        "field": "account_id"
    })
    declare accountId: number


    @AllowNull(false)
    @Column(DataType.STRING)
    declare value: string

    @BelongsTo(() => Account)
    declare account: Account

}