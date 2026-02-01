const productController = require('../controllers/productController');
const express = require('express');
const router = express.Router();
const multer = require("multer")

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,"uploads/")
    },
 filename:(req,file,cb)=>{
    cb(null,Date.now() + "-" + file.originalname)
 }
})

const upload = multer({storage:storage})

router.get('/', productController.home);
router.get('/add-product', productController.addProduct);
router.post("/add-product",upload.single("image"),productController.productAdd)
router.get("/edit-product/:id",productController.editForm)

module.exports = router;