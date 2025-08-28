"use client"

import { X, Mouse, MousePointer, ZoomIn, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HelpPanelProps {
  onClose: () => void
}

export function HelpPanel({ onClose }: HelpPanelProps) {
  return (
    <div className="absolute inset-0 bg-black/50 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">How to Use This Interactive Collage</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-900 mb-2">Welcome to the Interactive Data Collage!</h3>
              <p className="text-blue-800 text-sm">
                This tool allows you to explore research data through an interactive visual collage. Navigate like you
                would on a map and discover insights by clicking on highlighted points.
              </p>
            </div>

            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center">
                <Mouse className="w-5 h-5 mr-2 text-gray-600" />
                Navigation Controls
              </h3>
              <div className="grid gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mouse className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Drag to Pan</h4>
                    <p className="text-sm text-gray-600">
                      Click and drag anywhere on the collage to move around and explore different areas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ZoomIn className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Zoom In/Out</h4>
                    <p className="text-sm text-gray-600">
                      Use your mouse wheel to zoom, or click the + and - buttons in the top-left corner.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <RotateCcw className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Reset View</h4>
                    <p className="text-sm text-gray-600">
                      Click the reset button to return to the original view and zoom level.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center">
                <MousePointer className="w-5 h-5 mr-2 text-gray-600" />
                Exploring Research Points
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 ring-4 ring-red-200">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Click to Read Notes</h4>
                    <p className="text-sm text-gray-600">
                      Click any red dot to open detailed research notes in the sidebar. Selected dots turn blue.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-lg text-gray-900 mb-3">Tips for Best Experience</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Start by zooming out to see the full collage, then zoom in to explore specific areas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Read multiple research points to understand connections and themes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Use the sidebar to close notes and continue exploring other points</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>The collage works on mobile devices - use pinch gestures to zoom</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600">
                If you're having trouble navigating or accessing the research content, try refreshing the page or using
                the reset button to return to the default view.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
