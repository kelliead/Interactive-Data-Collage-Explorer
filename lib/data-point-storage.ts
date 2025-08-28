import type { DataPoint } from "@/app/page"

export class DataPointStorage {
  static async saveDataPoints(dataPoints: DataPoint[]): Promise<void> {
    try {
      // Serialize dates to ISO strings for JSON storage
      const serializedData = dataPoints.map((dp) => ({
        ...dp,
        createdAt: dp.createdAt.toISOString(),
        updatedAt: dp.updatedAt.toISOString(),
      }))

      const response = await fetch("/api/data-points", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(serializedData),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      console.log(`Successfully saved ${result.count} data points to JSON file`)
    } catch (error) {
      console.error("Failed to save data points:", error)
      throw error
    }
  }

  static async loadDataPoints(): Promise<DataPoint[]> {
    try {
      const response = await fetch("/api/data-points", {
        method: "GET",
        cache: "no-store", // Ensure we always get fresh data
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const serializedData = await response.json()

      // Convert ISO strings back to Date objects
      const dataPoints = serializedData.map((dp: any) => ({
        ...dp,
        createdAt: new Date(dp.createdAt),
        updatedAt: new Date(dp.updatedAt),
      }))

      console.log(`Successfully loaded ${dataPoints.length} data points from JSON file`)
      return dataPoints
    } catch (error) {
      console.error("Failed to load data points:", error)
      return []
    }
  }

  static async clearDataPoints(): Promise<void> {
    try {
      const response = await fetch("/api/data-points", {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      console.log("Successfully cleared all data points from JSON file")
    } catch (error) {
      console.error("Failed to clear data points:", error)
      throw error
    }
  }

  static async exportDataPoints(): Promise<string> {
    try {
      const dataPoints = await this.loadDataPoints()
      return JSON.stringify(dataPoints, null, 2)
    } catch (error) {
      console.error("Failed to export data points:", error)
      throw error
    }
  }

  static async importDataPoints(jsonData: string): Promise<void> {
    try {
      const dataPoints = JSON.parse(jsonData)

      // Validate the structure
      if (!Array.isArray(dataPoints)) {
        throw new Error("Invalid JSON format: expected an array")
      }

      // Convert date strings to Date objects if needed
      const processedDataPoints = dataPoints.map((dp: any) => ({
        ...dp,
        createdAt: new Date(dp.createdAt || new Date()),
        updatedAt: new Date(dp.updatedAt || new Date()),
      }))

      await this.saveDataPoints(processedDataPoints)
      console.log(`Successfully imported ${processedDataPoints.length} data points`)
    } catch (error) {
      console.error("Failed to import data points:", error)
      throw new Error("Invalid JSON format or import failed")
    }
  }

  static async initializeDataPoints(initialDataPoints: DataPoint[]): Promise<void> {
    try {
      // Check if file exists and has data
      const existingData = await this.loadDataPoints()

      // If no existing data, initialize with the provided data points
      if (existingData.length === 0) {
        await this.saveDataPoints(initialDataPoints)
        console.log(`Initialized JSON file with ${initialDataPoints.length} data points`)
      }
    } catch (error) {
      console.error("Failed to initialize data points:", error)
      throw error
    }
  }
}
