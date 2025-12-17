from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI()

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Pydantic models
class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]


class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None
    type: str = None
    animated: bool = None
    markerEnd: Dict[str, Any] = None


class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the graph is a Directed Acyclic Graph using Kahn's algorithm.

    Algorithm:
    1. Build adjacency list and in-degree count for each node
    2. Add all nodes with in-degree 0 to a queue
    3. Process nodes from queue, decrementing in-degree of neighbors
    4. If all nodes are processed, it's a DAG; otherwise, there's a cycle
    """
    if not nodes:
        return True

    # Build adjacency list and in-degree map
    adjacency = defaultdict(list)
    in_degree = {node.id: 0 for node in nodes}

    # Build the graph
    for edge in edges:
        adjacency[edge.source].append(edge.target)
        in_degree[edge.target] = in_degree.get(edge.target, 0) + 1

    # Initialize queue with nodes that have no incoming edges
    queue = deque([node_id for node_id, degree in in_degree.items() if degree == 0])
    processed_count = 0

    # Process nodes using Kahn's algorithm
    while queue:
        current = queue.popleft()
        processed_count += 1

        # Reduce in-degree for all neighbors
        for neighbor in adjacency[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If all nodes were processed, it's a DAG
    return processed_count == len(nodes)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse", response_model=PipelineResponse)
def parse_pipeline(pipeline: PipelineRequest):
    """
    Parse a pipeline and return statistics about it.

    Returns:
    - num_nodes: Total number of nodes in the pipeline
    - num_edges: Total number of edges in the pipeline
    - is_dag: Whether the pipeline forms a valid DAG (no cycles)
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    is_valid_dag = is_dag(pipeline.nodes, pipeline.edges)

    return PipelineResponse(
        num_nodes=num_nodes, num_edges=num_edges, is_dag=is_valid_dag
    )
