import {
  faDiscord, faFacebookF, faInstagram, faLinkedinIn, faTelegram, faThreads, faWhatsapp, faXTwitter, faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import { faMugHot } from '@fortawesome/free-solid-svg-icons';

// `key` is the document in the Firestore `data` collection, `stats` are its fields.
export const profiles = [
  { key: 'youtubetdc', name: 'YouTube', handle: 'TheDIVINEcasteR', url: 'https://www.youtube.com/thedivinecaster', icon: faYoutube, action: 'Subscribe', note: 'Tech talks, unboxing and reviews. Since February 2017.', stats: { subscribers: 'subscribers', videos: 'videos', views: 'views' } },
  { key: 'youtubedg', name: 'YouTube', handle: 'DIVINES GAMING', url: 'https://www.youtube.com/@divinesgaming', icon: faYoutube, action: 'Subscribe', note: 'Gaming and play. Since December 2019.', stats: { subscribers: 'subscribers', videos: 'videos', views: 'views' } },
  { key: 'youtubesrv', name: 'YouTube', handle: 'SRV Travel Vlogs', url: 'https://www.youtube.com/@srvtravelvlogs', icon: faYoutube, action: 'Subscribe', note: 'Rides, roads and travel.' },
  { key: 'youtubemusic', name: 'YouTube', handle: 'MUSIC HEART', url: 'https://www.youtube.com/@musicheart-dvn', icon: faYoutube, action: 'Subscribe', note: 'Bass-boosted remixes.' },
  { key: 'youtubesupport', name: 'YouTube', handle: 'DIVINES PC SUPPORT', url: 'https://www.youtube.com/@divinespcsupport3960', icon: faYoutube, action: 'Subscribe', note: 'Help with computer problems.' },
  { key: 'youtubegarage', name: 'YouTube', handle: 'Mamante Garage', url: 'https://www.youtube.com/@MamanteGarage', icon: faYoutube, action: 'Subscribe', note: 'AI channel. Car tips and facts in Malayalam.' },
  { key: 'youtubevandi', name: 'YouTube', handle: 'Vandi Pranthan Kerala', url: 'https://www.youtube.com/@KLVandiPranthan', icon: faYoutube, action: 'Subscribe', note: 'AI channel. Imaginary vehicles and wild what-ifs.' },
  { key: 'youtubelokam', name: 'YouTube', handle: 'Tech Lokam Daily', url: 'https://www.youtube.com/@techlokamdaily', icon: faYoutube, action: 'Subscribe', note: 'AI channel. Daily tech news in Malayalam.' },
  { key: 'youtubefacts', name: 'YouTube', handle: 'Facts in Frames', url: 'https://www.youtube.com/channel/UC9Lz_yi387Kna6C24C1_y2w', icon: faYoutube, action: 'Subscribe', note: 'AI channel. Surprising facts about your brain and body.' },
  { key: 'instagram', name: 'Instagram', handle: '@thedivinecaster', url: 'https://www.instagram.com/thedivinecaster', icon: faInstagram, action: 'Follow', stats: { followers: 'followers', posts: 'posts', following: 'following' } },
  { key: 'threads', name: 'Threads', handle: '@thedivinecaster', url: 'https://www.threads.net/@thedivinecaster', icon: faThreads, action: 'Follow', stats: { threads: 'threads', replies: 'replies', reposts: 'reposts' } },
  { key: 'x', name: 'X', handle: '@thedivinecaster', url: 'https://twitter.com/thedivinecaster', icon: faXTwitter, action: 'Follow', stats: { followers: 'followers', tweets: 'posts', retweets: 'reposts' } },
  { key: 'telegram', name: 'Telegram', handle: 'thedivinecastertelegram', url: 'https://t.me/thedivinecastertelegram', icon: faTelegram, action: 'Join channel', stats: { subscribers: 'subscribers', messages: 'messages', admin: 'admins' } },
  { key: 'whatsapp', name: 'WhatsApp', handle: 'TheDIVINEcasteR channel', url: 'https://whatsapp.com/channel/0029VaA8FXd0LKZEC4MqFZ2S', icon: faWhatsapp, action: 'Join channel', stats: { followers: 'followers', posts: 'posts', likes: 'likes' } },
  { key: 'discord', name: 'Discord', handle: 'TheDIVINEcasteR server', url: 'https://discord.gg/WS44EXtvmA', icon: faDiscord, action: 'Join server', stats: { friends: 'friends', channels: 'channels', likes: 'likes' } },
  { key: 'facebook', name: 'Facebook', handle: 'tdcthedivinecaster', url: 'https://www.facebook.com/tdcthedivinecaster', icon: faFacebookF, action: 'Connect', stats: { friends: 'friends', posts: 'posts', likes: 'likes' } },
  { key: 'linkedin', name: 'LinkedIn', handle: 'srvak', url: 'https://www.linkedin.com/in/srvak', icon: faLinkedinIn, action: 'Connect', stats: { connections: 'connections', posts: 'posts', likes: 'likes' } },
];

export const coffee = { name: 'Buy Me a Coffee', url: 'https://www.buymeacoffee.com/souravak', icon: faMugHot };
