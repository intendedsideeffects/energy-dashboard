import { getAnnotations } from "../data/energy-annotations";

const wrapText = (text, maxLength) => {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;

    if (next.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });

  if (line) lines.push(line);

  return lines;
};

export const MapAnnotations = ({ width, height, year, countries, radius }) => {
  // Avoid overcrowding on smaller screens.
  if (width < 650) return null;

  const annotations = getAnnotations(year);

  const fontSize = 14;
  const titleSize = 16;
  const lineHeight = 19;
  const textWidth = 205;

  return (
    <g className="map-annotations" pointerEvents="none">
      {annotations.map((annotation) => {
        const country = countries.find((d) => d.country === annotation.country);

        if (!country || !country.position) return null;

        const [cx, cy] = country.position;
        const r = radius(country.total);

        const lines = wrapText(annotation.text, 28);

        const textHeight = titleSize + 10 + lines.length * lineHeight;

        // Individually defined relative positions.
        const [relativeX, relativeY] = annotation.position;

        const textX = Math.max(
          width * 0.2,
          Math.min(width - textWidth - 16, relativeX * width),
        );

        const textY = Math.max(
          24,
          Math.min(height - textHeight - 16, relativeY * height),
        );

        const textCenterX = textX + textWidth / 2;

        const startX = textCenterX > cx ? textX - 10 : textX + textWidth + 10;

        const startY = textY + 8;

        const dx = startX - cx;
        const dy = startY - cy;
        const distance = Math.hypot(dx, dy) || 1;

        const endX = cx + (dx / distance) * (r + 5);
        const endY = cy + (dy / distance) * (r + 5);

        const controlX = startX + (endX - startX) * 0.7;

        const controlY = startY;

        return (
          <g key={annotation.country} className="map-annotation">
            <path
              d={`
                M ${startX} ${startY}
                Q ${controlX} ${controlY}
                  ${endX} ${endY}
              `}
              fill="none"
              stroke="#242625"
              strokeWidth={0.9}
              opacity={0.75}
            />

            <text
              x={textX}
              y={textY}
              className="map-annotation-title"
              fontSize={titleSize}
              fontWeight={600}
            >
              {annotation.country}
            </text>

            <text
              x={textX}
              y={textY + 24}
              className="map-annotation-text"
              fontSize={fontSize}
              fontWeight={400}
            >
              {lines.map((line, i) => (
                <tspan key={i} x={textX} dy={i === 0 ? 0 : lineHeight}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </g>
  );
};
