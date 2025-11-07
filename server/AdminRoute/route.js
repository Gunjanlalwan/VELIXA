const router = require('express').Router();
const multer = require('multer')
const path = require("path")
const fs = require("fs")
//-------------------------------controller start------------------------------------------------------------
const adminController = require("../AdminController/login")
const categoryController = require("../AdminController/category")
const subCategoryController = require("../AdminController/subCategory")
const productController = require('../AdminController/product')
const userController = require("../AdminController/user")
const orderControler = require('../AdminController/order')
const dashboardController = require('../AdminController/dashboard')
const attributeController = require("../AdminController/attribute")
const webSettingBasicDetails = require("../AdminController/webSettingBasicDetails")

//------------------------------controller end----------------------------------------------------------------

//---------------------------Authorization Start--------------------------------------------------------------------
const verify = require("../Auth/verify")
//---------------------------Authorization End--------------------------------------------------------------------

//---------------------------------------------------multer start--------------------------------------------------------------
// Ensure the uploads directory exists
const uploadDir = path.join(__dirname, '..', '..', 'uploads');

// Ensure the directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);  // this now points to Zenvy/uploads
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname.replace(/\s+/g, '_');
    cb(null, uniqueName);
  },
});

const upload = multer({ storage: storage })

//---------------------------------------------------multer end----------------------------------------------------------------


//------------------------login route start-------------------------------------------------------------------
router.post('/adminLogin', adminController.adminLogin);
router.post('/signUp', adminController.signUp)
router.post('/login', adminController.login)
router.post('/sendOtp', adminController.sendOTP)
router.post('/forgetPassword', adminController.forgetPassword)
//------------------------login route END----------------------------------------------------------------------

//------------------------category route start-------------------------------------------------------------------
router.post('/fetchCategory', verify, categoryController.fetchCategory);
router.post('/view_category_details', verify, categoryController.view_category_details);
router.post('/deleteCategory', verify, categoryController.deleteCategory);
router.post("/addCategory", verify, upload.single("category_image"), categoryController.addCategory);
router.post('/updateCategory', verify, upload.single('category_image'), categoryController.updateCategory);
//------------------------category route END-------------------------------------------------------------------

//------------------------Sub category route start-------------------------------------------------------------------
router.post('/fetchSubCategories', verify, subCategoryController.fetchSubCategories);
router.post('/fetchCategories', verify, subCategoryController.fetchCategories);
router.post('/viewSubCategory', verify, subCategoryController.viewSubCategory);
router.post('/addSubCategory', verify, upload.single("image"), subCategoryController.addSubCategory);
router.post('/editSubCategory', verify, upload.single("image"), subCategoryController.editSubCategory);
router.post('/deleteSubCategory', verify, subCategoryController.deleteSubCategory);
//------------------------Sub category route END-------------------------------------------------------------------

//------------------------product route start-------------------------------------------------------------------
router.post('/get_all_products', productController.get_all_products);
router.post('/fetchSubCategory', verify, productController.fetchSubCategory);
router.post('/viewProduct', verify, productController.viewProduct);
router.post(
  '/add_products',
  verify,
  upload.fields([
    { name: 'image', maxCount: 1 },           
    { name: 'optionalImage', maxCount: 1 },  
  ]),
  productController.add_products
);
router.post('/updateProduct', verify, upload.single('product_image'), productController.updateProduct);
router.post('/viewProductById', verify, productController.viewProductById);
router.post('/deleteProduct', verify, productController.deleteProduct);
router.post('/fetchAllAttributes', verify, productController.fetchAllAttributes);
router.post('/setAttribute', verify, productController.setAttribute);
//------------------------product route END-------------------------------------------------------------------

//------------------------User route start-------------------------------------------------------------------
router.post('/viewUser',verify, userController.viewUser);
router.post('/deleteUser', verify, userController.deleteUser);
router.post('/viewUserById', verify, userController.viewUserById);
//------------------------User route END-------------------------------------------------------------------

//------------------------User route start-------------------------------------------------------------------
router.post('/deleteOrder', verify, orderControler.deleteOrder);
router.post('/viewOrderById', verify, orderControler.viewOrderById);
router.post('/order', verify, orderControler.order);
//------------------------User route END-------------------------------------------------------------------

//------------------------Dashboard route start-------------------------------------------------------------------
router.post('/countDetails', verify, dashboardController.countDetails);
router.post('/monthWiseData', verify, dashboardController.monthWiseData);
//------------------------Dashboard route END-------------------------------------------------------------------

//------------------------Attribute route start-----------------------------------------------------------------
router.post("/fetchAttribute", verify, attributeController.fetchAttribute)
router.post("/addAttribute", verify, attributeController.addAttribute)
router.post("/updateAttribute", verify, attributeController.updateAttribute)
router.post("/ViewAttributeById", verify, attributeController.ViewAttributeById)
router.post("/deleteAttribute", verify, attributeController.deleteAttribute)
//------------------------Attribute route end-----------------------------------------------------------------

//------------------------WebSetting route start-----------------------------------------------------------------
router.post("/getSettings", verify, webSettingBasicDetails.getSettings)
router.post("/updateSettings", verify, upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "favicon", maxCount: 1 },
]), webSettingBasicDetails.updateSettings)
//------------------------WebSetting route end-----------------------------------------------------------------

module.exports = router;