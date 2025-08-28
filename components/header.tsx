"use client"

import { Info, HelpCircle, Edit3, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onInfoToggle: () => void
  onHelpToggle: () => void
  isEditMode: boolean
  onEditModeToggle: () => void
}

export function Header({ onInfoToggle, onHelpToggle, isEditMode, onEditModeToggle }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold text-gray-900">Interactive Data Collage</h1>
        <span className="text-sm text-gray-500">Hand-crafted Qualitative Analysis!</span>
        {isEditMode && (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full border border-yellow-300">
            🎯 Edit Mode - Drag dots to move them
          </span>
        )}
      </div>

      <div className="flex items-center space-x-2">
        {/* <Button
          variant={isEditMode ? "default" : "ghost"}
          size="sm"
          onClick={onEditModeToggle}
          className={isEditMode ? "bg-blue-600 hover:bg-blue-700 text-white" : "text-gray-600 hover:text-gray-900"}
        >
          {isEditMode ? <Eye className="w-4 h-4 mr-2" /> : <Edit3 className="w-4 h-4 mr-2" />}
          {isEditMode ? "View Mode" : "Edit Mode"}
        </Button> */}
        <Button variant="ghost" size="sm" onClick={onInfoToggle} className="text-gray-600 hover:text-gray-900">
          <Info className="w-4 h-4 mr-2" />
          About
        </Button>
        <Button variant="ghost" size="sm" onClick={onHelpToggle} className="text-gray-600 hover:text-gray-900">
          <HelpCircle className="w-4 h-4 mr-2" />
          How to Use
        </Button>
      </div>
    </header>
  )
}
