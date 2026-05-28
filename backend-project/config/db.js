import mysql from "mysql2";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "bank9944",
    database: "y_bus_booking"
})

db.connect((err) => {
    if(err){
        console.log("Failed toconnect to database", err)
    }else{
        console.log("Database connected succefully")
    }
});

export default db;