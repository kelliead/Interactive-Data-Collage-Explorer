"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DataPointDot } from "@/components/data-point-dot"
import Image from "next/image"
import type { DataPoint } from "@/app/page"

interface CollageViewerProps {
  dataPoints: DataPoint[]
  onDataPointClick: (dataPoint: DataPoint) => void
  selectedDataPoint: DataPoint | null
  isEditMode: boolean
  onCreateDataPoint: (x: number, y: number) => void
  onDataPointMove: (dataPointId: string, newX: number, newY: number) => void
  onEditDataPoint: (dataPoint: DataPoint) => void
}

export function CollageViewer({
  dataPoints,
  onDataPointClick,
  selectedDataPoint,
  isEditMode,
  onCreateDataPoint,
  onDataPointMove,
  onEditDataPoint,
}: CollageViewerProps) {
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      // Only allow panning if we're not clicking on a dot or in edit mode
      if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === "IMG") {
        if (!isEditMode) {
          setIsDragging(true)
          setDragStart({
            x: e.clientX - position.x,
            y: e.clientY - position.y,
          })
        }
      }
    },
    [position, isEditMode],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isDragging && !isEditMode) {
        setPosition({
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y,
        })
      }
    },
    [isDragging, dragStart, isEditMode],
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? 0.9 : 1.1
      const newScale = Math.max(0.5, Math.min(5, scale * delta))
      setScale(newScale)
    },
    [scale],
  )

  const handleImageClick = useCallback(
    (e: React.MouseEvent) => {
      if (!isEditMode || isDragging) return

      const imageElement = imageRef.current
      if (!imageElement) return

      const rect = imageElement.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100

      onCreateDataPoint(x, y)
    },
    [isEditMode, isDragging, onCreateDataPoint],
  )

  const zoomIn = () => setScale((prev) => Math.min(5, prev * 1.2))
  const zoomOut = () => setScale((prev) => Math.max(0.5, prev / 1.2))
  const resetView = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-white">
      {/* Controls */}
      <div className="absolute top-4 left-4 z-20 flex flex-col space-y-2">
        <Button variant="outline" size="icon" onClick={zoomIn} className="bg-white shadow-md hover:bg-gray-50">
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={zoomOut} className="bg-white shadow-md hover:bg-gray-50">
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={resetView} className="bg-white shadow-md hover:bg-gray-50">
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      {/* Instructions */}
      <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm text-gray-600 shadow-md">
        <p className="font-medium mb-1">Navigation:</p>
        <p>• {isEditMode ? "Disabled in edit mode" : "Drag to pan"} • Zoom • Click dots to explore</p>
        {isEditMode && (
          <div className="text-blue-600 font-medium mt-1">
            <p>• Click anywhere to add new data points</p>
            <p>• Drag any dot to reposition it</p>
            <p>• Click edit button to customize dots (including adding numbers)</p>
          </div>
        )}
      </div>

      {/* Collage Container */}
      <div
        ref={containerRef}
        className={`w-full h-full ${isEditMode ? "cursor-crosshair" : "cursor-grab"} ${isDragging ? "cursor-grabbing" : ""}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <div
          className="relative transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          {/* Main Collage Image */}
          <div ref={imageRef} className="relative bg-white" onClick={handleImageClick}>
            <Image
              src="/collage-clean.png"
              alt=" Research Data Collage"
              width={1200}
              height={800}
              className="block mx-auto select-none"
              draggable={false}
              priority
            />

            {/* Data Points */}
            {dataPoints.map((dataPoint) => (
              <DataPointDot
                key={dataPoint.id}
                dataPoint={dataPoint}
                isSelected={selectedDataPoint?.id === dataPoint.id}
                isEditMode={isEditMode}
                onClick={() => onDataPointClick(dataPoint)}
                onMove={onDataPointMove}
                onEdit={() => onEditDataPoint(dataPoint)}
                scale={scale}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
