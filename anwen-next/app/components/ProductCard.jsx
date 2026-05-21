// Card de produto com SVG-placeholder. Cada variant é uma silhueta diferente
// (vestido, blazer, camisa, conjunto, calça...) em gradiente da paleta Anwen.

const SHAPES = {
  dress: 'M120 80 L 180 80 L 195 130 L 205 360 L 95 360 L 105 130 Z',
  long: 'M125 80 L 175 80 L 185 130 L 220 360 L 80 360 L 115 130 Z',
  midi: 'M110 90 L 190 90 L 200 200 L 240 360 L 60 360 L 100 200 Z',
  blazer: 'M90 100 L 210 100 L 230 180 L 220 360 L 80 360 L 70 180 Z',
  shirt:
    'M150 90 C 120 90 110 130 115 170 C 118 200 130 240 130 290 L 130 360 L 170 360 L 170 290 C 170 240 182 200 185 170 C 190 130 180 90 150 90 Z',
  pants: 'M120 90 L 180 90 L 180 180 L 200 360 L 100 360 L 120 180 Z',
  trench: 'M95 90 L 205 90 L 220 200 L 210 360 L 90 360 L 80 200 Z',
  top: 'M110 100 L 190 100 L 205 180 L 95 180 Z',
  setTop: 'M110 90 L 190 90 L 200 180 L 100 180 Z',
  setBottom: 'M100 200 L 200 200 L 220 360 L 80 360 Z',
  set2Top: 'M110 100 L 190 100 L 200 180 L 100 180 Z',
  set2Bottom: 'M115 200 L 185 200 L 210 360 L 90 360 Z',
};

export default function ProductCard({
  name,
  meta,
  price,
  tag,
  shape = 'dress',
  gradient = ['#F2D7D5', '#E8C5B4'],
  href = '/colecao',
  gradId,
}) {
  const id = gradId || `g-${name.toLowerCase().replace(/\s+/g, '-')}`;
  const isSet = shape === 'set' || shape === 'set2';

  return (
    <a href={href} className="product">
      <div className="product-figure">
        {tag && <span className="product-tag">{tag}</span>}
        <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2={shape === 'midi' || shape === 'set' ? '1' : '0'} y2="1">
              <stop offset="0%" stopColor={gradient[0]} />
              <stop offset="100%" stopColor={gradient[1]} />
            </linearGradient>
          </defs>
          <rect width="300" height="400" fill={`url(#${id})`} />
          {isSet ? (
            <>
              <path d={SHAPES[shape === 'set' ? 'setTop' : 'set2Top']} fill="#FBF7F2" opacity=".55" />
              <path d={SHAPES[shape === 'set' ? 'setBottom' : 'set2Bottom']} fill="#FBF7F2" opacity=".5" />
            </>
          ) : (
            <path d={SHAPES[shape] || SHAPES.dress} fill="#FBF7F2" opacity=".55" />
          )}
          {shape === 'blazer' && (
            <path d="M150 100 L 150 360" stroke="#6B4F3F" strokeWidth=".5" opacity=".3" />
          )}
        </svg>
      </div>
      <h3 className="product-name italic">{name}</h3>
      <span className="product-meta">{meta}</span>
      {price && <span className="product-price">{price}</span>}
    </a>
  );
}
