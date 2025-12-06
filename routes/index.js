const express = require('express');
const router = express.Router();
const Auth = require("../controllers/auth.controllers");
const event =require("../controllers/event.controllers");
const enroll =require("../controllers/enroll.controllers");



//Auth API
router.post('/event/add',event.add);
 router.get('/event/listAll',event.listAll);
 router.get('/event/:id',event.eventID);
 router.put('/event/:id',event.update);
 


router.post('/register',Auth.register);
router.post('/login',Auth.login);
router.put('/update/:primaryId',Auth.updateUser);
router.put('/updatepassword',Auth.updatePassword);
router.get("/getUser/:id",Auth.getUser)

router.post('/enroll/add', enroll.add);
router.get('/enroll/enrollList', enroll.list);
router.get('/enroll/:eventId/:emailAddress', enroll.getEnroll);
router.put('/enroll/update/:enrollId', enroll.updateEnroll);

module.exports = router;
 