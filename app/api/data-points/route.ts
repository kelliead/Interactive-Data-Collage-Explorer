import { type NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const DATA_FILE_PATH = path.join(process.cwd(), "data", "data-points.json")

// Ensure data directory exists
async function ensureDataDirectory() {
  const dataDir = path.dirname(DATA_FILE_PATH)
  try {
    await fs.access(dataDir)
  } catch {
    await fs.mkdir(dataDir, { recursive: true })
  }
}

// GET - Read data points from JSON file
export async function GET() {
  try {
    await ensureDataDirectory()

    try {
      const fileContent = await fs.readFile(DATA_FILE_PATH, "utf-8")
      const dataPoints = JSON.parse(fileContent)
      return NextResponse.json(dataPoints)
    } catch (error) {
      // If file doesn't exist, return empty array
      return NextResponse.json([])
    }
  } catch (error) {
    console.error("Error reading data points:", error)
    return NextResponse.json({ error: "Failed to read data points" }, { status: 500 })
  }
}

// POST - Save data points to JSON file
export async function POST(request: NextRequest) {
  try {
    await ensureDataDirectory()

    const dataPoints = await request.json()

    // Validate the data structure
    if (!Array.isArray(dataPoints)) {
      return NextResponse.json({ error: "Data points must be an array" }, { status: 400 })
    }

    // Write to file with pretty formatting
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(dataPoints, null, 2), "utf-8")

    return NextResponse.json({ success: true, count: dataPoints.length })
  } catch (error) {
    console.error("Error saving data points:", error)
    return NextResponse.json({ error: "Failed to save data points" }, { status: 500 })
  }
}

// DELETE - Clear all data points
export async function DELETE() {
  try {
    await ensureDataDirectory()

    // Write empty array to file
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify([], null, 2), "utf-8")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error clearing data points:", error)
    return NextResponse.json({ error: "Failed to clear data points" }, { status: 500 })
  }
}
