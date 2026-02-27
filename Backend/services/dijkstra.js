// dijkstra.js

class PriorityQueue {
    constructor() {
        this.values = [];
    }

    enqueue(val, priority) {
        this.values.push({ val, priority });
        this.sort();
    }

    dequeue() {
        return this.values.shift();
    }

    sort() {
        this.values.sort((a, b) => a.priority - b.priority);
    }

    isEmpty() {
        return this.values.length === 0;
    }
}

function getEdgeWeight(edge, mode) {
    if (mode === "fastest") {
        return edge.distance;
    }

    if (mode === "safest") {
        return edge.risk;
    }

    if (mode === "balanced") {
        return 0.5 * edge.distance + 0.5 * edge.risk;
    }

    throw new Error("Invalid routing mode");
}

export function dijkstra(graph, start, end, mode = "balanced") {
    const pq = new PriorityQueue();
    const distances = {};
    const previous = {};
    const path = [];

    // Initialize distances
    for (let node in graph) {
        distances[node] = Infinity;
        previous[node] = null;
    }

    distances[start] = 0;
    pq.enqueue(start, 0);

    while (!pq.isEmpty()) {
        const smallest = pq.dequeue().val;

        if (smallest === end) {
            // Build path
            let current = end;
            while (current) {
                path.unshift(current);
                current = previous[current];
            }

            return {
                path,
                totalCost: distances[end]
            };
        }

        if (!graph[smallest]) continue;

        for (let neighbor of graph[smallest]) {
            const weight = getEdgeWeight(neighbor, mode);
            const candidate = distances[smallest] + weight;

            if (candidate < distances[neighbor.node]) {
                distances[neighbor.node] = candidate;
                previous[neighbor.node] = smallest;
                pq.enqueue(neighbor.node, candidate);
            }
        }
    }

    return null; // No path found
}
