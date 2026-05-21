const cloudinary = require("../config/cloudinary");



// UPLOAD FILE
exports.uploadToCloudinary = async (filePath) => {

    const result = await cloudinary.uploader.upload(

        filePath,

        {
            resource_type: "auto"
        }

    );

    return result;
};
