// Draws a Font Awesome icon definition as plain SVG, without the Font Awesome runtime.
export default function Icon({ icon }) {
  const [width, height, , , path] = icon.icon;
  return <svg viewBox={`0 0 ${width} ${height}`} height="1em" fill="currentColor" aria-hidden="true"><path d={path} /></svg>;
}
