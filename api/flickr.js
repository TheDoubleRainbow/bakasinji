'use strict';

const replies = {
    like: 'Такоє',
    ukraine: 'Ось вона рідна ненька',
    europe: 'Європа у всій своїй красі'
};

async function loadRandom(query, ctx, type) {
    const reply = replies[type];
    const apiKey = process.env.FLICKR_API_KEY;
    if (!reply || !apiKey) return;

    const url = new URL('https://www.flickr.com/services/rest/');
    url.search = new URLSearchParams({
        method: 'flickr.photos.search',
        api_key: apiKey,
        text: query,
        sort: 'interestingness-desc',
        format: 'json',
        nojsoncallback: '1'
    });

    try {
        const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error('Flickr HTTP status ' + response.status);
        const result = await response.json();
        if (result.stat !== 'ok') throw new Error('Flickr error ' + result.code);
        const photos = result.photos.photo;
        if (!photos.length) return;

        const photo = photos[Math.floor(Math.random() * photos.length)];
        await ctx.reply(reply + ' - https://www.flickr.com/photos/' + photo.owner + '/' + photo.id);
    } catch (error) {
        console.error('Flickr photo search failed', error.message);
    }
}

module.exports = { loadRandom };
