const config = {
    "port": process.env.PORT ?? 3000,
    "database": {
        host: process.env.DB_HOST ?? 'localhost',
        port: parseInt(process.env.DB_PORT ?? '5432', 10),
        username: process.env.DB_USER ?? 'nest',
        password: process.env.DB_PASSWORD ?? 'nest',
        database: process.env.DB_NAME ?? 'nest',
        dialect: process.env.DB_DIALECT ?? 'postgres',
    }
}

export default () => {
    return config;
};