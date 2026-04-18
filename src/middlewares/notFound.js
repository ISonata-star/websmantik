// middlewares/notFound.js
const {AppError} = require("../utils/appError");
exports.notFound = (req, res, next) => {
 next(new AppError(404, "Route tidak ditemukan"));
};