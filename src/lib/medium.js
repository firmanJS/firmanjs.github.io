const MEDIUM_USERNAME = 'firmanabdulhakim';
const MEDIUM_RSS_URL = `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`;

const isSafeUrl = (value, hostPattern) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && hostPattern.test(url.hostname);
  } catch {
    return false;
  }
};

export async function fetchMediumPosts() {
  try {
    const response = await fetch(MEDIUM_RSS_URL);
    const data = await response.json();
    if (data.status !== 'ok') return [];
    return data.items
      .filter(item => isSafeUrl(item.link, /(^|\.)medium\.com$/))
      .slice(0, 6)
      .map(item => ({
        title: item.title,
        link: item.link,
        thumbnail: isSafeUrl(item.thumbnail, /(^|\.)(medium\.com|mediumcdn\.com|cdn-images-\d\.medium\.com)$/) ? item.thumbnail : '',
        description: item.description.replace(/<[^>]*>/g, '').slice(0, 200) + '...',
        pubDate: new Date(item.pubDate).toLocaleDateString('id-ID', {
          year: 'numeric', month: 'long', day: 'numeric'
        }),
        categories: item.categories || [],
      }));
  } catch {
    return [];
  }
}
