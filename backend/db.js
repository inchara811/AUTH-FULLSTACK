require("dotenv").config();
const {Pool}=require("pg");

const pool=new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,//db running ,lh=db runninng in same comp
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
    port:5432,
});
module.exports=pool;