export function generateGradientColors() {
  const hue = Math.floor(Math.random() * 360);
  const saturation = Math.floor(Math.random() * 30) + 60; // 60–90% to get in the range of
  const lightness = Math.floor(Math.random() * 20) + 45;  // 45–65% range of 45-65

  const color1 = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  const color2 = `hsl(${(hue + 15) % 360}, ${saturation}%, ${lightness + 10}%)`;

  return [color1, color2];
}

export function getInitials(name:string) {
  if (!name) return "";

  // regex to get string from a whitespace
  const parts = name.trim().split(/\s+/);
  let initials = parts
    .map(word => word[0]?.toUpperCase())
    .join("");
    console.log('initials', initials);
  return initials.slice(0, 2); 
}