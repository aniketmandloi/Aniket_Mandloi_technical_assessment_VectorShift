// GenericNode.js
// Universal node component that renders any node type from the registry
// Eliminates the need for separate component files for each node type

import React from 'react';
import { Typography } from '@mui/material';
import { NodeCard } from './NodeCard';
import { NodeFields } from './NodeFields';
import { renderHandles } from './renderHandles';
import { NODE_DEFS } from './registry';

/**
 * GenericNode - Renders any node type based on its schema
 * This component reads the nodeType from data and uses the registry to render
 * the appropriate UI, fields, and handles.
 *
 * @param {string} id - Node ID from ReactFlow
 * @param {Object} data - Node data from ReactFlow (must include nodeType)
 * @param {boolean} selected - Selection state from ReactFlow
 */
export const GenericNode = ({ id, data, selected }) => {
  // Get node definition from registry
  const nodeType = data?.nodeType;
  const nodeDef = NODE_DEFS[nodeType];

  // Fallback for missing or invalid node type
  if (!nodeDef) {
    return (
      <NodeCard title="Unknown Node" selected={selected}>
        <Typography variant="caption" color="error">
          Node type "{nodeType}" not found in registry
        </Typography>
      </NodeCard>
    );
  }

  const {
    label,
    icon,
    accentColor,
    handles,
    fields,
    renderBody,
  } = nodeDef;

  // Allow custom body rendering for special nodes (like Text with variables)
  const bodyContent = renderBody
    ? renderBody({ id, data })
    : fields && fields.length > 0
    ? <NodeFields nodeId={id} data={data} fieldsSchema={fields} />
    : (
      <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
        {nodeDef.description || 'No configuration needed'}
      </Typography>
    );

  return (
    <>
      {/* Render handles */}
      {renderHandles(id, handles)}

      {/* Render node card */}
      <NodeCard
        title={label}
        icon={icon}
        accentColor={accentColor}
        selected={selected}
      >
        {bodyContent}
      </NodeCard>
    </>
  );
};
