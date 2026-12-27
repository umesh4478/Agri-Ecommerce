import express from "express";
import Address from "../models/addresses.js";
import protect from "../middleware/authMiddleware.js";

const router= express.Router();

router.post("/",protect,async(req, resp)=>{
    try{
        const{
            fullName,
            phone,
            pincode,
            house,
            area,
            landmark,
            city,
            state,
            addressType,
            coordinates,
        }= req.body;
        const newAddress= await Address.create({
            user:req.user.id,
           fullName,
           phone,
           pincode,
           house,
           area,
           landmark,
           city,
           state,
           addressType,
           coordinates,
        });
        resp.status(201).json({
            message:"address saved successfully ",
            address:newAddress,
        });
    }catch(error){
        resp.status(400).json({
            message:error.message,
        })
    }
});
// GET: Retrieve all addresses of logged-in user
router.get("/", protect, async (req, res) => {
  try {
    const addresses = await Address.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      addresses,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// DELETE: Delete an address
router.delete("/:id", protect, async (req, res) => {
  try {
    const address = await Address.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }
    res.status(200).json({
      message: "Address deleted successfully",
    });

  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

export default router;