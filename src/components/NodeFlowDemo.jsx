import { useEffect, useRef } from 'react'
import { DARK_THEME, mountFlowchart, parseText } from '@n1ppe/nodeflow/flowchart'

// A live flowchart from the published @n1ppe/nodeflow package: a visitor's
// path from reading this portfolio to hiring me.
const chart = parseText(`
Read portfolio :: start
Read portfolio -> Interested?
Interested? :: decision
Interested? -> Read portfolio | No
Interested? -> Get in touch | Yes
Get in touch -> Hire me!
Hire me! :: end
`)

// A staircase in two rows, with gaps wide enough for the router to attach
// links to the sides of nodes.
const positions = {
  'Read portfolio': { x: -145, y: -36 },
  'Interested?': { x: 35, y: -36 },
  'Get in touch': { x: 35, y: 50 },
  'Hire me!': { x: 175, y: 50 },
}

// The No link would share the forward link's straight path, so it loops
// back over the top instead.
const loopBack = [
  { x: 35, y: -88 },
  { x: -145, y: -88 },
]

const pipeline = {
  nodes: chart.nodes.map((node) => ({ ...node, ...positions[node.id] })),
  links: chart.links.map((link) =>
    link.label === 'No' ? { ...link, waypoints: loopBack } : link,
  ),
}

// The card's editor colours: dark ink, violet accent, and the border decor's node colours.
const theme = {
  ...DARK_THEME,
  background: '#191a35',
  nodeText: '#14152b',
  selected: '#c4b5fd',
  selectedText: '#e4dcff',
  highlight: '#f4f2ff',
  group: '#c4b5fd',
  marqueeFill: '#c4b5fd22',
  palette: ['#5aa9f5', '#c4b5fd', '#6fd08c', '#ffd166'],
  kinds: {
    ...DARK_THEME.kinds,
    start: '#6fd08c',
    end: '#c4b5fd',
    decision: '#ffd166',
    io: '#5aa9f5',
  },
}

// The FlowChart component's fitView keeps 60px of padding, too much for a
// phone-width card, so the chart is mounted directly to fit with a small margin.
const FIT_PADDING = 16

// Holding a node reports through onHoldChange, so the showcase can pause its
// rotation mid-drag. Pass a stable function: a new one remounts the chart.
export default function NodeFlowDemo({ onHoldChange }) {
  const wrapperRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    const view = mountFlowchart(canvas)
    const { editor } = view
    editor.theme = theme
    editor.readOnly = true
    editor.loadGraph(pipeline)

    // The chart is read-only, so it is described instead of being a tab stop.
    canvas.tabIndex = -1

    // The library turns off every browser touch gesture on its canvas. The
    // stylesheet's touch-action applies instead, and a held node blocks them below.
    canvas.style.removeProperty('touch-action')

    // The canvas zooms on every wheel event; let the page scroll unless Ctrl
    // (or a trackpad pinch, which sets ctrlKey) asks for zoom.
    const handleWheel = (event) => {
      if (!event.ctrlKey && !event.metaKey) event.stopPropagation()
    }
    wrapper.addEventListener('wheel', handleWheel, { capture: true })

    // A pointer that lands on a node drags it. Any other touch is kept from the
    // chart, so it scrolls, pinch-zooms or swipes the showcase instead of
    // panning or zooming the chart.
    let heldPointer = null
    const isOnNode = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect()
      return editor.pickNode(clientX - rect.left, clientY - rect.top) !== null
    }
    const handlePointerDown = (event) => {
      if (heldPointer === null && event.isPrimary && isOnNode(event.clientX, event.clientY)) {
        heldPointer = event.pointerId
        onHoldChange?.(true)
        return
      }
      if (event.pointerType !== 'touch') return
      event.stopPropagation()
      // A tap beside the nodes clears the selection, as a click there does.
      if (heldPointer === null) editor.select(null)
    }
    const handlePointerEnd = (event) => {
      if (event.pointerId !== heldPointer) return
      heldPointer = null
      onHoldChange?.(false)
    }
    // The finger dragging a node must not also scroll the page or swipe to
    // the next showcase project.
    const handleTouchStart = (event) => {
      const touch = event.touches[0]
      const holdsNode = heldPointer !== null ||
        (event.touches.length === 1 && isOnNode(touch.clientX, touch.clientY))
      if (!holdsNode) return
      if (event.cancelable) event.preventDefault()
      event.stopPropagation()
    }
    wrapper.addEventListener('pointerdown', handlePointerDown, { capture: true })
    window.addEventListener('pointerup', handlePointerEnd)
    window.addEventListener('pointercancel', handlePointerEnd)
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false })

    // Fit once the canvas has its size, and again whenever the card resizes.
    // The view's own observer resizes the canvas first, so fit on the next frame.
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => editor.fitView(FIT_PADDING))
    })
    observer.observe(wrapper)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      wrapper.removeEventListener('wheel', handleWheel, { capture: true })
      wrapper.removeEventListener('pointerdown', handlePointerDown, { capture: true })
      window.removeEventListener('pointerup', handlePointerEnd)
      window.removeEventListener('pointercancel', handlePointerEnd)
      canvas.removeEventListener('touchstart', handleTouchStart)
      if (heldPointer !== null) onHoldChange?.(false)
      view.destroy()
    }
  }, [onHoldChange])

  return (
    <div className="nodeflow-demo" ref={wrapperRef}>
      <canvas
        aria-label="Live nodeFlow flowchart: Read portfolio leads to the decision Interested?. No loops back to Read portfolio; Yes leads to Get in touch, then Hire me!"
        ref={canvasRef}
        role="img"
      />
      <p aria-hidden="true" className="nodeflow-demo__hint">
        Live <code>@n1ppe/nodeflow</code> · drag the nodes
      </p>
    </div>
  )
}
