'use client'

import { useRef, type MouseEvent } from 'react'

export function useHorizontalDragScroll(speed = 1.5) {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const isDraggingRef = useRef(false)
    const startXRef = useRef(0)
    const scrollLeftRef = useRef(0)

    const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
        if (e.button !== 0 || !containerRef.current) return

        isDraggingRef.current = true
        startXRef.current = e.pageX - containerRef.current.offsetLeft
        scrollLeftRef.current = containerRef.current.scrollLeft
    }

    const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!isDraggingRef.current || !containerRef.current) return

        e.preventDefault()
        const x = e.pageX - containerRef.current.offsetLeft
        const walk = (x - startXRef.current) * speed
        containerRef.current.scrollLeft = scrollLeftRef.current - walk
    }

    const stopDragging = () => {
        isDraggingRef.current = false
    }

    return {
        containerRef,
        dragHandlers: {
            onMouseDown,
            onMouseMove,
            onMouseUp: stopDragging,
            onMouseLeave: stopDragging,
        },
    }
}