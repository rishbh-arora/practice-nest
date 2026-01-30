import 'dotenv/config';
import { Dialect } from 'sequelize';

type Env = 'development' | 'test' | 'production';

interface SequelizeConfig {
    dialect: Dialect;
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
    logging?: boolean;
}

const config: Record<Env, SequelizeConfig> = {
    development: {
        dialect: 'postgres',
        host: process.env.DB_HOST!,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER!,
        password: process.env.DB_PASSWORD!,
        database: process.env.DB_NAME!,
        logging: true,
    },

    test: {
        dialect: 'postgres',
        host: process.env.DB_HOST!,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER!,
        password: process.env.DB_PASSWORD!,
        database: process.env.DB_NAME!,
        logging: false,
    },

    production: {
        dialect: 'postgres',
        host: process.env.DB_HOST!,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER!,
        password: process.env.DB_PASSWORD!,
        database: process.env.DB_NAME!,
        logging: false,
    },
};

// Export in CommonJS format so sequelize-cli (which uses require)
// can read the environment configs directly.
module.exports = config;
