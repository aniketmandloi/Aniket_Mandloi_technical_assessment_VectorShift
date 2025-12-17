// NodeFields.js
// Renders form fields from schema and automatically updates Zustand store
// Eliminates manual state management in individual node components

import React from 'react';
import { TextField, Select, MenuItem, FormControl, InputLabel, Box } from '@mui/material';
import { useStore } from '../store';

/**
 * Renders form fields for a node based on its schema
 * Automatically handles state updates through Zustand store
 *
 * @param {string} nodeId - The node's unique ID
 * @param {Object} data - Current node data from ReactFlow
 * @param {Array} fieldsSchema - Array of field definitions from NODE_DEFS
 */
export const NodeFields = ({ nodeId, data, fieldsSchema = [] }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  if (!fieldsSchema || fieldsSchema.length === 0) {
    return null;
  }

  const handleChange = (fieldName, value) => {
    updateNodeField(nodeId, fieldName, value);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {fieldsSchema.map((field) => {
        const {
          name,
          label,
          input,
          options = [],
          defaultValue,
        } = field;

        // Get current value from data or use default
        const currentValue = data?.[name] !== undefined
          ? data[name]
          : typeof defaultValue === 'function'
          ? defaultValue(nodeId)
          : defaultValue;

        // Render based on input type
        switch (input) {
          case 'select':
            return (
              <FormControl key={name} size="small" fullWidth>
                <InputLabel id={`${nodeId}-${name}-label`}>{label}</InputLabel>
                <Select
                  labelId={`${nodeId}-${name}-label`}
                  id={`${nodeId}-${name}`}
                  value={currentValue || ''}
                  label={label}
                  onChange={(e) => handleChange(name, e.target.value)}
                >
                  {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            );

          case 'multiline':
            return (
              <TextField
                key={name}
                id={`${nodeId}-${name}`}
                label={label}
                value={currentValue || ''}
                onChange={(e) => handleChange(name, e.target.value)}
                multiline
                rows={3}
                size="small"
                fullWidth
              />
            );

          case 'text':
          default:
            return (
              <TextField
                key={name}
                id={`${nodeId}-${name}`}
                label={label}
                value={currentValue || ''}
                onChange={(e) => handleChange(name, e.target.value)}
                size="small"
                fullWidth
              />
            );
        }
      })}
    </Box>
  );
};
