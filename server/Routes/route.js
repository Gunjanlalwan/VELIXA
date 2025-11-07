const route = require("express").Router();
const contactController = require('../Controller/contactController')
const loginController = require('../Controller/loginController')
const productController = require('../Controller/productsController')
const category = require('../Controller/category')
const subCategory = require('../Controller/subCategory')
const subSubCategory = require('../Controller/subSubCategory')
const cartController = require('../Controller/cart')
const orderController = require('../Controller/orderList')
const userDetailsController = require('../Controller/userDetailsController')
const forgerpassword = require('../Controller/forgetpassword')
const ScannerController = require('../Controller/ScannerController')
const SendMailController = require('../sendMail')

const authMiddleware = require('../middlerware/authMiddleware')
const multer = require("multer");
const path = require("path");
const companyController=require("../Controller/company")


// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, '../../admin/public/Uploads'));
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + '-' + file.originalname);
//   }
// });

// const upload = multer({ storage: storage });

//contactController
route.post('/contact', contactController.Contact)
route.post('/readContact', contactController.readContact)
route.post('/deleteContact', contactController.deleteContact)

//loginController
route.post('/signUp', loginController.signUp)
route.post('/login', loginController.login)
// route.post('/adminlogin', loginController.adminLogin)
route.post('/sendOtp', loginController.sendOTP)
route.post('/forgetPassword', loginController.forgetPassword)
route.post('/all_websites_name', loginController.all_websites_name);
route.post('/user',authMiddleware, loginController.user);
route.post('/updateUser',authMiddleware, loginController.updateUser);
route.post('/sendEmail', SendMailController.sendEmail)

//productController
// route.post('/add-product', upload.single("image"), productController.add_products);
route.get('/getallproducts', productController.getallproducts)
route.post('/categories', productController.categories)
route.post('/findbyid', productController.findbyid)
route.post('/findByCategory', productController.findByCategory)
// route.post('/update_product', upload.single("image"), productController.update_product)
route.post('/delete_product', productController.productDelete);
route.post('/getallproductsBYCategories', productController.getallproductsBYCategories)

//orderController
route.post('/orderSummary', orderController.orderSummary)
// route.post('/order',authMiddleware, orderController.order)
route.post('/getPurchaseDetails', authMiddleware, orderController.getPurchaseDetails)

//userDetailsController
route.post('/add-user-information', authMiddleware, userDetailsController.add_user_information)
route.post('/card_details', authMiddleware, userDetailsController.card_details)

//categorie Controller
// route.post('/create_categories', upload.single("image"), category.create_categories)
route.get('/allProductByCategory', category.allProductByCategory)
route.get('/all_categories', category.all_categories)
route.get('/getCategories', category.categories)

//sub Categories Controller
// route.post('/create_Sub_categories', upload.single("image"), subCategory.create_Sub_categories)
route.post('/fetch_subcategories_by_category_id', subCategory.fetch_subcategories_by_category_id)
route.get('/allcategories&subcategories', subCategory.all_subcategories)

//sub sub Categories Controller
route.post('/create_sub_Sub_categories', subSubCategory.create_sub_Sub_categories)
route.post('/fetch_subsubcategories_by_category_id', subSubCategory.fetch_subsubcategories_by_category_id)
route.post('/all_subSubcategories', subSubCategory.all_subSubcategories)
 
//cart Controller
// route.post('/billingDetails',authMiddleware, cartController.addBillingDetails)
route.post('/placeOrder', authMiddleware, cartController.placeOrder);
route.post('/addToCart', authMiddleware, cartController.addToCart);
route.post('/getCartDetails', authMiddleware, cartController.getCartDetails);
route.post('/updateCartDetails', authMiddleware, cartController.updateCartQuantity);
route.post('/delete_product_from_cart', authMiddleware, cartController.delete_product_from_cart);
route.post('/paymentStatus', authMiddleware, cartController.paymentStatus);

//forget password

route.post('/forgerpassword', forgerpassword.forgotPassword);
route.post('/tokenMail', forgerpassword.tokenMail);
route.post('/generate-qrcode', ScannerController.generate_qrcode);
route.post('/verify_otp', ScannerController.verify_otp);


route.post('/paymentCallback', productController.paymentCallback);




//------COMPANY------//
route.get("/companyDetails", companyController.companyDetails)
//------COMPANY------//

module.exports = route;