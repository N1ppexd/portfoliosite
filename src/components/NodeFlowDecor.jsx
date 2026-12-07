// Decorative node clusters that sit on the nodeFlow showcase card's border.
// Each cluster is its own fixed-size SVG so nodes never stretch with the card.
// The horizontal centre line of each SVG (y = 24) lines up with the card border.

const BLUE = '#5aa9f5'
const GREEN = '#6fd08c'
const YELLOW = '#ffd166'
const VIOLET = '#c4b5fd'

function Link({ d }) {
  return (
    <>
      <path className="nodeflow-decor__link" d={d} />
      <path className="nodeflow-decor__flow" d={d} />
    </>
  )
}

export function NodeFlowDecor() {
  return (
    <div aria-hidden="true" className="nodeflow-decor">
      {/* Top left: a node feeding a process box along the top border. */}
      <svg className="nodeflow-decor__cluster nodeflow-decor__cluster--top-left" viewBox="0 0 132 48">
        <Link d="M14 24 H96" />
        <circle className="nodeflow-decor__node nodeflow-decor__node--pulse" cx="14" cy="24" fill={BLUE} r="7" />
        <rect className="nodeflow-decor__node" fill={GREEN} height="16" rx="4" width="32" x="96" y="16" />
      </svg>

      {/* Top right: a box leading into a decision; one branch follows the border,
          the other drops into the card's padding, away from the carousel controls. */}
      <svg className="nodeflow-decor__cluster nodeflow-decor__cluster--top-right" viewBox="0 0 170 60">
        <Link d="M32 24 H82" />
        <Link d="M98 24 H150" />
        <Link d="M90 34 V48 H150" />
        <rect className="nodeflow-decor__node" fill={VIOLET} height="16" rx="4" width="30" x="2" y="16" />
        <path className="nodeflow-decor__node" d="M90 14 L100 24 L90 34 L80 24 Z" fill={YELLOW} />
        <circle className="nodeflow-decor__node" cx="156" cy="24" fill={GREEN} r="6" />
        <circle className="nodeflow-decor__node nodeflow-decor__node--pulse" cx="156" cy="48" fill={BLUE} r="6" />
      </svg>

      {/* Bottom right: a short chain ending in a terminator pill. */}
      <svg className="nodeflow-decor__cluster nodeflow-decor__cluster--bottom-right" viewBox="0 0 176 48">
        <Link d="M10 24 H74" />
        <Link d="M74 24 H134" />
        <circle className="nodeflow-decor__node" cx="10" cy="24" fill={VIOLET} r="6" />
        <circle className="nodeflow-decor__node nodeflow-decor__node--pulse" cx="74" cy="24" fill={YELLOW} r="7" />
        <rect className="nodeflow-decor__node" fill={GREEN} height="18" rx="9" width="40" x="134" y="15" />
      </svg>

      {/* Bottom left: a lone link hanging below the card. */}
      <svg className="nodeflow-decor__cluster nodeflow-decor__cluster--bottom-left" viewBox="0 0 96 48">
        <Link d="M10 24 H40 V40 H80" />
        <circle className="nodeflow-decor__node" cx="10" cy="24" fill={BLUE} r="6" />
        <circle className="nodeflow-decor__node" cx="84" cy="40" fill={VIOLET} r="5" />
      </svg>
    </div>
  )
}
