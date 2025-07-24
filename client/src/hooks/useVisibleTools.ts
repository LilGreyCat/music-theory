import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMediaQuery, useTheme } from '@mui/material'

type ToolEntry = { name: string; params: Record<string,string> }

// --- Helpers ------------------------------------------------------------
/** Parse "tool=Name+key=val+..." into a structured ToolEntry */
const parseToolEntry = (entry: string): ToolEntry => {
  const [name, ...pairs] = entry.split('+')
  const params: Record<string,string> = {}
  for (const pair of pairs) {
    const [key, val] = pair.split('=')
    if (key && val) params[key] = val
  }
  return { name, params }
}

/** Serialize a ToolEntry back to "Name+key=val+..." */
const serializeToolEntry = ({ name, params }: ToolEntry): string => {
  const segments = [name]
  for (const [key, val] of Object.entries(params)) {
    segments.push(`${key}=${val}`)
  }
  return segments.join('+')
}

/** Copy all URL search params except those with key 'tool' */
const copyNonToolParams = (src: URLSearchParams): URLSearchParams => {
  const dst = new URLSearchParams()
  for (const [key, val] of src.entries()) {
    if (key !== 'tool') dst.append(key, val)
  }
  return dst
}

// --- Hook ---------------------------------------------------------------
/**
 * Manage visibility of music tool panels and per-tool settings via URL query params.
 * - `?tool=Scales&tool=Chords` controls which tools are visible
 * - `?tool=Scales+Root=C` encodes per-tool parameters
 * - Mobile mode replaces list; desktop toggles individual tools
 */
export const useVisibleTools = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const theme    = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  // Read and parse all `tool=` entries from URL
  const rawEntries  = searchParams.getAll('tool')
  const entries     = rawEntries.map(parseToolEntry)
  const visibleTools = entries.map(e => e.name)

  /** Toggle a tool on/off in the `tool` list */
  const toggleTool = useCallback((tool: string) => {
    const nextNames = isMobile
      ? [tool]
      : visibleTools.includes(tool)
        ? visibleTools.filter(n => n !== tool)
        : [...visibleTools, tool]

    const params = copyNonToolParams(searchParams)
    nextNames.forEach(name => params.append('tool', name))
    setSearchParams(params)
  }, [isMobile, visibleTools, searchParams, setSearchParams])

  /** Set or update parameters for a specific tool entry */
  const setToolParams = useCallback((
    tool: string,
    newParams: Record<string,string>
  ) => {
    const params = copyNonToolParams(searchParams)

    // Merge or add tool entry with new parameters
    const updated: string[] = []
    let found = false
    for (const entry of entries) {
      if (entry.name === tool) {
        // merge existing + new
        const merged = { ...entry.params, ...newParams }
        updated.push(serializeToolEntry({ name: tool, params: merged }))
        found = true
      } else {
        updated.push(serializeToolEntry(entry))
      }
    }
    if (!found) {
      updated.push(serializeToolEntry({ name: tool, params: newParams }))
    }

    // Write back tool entries
    updated.forEach(e => params.append('tool', e))
    setSearchParams(params)
  }, [entries, searchParams, setSearchParams])

  return { visibleTools, toggleTool, setToolParams }
}
