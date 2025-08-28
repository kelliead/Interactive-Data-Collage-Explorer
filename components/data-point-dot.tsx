"use client"

import React from "react"
import { useState, useRef, useCallback } from "react"
import { Edit2 } from "lucide-react"
import type { DataPoint } from "@/app/page"

interface DataPointDotProps {
  dataPoint: DataPoint
  isSelected: boolean
  isEditMode: boolean
  onClick: () => void
  onMove: (dataPointId: string, newX: number, newY: number) => void
  onEdit: () => void
  scale: number
}

export function DataPointDot({ dataPoint, isSelected, isEditMode, onClick, onMove, onEdit, scale }: DataPointDotProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, pointX: 0, pointY: 0 })
  const [currentPosition, setCurrentPosition] = useState({ x: dataPoint.x, y: dataPoint.y })
  const dotRef = useRef<HTMLButtonElement>(null)

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isEditMode) return

      e.stopPropagation()
      e.preventDefault()
      setIsDragging(true)
      setDragStart({
        x: e.clientX,
        y: e.clientY,
        pointX: dataPoint.x,
        pointY: dataPoint.y,
      })
      setCurrentPosition({ x: dataPoint.x, y: dataPoint.y })
    },
    [isEditMode, dataPoint.x, dataPoint.y],
  )

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !isEditMode) return

      e.preventDefault()

      // Much more sensitive movement calculation
      const deltaX = (e.clientX - dragStart.x) * 0.1 // Reduced sensitivity by 90%
      const deltaY = (e.clientY - dragStart.y) * 0.1 // Reduced sensitivity by 90%

      // Get the parent image container dimensions
      const imageContainer = dotRef.current?.parentElement
      if (!imageContainer) return

      const rect = imageContainer.getBoundingClientRect()

      // Calculate new position with much smaller increments
      const newX = Math.max(0, Math.min(100, dragStart.pointX + (deltaX / rect.width) * 100))
      const newY = Math.max(0, Math.min(100, dragStart.pointY + (deltaY / rect.height) * 100))

      setCurrentPosition({ x: newX, y: newY })
    },
    [isDragging, isEditMode, dragStart],
  )

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      // Only call onMove when we finish dragging
      onMove(dataPoint.id, currentPosition.x, currentPosition.y)
      setIsDragging(false)
    }
  }, [isDragging, onMove, dataPoint.id, currentPosition])

  // Add global mouse event listeners when dragging
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = "move"
      document.body.style.userSelect = "none"

      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
        document.body.style.cursor = ""
        document.body.style.userSelect = ""
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isDragging) {
      onClick()
    }
  }

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onEdit()
  }

  const dotSize = dataPoint.size || 12
  const displayX = isDragging ? currentPosition.x : dataPoint.x
  const displayY = isDragging ? currentPosition.y : dataPoint.y

  return (
    <div
      className="absolute"
      style={{
        left: `${displayX}%`,
        top: `${displayY}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <button
        ref={dotRef}
        className={`relative rounded-full border-2 border-white shadow-lg transition-all duration-200 hover:scale-110 focus:scale-110 focus:outline-none flex items-center justify-center ${
          isSelected ? "ring-4 ring-blue-200" : ""
        } ${isEditMode ? "cursor-move hover:ring-2 hover:ring-yellow-300" : "cursor-pointer"} ${
          isDragging ? "ring-2 ring-yellow-400 scale-110" : ""
        }`}
        style={{
          width: `${dotSize + 6}px`,
          height: `${dotSize + 6}px`,
          backgroundColor: dataPoint.color,
        }}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        title={dataPoint.title}
      >
        {/* Number display for any data point that has a number */}
        {dataPoint.number && (
          <span className="text-white font-semibold text-[8px] leading-none select-none pointer-events-none">
            {dataPoint.number}
          </span>
        )}
        <span className="sr-only">{dataPoint.title}</span>

        {/* Pulse animation for dots without numbers */}
        {!dataPoint.number && (
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-75"
            style={{ backgroundColor: dataPoint.color }}
          ></div>
        )}
      </button>

      {/* Edit button for all points in edit mode */}
      {isEditMode && (
        <button
          onClick={handleEditClick}
          className="absolute -top-2 -right-2 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors shadow-md"
          title="Edit data point"
        >
          <Edit2 className="w-3 h-3" />
        </button>
      )}
    </div>
  )
}
