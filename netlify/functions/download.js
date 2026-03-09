const instagram = require('./handlers/instagram');
const youtube = require('./handlers/youtube');
const googleDrive = require('./handlers/googleDrive');
const googleImage = require('./handlers/googleImage');

exports.handler = async (event, context) => {
    // Security: Method Check
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    const { url } = JSON.parse(event.body);
    if (!url) return { statusCode: 400, body: JSON.stringify({ error: "URL is required" }) };

    try {
        let result;
        if (url.includes("instagram.com")) {
            result = await instagram.handle(url);
        } else if (url.includes("youtube.com") || url.includes("youtu.be")) {
            result = await youtube.handle(url);
        } else if (url.includes("drive.google.com")) {
            result = await googleDrive.handle(url);
        } else if (url.match(/\.(jpeg|jpg|gif|png|webp)$/) || url.includes("images.google")) {
            result = await googleImage.handle(url);
        } else {
            throw new Error("Platform not supported");
        }

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(result)
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message || "Internal Server Error" })
        };
    }
};
/* ============================================
   Netlify Serverless Function
   Download endpoint stub
   ============================================ */

exports.handler = async (event) => {
    // CORS headers
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Content-Type': 'application/json',
    };

    // Handle preflight
    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers, body: '' };
    }

    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ message: 'Method not allowed' }),
        };
    }

    try {
        const { url, platform } = JSON.parse(event.body || '{}');

        if (!url) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ message: 'URL is required' }),
            };
        }

        // ============================================
        // TODO: Implement actual download logic here
        // Use libraries like:
        //   - ytdl-core (YouTube)
        //   - instagram-url-direct (Instagram)
        //   - googleapis (Google Drive)
        //   - node-fetch (Google Images)
        // ============================================

        // Demo response for UI testing
        const demoResponse = {
            title: 'Sample Media Content — HD Quality',
            author: '@creator',
            thumbnail: 'https://picsum.photos/640/360',
            duration: '3:45',
            quality: '1080p',
            fileSize: '24.5 MB',
            format: 'MP4',
            filename: 'download.mp4',
            downloadUrl: url,
            qualities: [
                { label: '1080p', size: '24.5 MB', url: url },
                { label: '720p', size: '15.2 MB', url: url },
                { label: '480p', size: '8.7 MB', url: url },
                { label: '360p', size: '5.1 MB', url: url },
            ],
        };

        // Simulate processing delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify(demoResponse),
        };

    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({
                message: error.message || 'Internal server error',
            }),
        };
    }
};
