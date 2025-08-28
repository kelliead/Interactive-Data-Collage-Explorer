"use client"

import { useState, useEffect } from "react"
import { CollageViewer } from "@/components/collage-viewer"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { InfoPanel } from "@/components/info-panel"
import { HelpPanel } from "@/components/help-panel"
import { EditPanel } from "@/components/edit-panel"
import { DataPointStorage } from "@/lib/data-point-storage"

export interface DataPoint {
  id: string
  x: number
  y: number
  title: string
  content: string
  color: string
  size: number
  isUserCreated: boolean
  createdAt: Date
  updatedAt: Date
  number?: number
}

export default function Home() {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([])
  const [selectedDataPoint, setSelectedDataPoint] = useState<DataPoint | null>(null)
  const [editingDataPoint, setEditingDataPoint] = useState<DataPoint | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // prevent page scroll globally
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  // Load data points on component mount
  useEffect(() => {
    const loadDataPoints = async () => {
      try {
        setIsLoading(true)
        const loadedDataPoints = await DataPointStorage.loadDataPoints()
        setDataPoints(loadedDataPoints)
      } catch (error) {
        console.error("Failed to load data points:", error)
        setDataPoints([])
      } finally {
        setIsLoading(false)
      }
    }
    loadDataPoints()
  }, [])

  const handleCreateDataPoint = async (x: number, y: number) => {
    if (!isEditMode) return

    const newDataPoint: DataPoint = {
      id: crypto.randomUUID(),
      x,
      y,
      title: "New Data Point",
      content: "Click to add your notes and analysis here.",
      color: "#3b82f6",
      size: 6,
      isUserCreated: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      number: undefined,
    }

    const updatedDataPoints = [...dataPoints, newDataPoint]
    setDataPoints(updatedDataPoints)

    try {
      await DataPointStorage.saveDataPoints(updatedDataPoints)
      setEditingDataPoint(newDataPoint)
    } catch (error) {
      console.error("Failed to save new data point:", error)
      setDataPoints(dataPoints)
    }
  }

  const handleUpdateDataPoint = async (updatedDataPoint: DataPoint) => {
    const updatedDataPoints = dataPoints.map((dp) =>
      dp.id === updatedDataPoint.id ? { ...updatedDataPoint, updatedAt: new Date() } : dp,
    )
    setDataPoints(updatedDataPoints)

    try {
      await DataPointStorage.saveDataPoints(updatedDataPoints)
      if (selectedDataPoint?.id === updatedDataPoint.id) {
        setSelectedDataPoint(updatedDataPoint)
      }
    } catch (error) {
      console.error("Failed to update data point:", error)
      setDataPoints(dataPoints)
    }
  }

  const handleDeleteDataPoint = async (dataPointId: string) => {
    const updatedDataPoints = dataPoints.filter((dp) => dp.id !== dataPointId)
    setDataPoints(updatedDataPoints)

    try {
      await DataPointStorage.saveDataPoints(updatedDataPoints)
      if (selectedDataPoint?.id === dataPointId) {
        setSelectedDataPoint(null)
      }
      if (editingDataPoint?.id === dataPointId) {
        setEditingDataPoint(null)
      }
    } catch (error) {
      console.error("Failed to delete data point:", error)
      setDataPoints(dataPoints)
    }
  }

  const handleDataPointMove = async (dataPointId: string, newX: number, newY: number) => {
    const updatedDataPoints = dataPoints.map((dp) =>
      dp.id === dataPointId ? { ...dp, x: newX, y: newY, updatedAt: new Date() } : dp,
    )
    setDataPoints(updatedDataPoints)

    try {
      await DataPointStorage.saveDataPoints(updatedDataPoints)
    } catch (error) {
      console.error("Failed to save moved data point:", error)
      setDataPoints(dataPoints)
    }
  }

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50 overflow-hidden">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading collage data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      <Header
        onInfoToggle={() => setShowInfo(!showInfo)}
        onHelpToggle={() => setShowHelp(!showHelp)}
        isEditMode={isEditMode}
        onEditModeToggle={() => setIsEditMode(!isEditMode)}
      />

      <div className="flex-1 flex relative overflow-hidden">
        <div className="flex-1 relative">
          <CollageViewer
            dataPoints={dataPoints}
            onDataPointClick={setSelectedDataPoint}
            selectedDataPoint={selectedDataPoint}
            isEditMode={isEditMode}
            onCreateDataPoint={handleCreateDataPoint}
            onDataPointMove={handleDataPointMove}
            onEditDataPoint={setEditingDataPoint}
          />
        </div>

        <Sidebar
          selectedDataPoint={selectedDataPoint}
          onClose={() => setSelectedDataPoint(null)}
          isEditMode={isEditMode}
          onEdit={() => editingDataPoint || setEditingDataPoint(selectedDataPoint)}
        />

        {showInfo && <InfoPanel onClose={() => setShowInfo(false)} />}
        {showHelp && <HelpPanel onClose={() => setShowHelp(false)} />}
        {editingDataPoint && (
          <EditPanel
            dataPoint={editingDataPoint}
            onSave={handleUpdateDataPoint}
            onDelete={handleDeleteDataPoint}
            onClose={() => setEditingDataPoint(null)}
          />
        )}
      </div>
    </div>
  )
}
