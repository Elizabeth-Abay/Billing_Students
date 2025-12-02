const pg = require('pg');

const dotenv = require('dotenv');

const path = require('path')

dotenv.config({ path :  path.resolve( __dirname , '../.env')})

const newPool = new pg.Pool({
    host : process.env.database_host,
    user : process.env.database_user,
    password : process.env.database_password,
    database : process.env.database_database,
})

module.exports = {newPool}