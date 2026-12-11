import { useId, useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'

export type GalleryImage = {
  src: string
  alt: string
  caption: string
}

type ProjectGalleryProps = {
  title: string
  images: readonly [GalleryImage, ...GalleryImage[]]
  labels: {
    screenshots: string
    previous: string
    next: string
    fullSize: string
    newTab: string
  }
}

export function ProjectGallery({ title, images, labels }: ProjectGalleryProps) {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{
    pointerId: number
    startX: number
    startScroll: number
    startIndex: number
  } | null>(null)
  const trackId = useId()
  const [index, setIndex] = useState(0)
  const active = images[index]
  const lastIndex = images.length - 1

  const showImage = (next: number) => {
    const element = track.current
    if (!element) return

    const wraps = next < 0 || next > lastIndex
    const position = (next + images.length) % images.length
    element.scrollTo({
      left: element.clientWidth * position,
      behavior: wraps ? 'instant' : 'auto',
    })
  }

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (lastIndex === 0 || event.pointerType !== 'mouse' || event.button !== 0) return

    const element = event.currentTarget
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: element.scrollLeft,
      startIndex: index,
    }
    element.setPointerCapture(event.pointerId)
    element.dataset.dragging = 'true'
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (current?.pointerId !== event.pointerId) return

    event.currentTarget.scrollLeft = current.startScroll + current.startX - event.clientX
  }

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (current?.pointerId !== event.pointerId) return

    const distance = current.startX - event.clientX
    const threshold = Math.min(48, event.currentTarget.clientWidth * 0.18)
    const step = event.type === 'pointerup' && Math.abs(distance) >= threshold
      ? Math.sign(distance)
      : 0

    drag.current = null
    delete event.currentTarget.dataset.dragging
    showImage(current.startIndex + step)
  }

  return (
    <figure className="project-captures" aria-label={`${labels.screenshots}: ${title}`}>
      <div
        className="project-captures-track"
        id={trackId}
        ref={track}
        role="group"
        aria-label={labels.screenshots}
        tabIndex={lastIndex > 0 ? 0 : undefined}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onScroll={(event) => {
          if (drag.current) return

          const { scrollLeft, clientWidth } = event.currentTarget
          if (clientWidth > 0) {
            setIndex(Math.max(0, Math.min(Math.round(scrollLeft / clientWidth), lastIndex)))
          }
        }}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

          event.preventDefault()
          showImage(index + (event.key === 'ArrowLeft' ? -1 : 1))
        }}
      >
        {images.map((image, position) => (
          <div className="project-capture" key={image.src} aria-hidden={position !== index}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" draggable={false} />
          </div>
        ))}
      </div>

      <figcaption className="project-captures-footer">
        {lastIndex > 0 && (
          <div className="project-captures-navigation">
            <button
              type="button"
              aria-controls={trackId}
              aria-label={labels.previous}
              onClick={() => showImage(index - 1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span aria-hidden="true">{index + 1} / {images.length}</span>
            <button
              type="button"
              aria-controls={trackId}
              aria-label={labels.next}
              onClick={() => showImage(index + 1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
        <a
          className="project-capture-original"
          href={active.src}
          target="_blank"
          rel="noreferrer"
          aria-label={`${labels.fullSize}: ${active.alt} (${labels.newTab})`}
        >
          {labels.fullSize}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <p aria-live="polite" aria-atomic="true">{active.caption}</p>
      </figcaption>
    </figure>
  )
}
