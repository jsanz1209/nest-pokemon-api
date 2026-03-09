export const AppConfiguration = () => ({
  environment: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  mongoDbUri: process.env.MONGO_DB,
  pageDefaultLimit: Number(process.env.PAGE_DEFAULT_LIMIT) || 10,
});
