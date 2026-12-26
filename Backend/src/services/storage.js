let imageKitClient;

const getImageKit = async () => {
    if (!imageKitClient) {
        const { default: ImageKit } = await import('@imagekit/nodejs');

        imageKitClient = new ImageKit({
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY
        });
    }

    return imageKitClient;
};

module.exports = getImageKit;