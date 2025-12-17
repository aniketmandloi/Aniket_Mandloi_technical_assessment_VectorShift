// registry.js
// Node registry containing schemas and palette configuration
// This eliminates boilerplate and makes adding new nodes trivial

/**
 * NODE_DEFS: Master registry of all node types
 * Each entry defines the complete schema for a node type:
 * - type: unique identifier
 * - label: display name
 * - accentColor: theme color for the node
 * - icon: optional icon name from MUI icons
 * - handles: array of handle configurations
 * - fields: array of form field configurations
 * - initialData: function returning default data for new nodes
 */
export const NODE_DEFS = {
  customInput: {
    type: 'customInput',
    label: 'Input',
    accentColor: '#10b981', // green
    icon: 'Input',
    handles: [
      {
        kind: 'source',
        side: 'right',
        idSuffix: 'value',
      }
    ],
    fields: [
      {
        name: 'inputName',
        label: 'Name',
        input: 'text',
        defaultValue: (nodeId) => nodeId.replace('customInput-', 'input_'),
      },
      {
        name: 'inputType',
        label: 'Type',
        input: 'select',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' },
        ],
        defaultValue: 'Text',
      }
    ],
    initialData: (nodeId) => ({
      nodeType: 'customInput',
      inputName: nodeId.replace('customInput-', 'input_'),
      inputType: 'Text',
    }),
  },

  llm: {
    type: 'llm',
    label: 'LLM',
    accentColor: '#8b5cf6', // purple
    icon: 'Psychology',
    handles: [
      {
        kind: 'target',
        side: 'left',
        idSuffix: 'system',
        topPct: 33.33,
      },
      {
        kind: 'target',
        side: 'left',
        idSuffix: 'prompt',
        topPct: 66.67,
      },
      {
        kind: 'source',
        side: 'right',
        idSuffix: 'response',
      }
    ],
    fields: [], // No editable fields for LLM node
    initialData: (nodeId) => ({
      nodeType: 'llm',
    }),
  },

  customOutput: {
    type: 'customOutput',
    label: 'Output',
    accentColor: '#3b82f6', // blue
    icon: 'Output',
    handles: [
      {
        kind: 'target',
        side: 'left',
        idSuffix: 'value',
      }
    ],
    fields: [
      {
        name: 'outputName',
        label: 'Name',
        input: 'text',
        defaultValue: (nodeId) => nodeId.replace('customOutput-', 'output_'),
      },
      {
        name: 'outputType',
        label: 'Type',
        input: 'select',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'Image' },
        ],
        defaultValue: 'Text',
      }
    ],
    initialData: (nodeId) => ({
      nodeType: 'customOutput',
      outputName: nodeId.replace('customOutput-', 'output_'),
      outputType: 'Text',
    }),
  },

  text: {
    type: 'text',
    label: 'Text',
    accentColor: '#f59e0b', // amber
    icon: 'TextFields',
    handles: [
      {
        kind: 'source',
        side: 'right',
        idSuffix: 'output',
      }
    ],
    fields: [
      {
        name: 'text',
        label: 'Text',
        input: 'text',
        defaultValue: '{{input}}',
      }
    ],
    initialData: (nodeId) => ({
      nodeType: 'text',
      text: '{{input}}',
    }),
  },
};

/**
 * NODE_PALETTE: Ordered array for toolbar display
 * Controls which nodes appear in the drag-and-drop palette
 */
export const NODE_PALETTE = [
  { type: 'customInput', label: 'Input', icon: 'Input' },
  { type: 'llm', label: 'LLM', icon: 'Psychology' },
  { type: 'customOutput', label: 'Output', icon: 'Output' },
  { type: 'text', label: 'Text', icon: 'TextFields' },
];
