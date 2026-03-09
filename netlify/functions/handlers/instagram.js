const axios = require('axios');

exports.handle = async (url) => {
    // Note: Scrapping IG membutuhkan header user-agent yang valid
    const cleanUrl = url.split('?')[0] + "?__a=1&__d=dis";
    const response = await axios.get(cleanUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/91.0.4472.124 Safari/537.36' }
    });

    const media = response.data.graphql.shortcode_media;
    return {
        platform: "instagram",
        type: media.is_video ? "video" : "image",
        title: media.edge_media_to_caption.edges[0]?.node.text || "Instagram Media",
        thumbnail: media.display_url,
        hd_download_url: media.is_video ? media.video_url : media.display_url,
        quality: "HD",
        error: null
    };
};
