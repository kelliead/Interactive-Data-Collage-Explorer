"use client"

import { X, Edit2, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { DataPoint } from "@/app/page"

interface SidebarProps {
  selectedDataPoint: DataPoint | null
  onClose: () => void
  isEditMode: boolean
  onEdit: () => void
}

export function Sidebar({ selectedDataPoint, onClose, isEditMode, onEdit }: SidebarProps) {
  if (!selectedDataPoint) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-6 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
          <p className="text-sm">Click on any dot to explore the research notes and analysis.</p>
          {isEditMode && (
            <p className="text-xs text-blue-600 mt-2">
              In edit mode, you can also click anywhere on the collage to add new data points.
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">Research Notes</h2>
        <div className="flex items-center space-x-2">
          {isEditMode && selectedDataPoint.isUserCreated && (
            <Button variant="ghost" size="icon" onClick={onEdit} className="text-gray-500 hover:text-gray-700">
              <Edit2 className="w-4 h-4" />
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center space-x-3 mb-4">
            <div
              className="rounded-full border-2 border-white shadow-sm flex-shrink-0"
              style={{
                width: `${selectedDataPoint.size}px`,
                height: `${selectedDataPoint.size}px`,
                backgroundColor: selectedDataPoint.color,
              }}
            />
            <div className="flex-1">
              <h3 className="font-medium text-lg text-gray-900">{selectedDataPoint.title}</h3>
              <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                {selectedDataPoint.isUserCreated && (
                  <span className="flex items-center">
                    <User className="w-3 h-3 mr-1" />
                    User Created
                  </span>
                )}
                <span className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  {selectedDataPoint.updatedAt.toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="prose prose-sm text-gray-700">
            <p className="whitespace-pre-wrap">{selectedDataPoint.content}</p>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-500 space-y-1">
              <p>
                Position: {selectedDataPoint.x.toFixed(1)}%, {selectedDataPoint.y.toFixed(1)}%
              </p>
              <p>
                Created: {selectedDataPoint.createdAt.toLocaleDateString()} at{" "}
                {selectedDataPoint.createdAt.toLocaleTimeString()}
              </p>
              {selectedDataPoint.updatedAt.getTime() !== selectedDataPoint.createdAt.getTime() && (
                <p>
                  Updated: {selectedDataPoint.updatedAt.toLocaleDateString()} at{" "}
                  {selectedDataPoint.updatedAt.toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
