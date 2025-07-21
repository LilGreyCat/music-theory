// src/hooks/useVisibleTools.ts
import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';

/** Parse a “tool” entry like "Scales+Root=C" -> { name: "Scales", params: { Root: "C" } } */
const parseToolEntry = (entry: string) => {
  const [name, ...parts] = entry.split('+');
  const params: Record<string, string> = {};
  parts.forEach(p => {
    const [k, v] = p.split('=');
    if (k && v) params[k] = v;
  });
  return { name, params };
}

/** Serialize back to "Scales+Root=C" */
const serializeToolEntry = ({ name, params }: { name: string; params: Record<string,string> }) => {
  const parts = [name, ...Object.entries(params).map(([k,v]) => `${k}=${v}`)];
  return parts.join('+');
}

/** Copy all non-tool search params into a fresh URLSearchParams */
const copyNonToolParams = (src: URLSearchParams) => {
  const dest = new URLSearchParams();
  for (const [k, v] of src.entries()) {
    if (k !== 'tool') dest.append(k, v);
  }
  return dest;
}

export const useVisibleTools = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const theme    = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // 1. Read & parse all tool entries
  const rawToolEntries  = searchParams.getAll('tool');
  const toolEntries     = rawToolEntries.map(parseToolEntry);
  const visibleTools    = toolEntries.map(e => e.name);

  // 2. Toggle a tool on/off
  const toggleTool = useCallback((tool: string) => {
    const nextToolNames = isMobile
      ? [tool]
      : visibleTools.includes(tool)
        ? visibleTools.filter(t => t !== tool)
        : [...visibleTools, tool];

    // build fresh search params
    const params = copyNonToolParams(searchParams);
    nextToolNames.forEach(name => params.append('tool', name));

    setSearchParams(params);
  }, [isMobile, visibleTools, searchParams, setSearchParams]);

  // 3. Inject or update params for a specific tool
  const setToolParams = useCallback((tool: string, newParams: Record<string,string>) => {
    // start with non-tool params
    const params = copyNonToolParams(searchParams);

    // update or append the tool entry
    const updatedEntries = toolEntries.map(entry =>
      entry.name === tool
        ? serializeToolEntry({ name: tool, params: { ...entry.params, ...newParams } })
        : serializeToolEntry(entry)
    );
    if (!visibleTools.includes(tool)) {
      updatedEntries.push(serializeToolEntry({ name: tool, params: newParams }));
    }

    updatedEntries.forEach(e => params.append('tool', e));
    setSearchParams(params);
  }, [searchParams, setSearchParams, toolEntries, visibleTools]);

  return { visibleTools, toggleTool, setToolParams };
}
