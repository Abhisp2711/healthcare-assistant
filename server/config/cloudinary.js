const { v2: cloudinary } = require("cloudinary");

// Configures Cloudinary when credentials are available in the environment.
const configureCloudinary = () => {
  const {
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET
  } = process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    console.log("Cloudinary credentials not provided. Skipping Cloudinary setup.");
    return;
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET
  });

  console.log("Cloudinary configured successfully.");
};

module.exports = { cloudinary, configureCloudinary };
