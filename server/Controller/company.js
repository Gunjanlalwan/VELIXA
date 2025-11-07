const mysqlcon = require("../Database/connection");
const multer = require('multer');
const storage = multer.memoryStorage();

const Company = {
  companyDetails: async function (req, res) {
    try {
      const query = "SELECT * FROM tbl_company_details";
      mysqlcon(query, (err, results) => {
        if (err) {
          console.error("Error fetching data:", err);
          return res.status(500).json({ status: false, message: "Server error" });
        }
        res.json({ status: true, data: results });
      });
    } catch (error) {
      console.error("Unexpected error:", error);
      return res.status(500).json({ status: false, message: "Unexpected server error" });
    }
  }
};
module.exports = Company;
