const mysqlcon = require("../Database/connection");

module.exports.viewUser = async (req, res) => {
  try {
    let { page, searchItem } = req.body;
    page = page ? Number(page) : 1;
    const limit = 5;
    const start = page * limit - limit;

    let dataQuery, countQuery;
    let queryParams = [], countParams = [];

    if (searchItem) {
      const likeSearch = `%${searchItem}%`;

      // Search queries
      countQuery = `
        SELECT COUNT(*) as total 
        FROM tbl_user 
        WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ?
      `;
      dataQuery = `
        SELECT *, 
               DATE_FORMAT(createdDate, '%d %b %Y') AS createdDate 
        FROM tbl_user 
        WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ?
        LIMIT ?, ?
      `;

      countParams = [likeSearch, likeSearch, likeSearch];
      queryParams = [likeSearch, likeSearch, likeSearch, start, limit];
    } else {
      // Without search
      countQuery = `SELECT COUNT(*) as total FROM tbl_user`;
      dataQuery = `
        SELECT *, 
               DATE_FORMAT(createdDate, '%d %b %Y') AS createdDate 
        FROM tbl_user 
        LIMIT ?, ?
      `;

      countParams = [];
      queryParams = [start, limit];
    }

    const dataResult = await mysqlcon(dataQuery, queryParams);
    const countResult = await mysqlcon(countQuery, countParams);
    const total = countResult[0]?.total || 0;
    const numOfPages = Math.ceil(total / limit);
    const startRange = start + 1;
    const endRange = start + dataResult.length;

    return res.status(200).send({
      message: total > 0
        ? `Showing ${startRange} to ${endRange} data from ${total}`
        : "NO DATA",
      Status: "success",
      currentPage: page,
      totalPage: numOfPages,
      result: dataResult,
    });
  } catch (err) {
    console.error("Error fetching users:", err);
    return res.status(500).json({
      status: false,
      message: "An error occurred while fetching user.",
    });
  }
};
module.exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({
        status: false,
        message: "User ID is required.",
      });
    }
    const sql = "DELETE FROM tbl_user WHERE id = ?";
    const result = await mysqlcon(sql, [id]);
    return res.status(200).send({
      message: "User deleted successfully.",
      result: result,
    });
  } catch (err) {
    console.error("Error deleting user:", err);
    return res.status(500).json({
      status: false,
      message: "An error occurred while deleting user.",
    });
  }
};
module.exports.viewUserById = async (req, res) => {
  try {
    const {id} = req.body;
    const sql = "SELECT *,DATE_FORMAT(createdDate, '%d %b %Y') AS createdDate FROM tbl_user WHERE id = ?";
    const result = await mysqlcon(sql,[id]);
    return res.status(200).json({
      result,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
