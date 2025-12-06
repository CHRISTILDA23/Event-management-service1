const { DataTypes } = require('sequelize');
const eventDB = require('../config/db');
const enrollTbl = require("../models/enrolls.model") (eventDB,DataTypes);



// exports.add = async(req,res) =>{
//     console.log("enroll re body", req.body);
//     const {
//             eventId,
//             fullName,
//             emailAddress,
//             mobile,
//             country,
//             state,
//             district,
//             status,
//             meta1,
//             meta2,
//             meta3,
//             createdBy
//          } = req.body;


//         try{
// let values = {
//                 event_id : eventId,
//                 full_name : fullName,
//                 email_address : emailAddress,
//                 mobile : mobile,
//                 country: country,
//                 state : state,
//                 district : district,
//                 status : status,
//                 meta_1 : meta1,
//                 meta_2 : meta2,
//                 meta_3 : meta3,
//                 created_by : createdBy
//             }


//             const result = await enrollTbl.create(values)


//             console.log("result", result);


//             return res.status(200).send("Enrolled Successfully and enrolled id :",result);
//         }
//         catch(err){
//                 console.log("error on enroll add", err);
//                 return res.status(504).send('Error:unable to enroll');
//         }
// }

// Add new enrollment
exports.add = async (req, res) => {
  const {
    eventId,
    fullName,
    emailAddress,
    mobile,
    country,
    state,
    district,
    status,
    meta1,
    meta2,
    meta3,
    createdBy,
  } = req.body;
  const statusInt = parseInt(status, 10);
  try {
    const existing = await enrollTbl.findOne({
      where: { event_id: eventId, email_address: emailAddress },
    });

    if (existing) {
      // Update existing enrollment instead of returning 409
      const updated = await enrollTbl.update(
        {
          event_id: eventId,
          full_name: fullName,
          mobile,
          country,
          state,
          district,
          status:statusInt,
          meta_1: meta1,
          meta_2: meta2,
          meta_3: meta3,
          updated_by: createdBy,
          updated_at: new Date(),
        },
        { where: { id: existing.id } }
      );

      const updatedRow = await enrollTbl.findOne({ where: { id: existing.id } });
      return res.status(200).json({
        message: "Enrollment updated successfully",
        data: updatedRow,
      });
    }

    // Create new enrollment
    const newEnroll = await enrollTbl.create({
      event_id: eventId,
      full_name: fullName,
      email_address: emailAddress,
      mobile,
      country,
      state,
      district,
      status:statusInt,
      meta_1: meta1,
      meta_2: meta2,
      meta_3: meta3,
      created_by: createdBy,
    });

    return res.status(200).json({
      message: "Enrolled successfully",
      data: newEnroll,
    });
  } catch (err) {
    console.log("Enroll error:", err);
    return res.status(500).send("Unable to enroll");
  }
};



exports.list = async (req, res) => {
  try {
    const result = await enrollTbl.findAll({
      attributes: [
        "id",
        "event_id",
        "full_name",
        "email_address",
        "mobile",
        "country",
        "state",
        "district",
        "status",
        "meta_1",
        "meta_2",
        "meta_3",
        "created_by",
        "created_at",
        "updated_by",
        "updated_at",
      ],
    });

    return res.status(200).json(result);
  } catch (err) {
    return res.status(501).send("error in fetching enrolled list", err);
  }
};

exports.getEnroll = async (req, res) => {
  const id = req.params.eventId;
  const email = req.params.emailAddress;
  console.log("event id", id);
  try {
     console.log("Received addEnroll request with body:", req.body);
    const result = await enrollTbl.findOne({
      attributes: [
        "id",
        "event_id",
        "full_name",
        "email_address",
        "mobile",
        "country",
        "state",
        "district",
        "status",
        "meta_1",
        "meta_2",
        "meta_3",
        "created_by",
        "created_at",
        "updated_by",
        "updated_at",
      ],
      where: { event_id: id, email_address: email },
    });
   if(result==null){
  return res.status(200).json({}); // return empty object instead of array
}

        

    let values = {
      id: result.id,
      eventId: result.event_id,
      fullName: result.full_name,
      emailAddress: result.email_address,
      mobile: result.mobile,
      country: result.country,
      state: result.state,
      district: result.district,
      status: result.status,
       meta1: result.meta_1,
  meta2: result.meta_2,
  meta3: result.meta_3,

      createdBy: result.created_by,
      createdAt: result.created_at,
      updatedBy: result.updated_by,
      updatedAt: result.updated_at,
    };

    return res.status(200).json(values);
    
    console.log("Enrollment added successfully:", savedEnroll);
  } catch (err) {
    return res.status(501).send(err);
  }
};

exports.updateEnroll = async (req, res) => {
  console.log("Updating ID:", req.params.enrollId);
  console.log("Body:", req.body);

  const {
    fullName,
    emailAddress,
    mobile,
    country,
    state,
    district,
    status,
    meta1,
    meta2,
    meta3,
    updatedBy,
  } = req.body;
 const statusInt = parseInt(status, 10);
  let values = {
    full_name: fullName,
    email_address: emailAddress,
    mobile: mobile,
    country: country,
    state: state,
    district: district,
    status: statusInt,
    meta_1: meta1,
    meta_2: meta2,
    meta_3: meta3,
    updated_by: updatedBy,
    updated_at: new Date(),
  };

  try {
    // Update row
    const result = await enrollTbl.update(values, {
      where: { id: req.params.enrollId },
    });

    if (result[0] === 0) {
      return res.status(404).json({ message: "No record updated" });
    }

    // Fetch updated row
    const updatedRow = await enrollTbl.findOne({
      where: { id: req.params.enrollId },
    });

    return res.status(200).json(updatedRow);
  } catch (err) {
    console.log("Update error:", err);
    return res.status(501).send(err);
  }
};
