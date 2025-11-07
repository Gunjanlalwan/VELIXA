const mysqlcon = require("../config/db_connection");

const getTableColumns = async () => {
    return new Promise((resolve, reject) => {
        mysqlcon("SHOW COLUMNS FROM tbl_courses", (err, results) => {
            if (err) return reject(err);
            const columns = results.map((row) => row.Field);
            resolve(columns);
        });
    });
};

module.exports = { getTableColumns };
