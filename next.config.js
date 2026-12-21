/** @type {import("next").NextConfig} */
module.exports = {
  output: "export",
  trailingSlash: false,
  images: {
    loader: "custom",
    loaderFile: "./lib/cloudinary.ts",
    deviceSizes: [384, 540, 768, 1080, 1440, 1920],
    imageSizes: [96, 192, 256],
  },
};
