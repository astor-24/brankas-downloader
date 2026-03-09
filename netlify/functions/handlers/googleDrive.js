exports.handle = async (url) => {
    const fileId = url.split('/d/')[1]?.split('/')[0];
    if (!fileId) throw new Error("Invalid Google Drive URL");

    return {
        platform: "google_drive",
        type: "file",
        title: "Drive File",
        thumbnail: `https://drive.google.com/thumbnail?id=${fileId}`,
        hd_download_url: `https://drive.google.com/uc?export=download&id=${fileId}`,
        quality: "Original",
        error: null
    };
};
