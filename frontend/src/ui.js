// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from "react";
import { Paper, useTheme } from "@mui/material";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "./store";
import { useShallow } from "zustand/react/shallow";
import { GenericNode } from "./nodes/GenericNode";
import { NODE_DEFS } from "./nodes/registry";
import { ReactFlowGlobalStyles } from "./styles/reactflowGlobalStyles";

import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

// Map all node types to GenericNode
const nodeTypes = Object.keys(NODE_DEFS).reduce((acc, type) => {
  acc[type] = GenericNode;
  return acc;
}, {});

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const theme = useTheme();
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(useShallow(selector));

  const getInitNodeData = (nodeID, type) => {
    // Use registry's initialData function if available
    const nodeDef = NODE_DEFS[type];
    if (nodeDef && nodeDef.initialData) {
      return nodeDef.initialData(nodeID);
    }
    // Fallback for unknown types
    return { id: nodeID, nodeType: type };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData("application/reactflow")) {
        const appData = JSON.parse(
          event.dataTransfer.getData("application/reactflow")
        );
        const type = appData?.nodeType;

        // check if the dropped element is valid
        if (typeof type === "undefined" || !type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <>
      <ReactFlowGlobalStyles />
      <Paper
        ref={reactFlowWrapper}
        elevation={0}
        sx={{
          width: "100%",
          height: "100%",
          borderRadius: 0,
          overflow: "hidden",
          backgroundColor: "background.default",
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType="smoothstep"
        >
          <Background
            color={theme.palette.mode === 'light' ? "#cbd5e1" : "#475569"}
            gap={gridSize}
            size={1.5}
            variant="dots"
            style={{ opacity: 0.4 }}
          />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </Paper>
    </>
  );
};
