// registry.js
// Node registry containing schemas and palette configuration
// This eliminates boilerplate and makes adding new nodes trivial

import { TextNodeBody } from "./textNode";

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
    type: "customInput",
    label: "Input",
    accentColor: "#3b82f6", // Blue-500 (Data Flow - Start)
    icon: "Input",
    handles: [
      {
        kind: "source",
        side: "right",
        idSuffix: "value",
      },
    ],
    fields: [
      {
        name: "inputName",
        label: "Name",
        input: "text",
        defaultValue: (nodeId) => nodeId.replace("customInput-", "input_"),
      },
      {
        name: "inputType",
        label: "Type",
        input: "select",
        options: [
          { value: "Text", label: "Text" },
          { value: "File", label: "File" },
        ],
        defaultValue: "Text",
      },
    ],
    initialData: (nodeId) => ({
      nodeType: "customInput",
      inputName: nodeId.replace("customInput-", "input_"),
      inputType: "Text",
    }),
  },

  llm: {
    type: "llm",
    label: "LLM",
    accentColor: "#8b5cf6", // Violet-500 (Processing - AI)
    icon: "Psychology",
    handles: [
      {
        kind: "target",
        side: "left",
        idSuffix: "system",
        topPct: 33.33,
      },
      {
        kind: "target",
        side: "left",
        idSuffix: "prompt",
        topPct: 66.67,
      },
      {
        kind: "source",
        side: "right",
        idSuffix: "response",
      },
    ],
    fields: [], // No editable fields for LLM node
    initialData: (nodeId) => ({
      nodeType: "llm",
    }),
  },

  customOutput: {
    type: "customOutput",
    label: "Output",
    accentColor: "#6366f1", // Indigo-500 (Data Flow - End)
    icon: "Output",
    handles: [
      {
        kind: "target",
        side: "left",
        idSuffix: "value",
      },
    ],
    fields: [
      {
        name: "outputName",
        label: "Name",
        input: "text",
        defaultValue: (nodeId) => nodeId.replace("customOutput-", "output_"),
      },
      {
        name: "outputType",
        label: "Type",
        input: "select",
        options: [
          { value: "Text", label: "Text" },
          { value: "File", label: "Image" },
        ],
        defaultValue: "Text",
      },
    ],
    initialData: (nodeId) => ({
      nodeType: "customOutput",
      outputName: nodeId.replace("customOutput-", "output_"),
      outputType: "Text",
    }),
  },

  text: {
    type: "text",
    label: "Text",
    accentColor: "#a855f7", // Purple-500 (Processing - Content)
    icon: "TextFields",
    // Note: handles are managed dynamically by TextNodeBody
    // Variable handles are created on the left for each {{variable}}
    // Output handle is always on the right
    handles: [],
    fields: [], // Fields are rendered by custom renderBody
    initialData: (nodeId) => ({
      nodeType: "text",
      text: "{{input}}",
    }),
    // Custom render body with auto-resize and dynamic variable handles
    renderBody: TextNodeBody,
  },

  // Phase 2: New nodes demonstrating abstraction

  math: {
    type: "math",
    label: "Math",
    accentColor: "#14b8a6", // Teal-500 (Logic - Precise)
    icon: "Calculate",
    handles: [
      {
        kind: "target",
        side: "left",
        idSuffix: "a",
        topPct: 33.33,
      },
      {
        kind: "target",
        side: "left",
        idSuffix: "b",
        topPct: 66.67,
      },
      {
        kind: "source",
        side: "right",
        idSuffix: "result",
      },
    ],
    fields: [
      {
        name: "operation",
        label: "Operation",
        input: "select",
        options: [
          { value: "+", label: "Add (+)" },
          { value: "-", label: "Subtract (−)" },
          { value: "*", label: "Multiply (×)" },
          { value: "/", label: "Divide (÷)" },
        ],
        defaultValue: "+",
      },
    ],
    initialData: (nodeId) => ({
      nodeType: "math",
      operation: "+",
    }),
  },

  merge: {
    type: "merge",
    label: "Merge",
    accentColor: "#06b6d4", // Cyan-500 (Logic - Combine)
    icon: "CallMerge",
    handles: [
      {
        kind: "target",
        side: "left",
        idSuffix: "in1",
        topPct: 33.33,
      },
      {
        kind: "target",
        side: "left",
        idSuffix: "in2",
        topPct: 66.67,
      },
      {
        kind: "source",
        side: "right",
        idSuffix: "out",
      },
    ],
    fields: [], // No editable fields for merge node
    initialData: (nodeId) => ({
      nodeType: "merge",
    }),
  },

  template: {
    type: "template",
    label: "Template",
    accentColor: "#c084fc", // Purple-400 (Processing - Lighter)
    icon: "Article",
    handles: [
      {
        kind: "source",
        side: "right",
        idSuffix: "out",
      },
    ],
    fields: [
      {
        name: "templateText",
        label: "Template",
        input: "multiline",
        defaultValue: "Enter template text here...",
      },
    ],
    initialData: (nodeId) => ({
      nodeType: "template",
      templateText: "Enter template text here...",
    }),
  },

  httpRequest: {
    type: "httpRequest",
    label: "HTTP Request",
    accentColor: "#f97316", // Orange-500 (External - Warm)
    icon: "Http",
    handles: [
      {
        kind: "source",
        side: "right",
        idSuffix: "response",
      },
    ],
    fields: [
      {
        name: "url",
        label: "URL",
        input: "text",
        defaultValue: "https://api.example.com/endpoint",
      },
      {
        name: "method",
        label: "Method",
        input: "select",
        options: [
          { value: "GET", label: "GET" },
          { value: "POST", label: "POST" },
          { value: "PUT", label: "PUT" },
          { value: "DELETE", label: "DELETE" },
        ],
        defaultValue: "GET",
      },
    ],
    initialData: (nodeId) => ({
      nodeType: "httpRequest",
      url: "https://api.example.com/endpoint",
      method: "GET",
    }),
  },

  delay: {
    type: "delay",
    label: "Delay",
    accentColor: "#f59e0b", // Amber-500 (Time - Attention)
    icon: "Schedule",
    handles: [
      {
        kind: "target",
        side: "left",
        idSuffix: "in",
      },
      {
        kind: "source",
        side: "right",
        idSuffix: "out",
      },
    ],
    fields: [
      {
        name: "milliseconds",
        label: "Delay (ms)",
        input: "text",
        defaultValue: "1000",
      },
    ],
    initialData: (nodeId) => ({
      nodeType: "delay",
      milliseconds: "1000",
    }),
  },
};

/**
 * NODE_PALETTE: Ordered array for toolbar display
 * Controls which nodes appear in the drag-and-drop palette
 */
export const NODE_PALETTE = [
  { type: "customInput", label: "Input", icon: "Input" },
  { type: "llm", label: "LLM", icon: "Psychology" },
  { type: "customOutput", label: "Output", icon: "Output" },
  { type: "text", label: "Text", icon: "TextFields" },
  // Phase 2: New nodes
  { type: "math", label: "Math", icon: "Calculate" },
  { type: "merge", label: "Merge", icon: "CallMerge" },
  { type: "template", label: "Template", icon: "Article" },
  { type: "httpRequest", label: "HTTP Request", icon: "Http" },
  { type: "delay", label: "Delay", icon: "Schedule" },
];
