import checked from '../data/videos.json';
import { readAll } from './backend';
import { youtubeId } from './youtube';

// `flag` is the field in controller/trending_controller, `doc` the document in videolink.
export const channels = [
  { flag: 'tdc', doc: 'tdclink', name: 'TheDIVINEcasteR', url: 'https://www.youtube.com/thedivinecaster' },
  { flag: 'dg', doc: 'dglink', name: 'DIVINES GAMING', url: 'https://www.youtube.com/@divinesgaming' },
  { flag: 'srvtv', doc: 'srvtvlink', name: 'SRV Travel Vlogs', url: 'https://www.youtube.com/@srvtravelvlogs' },
  { flag: 'dmh', doc: 'dmhlink', name: 'MUSIC HEART', url: 'https://www.youtube.com/@musicheart-dvn' },
  { flag: 'dpcs', doc: 'dpcslink', name: 'DIVINES PC SUPPORT', url: 'https://www.youtube.com/@divinespcsupport3960' },
  { flag: 'dch', doc: 'dchlink', name: 'DIVINES COOKING HUB' },
];

export async function loadVideos() {
  const [links, controller] = await Promise.all([readAll('videolink'), readAll('controller')]);
  const lists = Object.fromEntries(links.map((d) => [d.id, d.data]));
  const shown = controller.find((d) => d.id === 'trending_controller')?.data || {};
  return channels.filter((c) => shown[c.flag] === true).map((channel) => {
    const seen = new Set();
    const videos = Object.entries(lists[channel.doc] || {})
      .sort(([a], [b]) => Number(b) - Number(a))
      .map(([, link]) => youtubeId(link))
      // A link added since the last check has no entry yet, so it is shown.
      .filter((id) => id && checked[id]?.ok !== false && !seen.has(id) && seen.add(id))
      .map((id) => ({ id, title: checked[id]?.title || `${channel.name} video` }));
    return { ...channel, videos };
  });
}
