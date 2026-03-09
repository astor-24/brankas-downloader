const ytdl = require('ytdl-core');

exports.handle = async (url) => {
    const info = await ytdl.getInfo(url);
    const format = ytdl.chooseFormat(info.formats, { quality: 'highestvideo', filter: 'audioandvideo' });
    
    return {
        platform: "youtube",
        type: "video",
        title: info.videoDetails.title,
        thumbnail: info.videoDetails.thumbnails[0].url,
        hd_download_url: format.url,
        quality: format.qualityLabel,
        size: null, // ytdl doesn't always provide size without content-length header
        duration: info.videoDetails.lengthSeconds + "s",
        error: null
    };
};
