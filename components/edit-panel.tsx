"use client"

import { useState } from "react"
import { X, Save, Trash2, Palette, Hash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { DataPoint } from "@/app/page"

interface EditPanelProps {
  dataPoint: DataPoint
  onSave: (dataPoint: DataPoint) => void
  onDelete: (dataPointId: string) => void
  onClose: () => void
}

const colorOptions = [
  { name: "Red", value: "#ef4444" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Green", value: "#10b981" },
  { name: "Purple", value: "#8b5cf6" },
  { name: "Orange", value: "#f97316" },
  { name: "Pink", value: "#ec4899" },
  { name: "Yellow", value: "#eab308" },
  { name: "Indigo", value: "#6366f1" },
]

export function EditPanel({ dataPoint, onSave, onDelete, onClose }: EditPanelProps) {
  const [title, setTitle] = useState(dataPoint.title)
  const [content, setContent] = useState(dataPoint.content)
  const [color, setColor] = useState(dataPoint.color)
  const [size, setSize] = useState(dataPoint.size)
  const [number, setNumber] = useState(dataPoint.number?.toString() || "")

  const handleSave = () => {
    const updatedDataPoint: DataPoint = {
      ...dataPoint,
      title,
      content,
      color,
      size,
      number: number.trim() ? Number.parseInt(number) : undefined,
    }
    onSave(updatedDataPoint)
    onClose()
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this data point?")) {
      onDelete(dataPoint.id)
      onClose()
    }
  }

  return (
    <div className="absolute inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Edit Data Point</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter data point title"
            />
          </div>

          {/* Number */}
          <div className="space-y-2">
            <Label htmlFor="number" className="flex items-center">
              <Hash className="w-4 h-4 mr-2" />
              Number (optional)
            </Label>
            <Input
              id="number"
              type="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="Enter a number to display inside the dot"
              min="1"
              max="999"
            />
            <p className="text-xs text-gray-500">
              Leave empty for no number, or enter a number to display inside the dot
            </p>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Description</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your research notes and analysis"
              rows={6}
              className="resize-none"
            />
          </div>

          {/* Color Selection */}
          <div className="space-y-3">
            <Label className="flex items-center">
              <Palette className="w-4 h-4 mr-2" />
              Color
            </Label>
            <div className="grid grid-cols-4 gap-2">
              {colorOptions.map((colorOption) => (
                <button
                  key={colorOption.value}
                  onClick={() => setColor(colorOption.value)}
                  className={`w-full h-10 rounded-lg border-2 transition-all ${
                    color === colorOption.value
                      ? "border-gray-900 ring-2 ring-gray-300"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                  style={{ backgroundColor: colorOption.value }}
                  title={colorOption.name}
                >
                  <span className="sr-only">{colorOption.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-3">
            <Label htmlFor="size">Size: {size}px</Label>
            <input
              id="size"
              type="range"
              min="6"
              max="24"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Small</span>
              <span>Large</span>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div
                className="rounded-full border-2 border-white shadow-sm flex items-center justify-center"
                style={{
                  width: `${size + 6}px`,
                  height: `${size + 6}px`,
                  backgroundColor: color,
                }}
              >
                {number && (
                  <span className="text-white font-semibold text-[6px] leading-none select-none">
                    {Number.parseInt(number) || ""}
                  </span>
                )}
              </div>
              <div>
                <p className="font-medium text-sm">{title || "Untitled"}</p>
                <p className="text-xs text-gray-600">
                  {number ? `Number: ${number}` : "No number"} •{" "}
                  {content ? content.substring(0, 50) + "..." : "No description"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-200 flex justify-between">
          <div>
            <Button variant="destructive" onClick={handleDelete} className="flex items-center">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex items-center">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
