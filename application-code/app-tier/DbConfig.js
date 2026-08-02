module.exports = Object.freeze({
    DB_HOST : process.env.DB_HOST || "database-1.cluster-xxxxxxxxxxxx.us-east-1.rds.amazonaws.com",
    DB_USER : process.env.DB_USER || "admin",
    DB_PWD : process.env.DB_PWD || "YOUR_DB_PASSWORD",
    DB_DATABASE : process.env.DB_DATABASE || "webappdb"
});