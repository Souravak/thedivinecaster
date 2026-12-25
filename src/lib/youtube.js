// Accepts youtu.be, watch, shorts, live and embed links. Returns null for anything else.
export function youtubeId(link) {
  const match = /^\s*(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:[^#\s]*&)?v=))([\w-]{11})(?![\w-])/.exec(String(link || ''));
  return match ? match[1] : null;
}
