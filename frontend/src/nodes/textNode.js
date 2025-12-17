// textNode.js
// Custom Text node with auto-resize and dynamic variable handles
// Parses {{variables}} from text and creates target handles for each

import React, { useState, useEffect, useRef } from "react";
import { TextField, Box } from "@mui/material";
import { Handle, Position, useUpdateNodeInternals } from "reactflow";
import { useStore } from "../store";

/**
 * Extracts variable names from {{variable}} patterns in text
 * Only accepts valid JavaScript identifiers
 * @param {string} text - The text to parse
 * @returns {string[]} - Array of unique variable names in order of appearance
 */
const extractVariables = (text) => {
  if (!text) return [];

  // Match {{...}} patterns
  const matches = text.match(/\{\{([^}]+)\}\}/g);
  if (!matches) return [];

  // Extract variable names and validate as JS identifiers
  const jsIdentifierRegex = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
  const variables = [];
  const seen = new Set();

  matches.forEach((match) => {
    // Remove {{ and }} and trim whitespace
    const varName = match.slice(2, -2).trim();

    // Only accept valid JS identifiers and avoid duplicates
    if (jsIdentifierRegex.test(varName) && !seen.has(varName)) {
      variables.push(varName);
      seen.add(varName);
    }
  });

  return variables;
};

/**
 * TextNodeBody - Custom render body for Text node
 * Features:
 * - Auto-resizing multiline text field
 * - Dynamic variable handles on the left
 * - Static output handle on the right
 */
export const TextNodeBody = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();

  const [variables, setVariables] = useState([]);
  const prevVariablesRef = useRef([]);

  const currentText = data?.text || "";

  // Calculate rows dynamically based on line count
  const lineCount = currentText.split("\n").length;
  const calculatedRows = Math.max(3, Math.min(lineCount + 1, 12)); // 3-12 rows

  // Update variables when text changes
  useEffect(() => {
    const newVariables = extractVariables(currentText);

    // Only update if variables actually changed
    const variablesChanged =
      newVariables.length !== prevVariablesRef.current.length ||
      newVariables.some((v, i) => v !== prevVariablesRef.current[i]);

    if (variablesChanged) {
      setVariables(newVariables);
      prevVariablesRef.current = newVariables;

      // Debounce the ReactFlow update to avoid ResizeObserver loop
      const timeoutId = setTimeout(() => {
        updateNodeInternals(id);
      }, 50);

      return () => clearTimeout(timeoutId);
    }
  }, [currentText, id, updateNodeInternals]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    updateNodeField(id, "text", newText);
  };

  return (
    <Box sx={{ position: "relative" }}>
      {/* Variable handles on the left */}
      {variables.map((varName, index) => {
        const handleId = `${id}-var-${varName}`;
        // Distribute handles evenly along the left side
        const topPosition = ((index + 1) / (variables.length + 1)) * 100;

        return (
          <Handle
            key={handleId}
            type="target"
            position={Position.Left}
            id={handleId}
            style={{
              top: `${topPosition}%`,
              left: -6, // Align with node edge
              width: 12,
              height: 12,
              border: "2px solid #fff",
              background: "#3b82f6",
              transition: "all 0.2s ease",
            }}
          />
        );
      })}

      {/* Output handle on the right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          top: "50%",
          right: -6,
          width: 12,
          height: 12,
          border: "2px solid #fff",
          background: "#10b981",
          transition: "all 0.2s ease",
        }}
      />

      {/* Auto-resizing text field */}
      <TextField
        value={currentText}
        onChange={handleTextChange}
        multiline
        rows={calculatedRows}
        fullWidth
        size="small"
        placeholder="Enter text with {{variables}}"
        variant="outlined"
        sx={{
          "& .MuiInputBase-root": {
            alignItems: "flex-start",
          },
          "& textarea": {
            resize: "none",
            lineHeight: "1.5",
          },
        }}
      />

      {/* Variable indicator */}
      {variables.length > 0 && (
        <Box
          sx={{
            mt: 1,
            fontSize: "0.75rem",
            color: "#6b7280",
            fontStyle: "italic",
          }}
        >
          Variables: {variables.join(", ")}
        </Box>
      )}
    </Box>
  );
};
