/**
 * Unweighted shortest path (BFS) on an undirected adjacency map.
 * @param {Record<string, string[]>} adj - node id -> neighbor ids
 * @param {string} start
 * @param {string} end
 * @returns {{ path: string[] | null, edgeCount: number }}
 */
function shortestPath(adj, start, end) {
  if (!adj || typeof adj !== 'object') {
    return { path: null, edgeCount: -1 };
  }
  if (start === end) {
    return { path: [start], edgeCount: 0 };
  }
  if (!adj[start] || !adj[end]) {
    return { path: null, edgeCount: -1 };
  }

  const queue = [[start]];
  const visited = new Set([start]);

  while (queue.length) {
    const path = queue.shift();
    const node = path[path.length - 1];
    const neighbors = adj[node] || [];

    for (const n of neighbors) {
      if (n === end) {
        return { path: [...path, n], edgeCount: path.length };
      }
      if (!visited.has(n)) {
        visited.add(n);
        queue.push([...path, n]);
      }
    }
  }

  return { path: null, edgeCount: -1 };
}

/**
 * Tiny demo graph for development when the DB has no edge collection yet.
 * Replace with graph built from DB (locations + walkways) when available.
 */
function defaultCampusAdjacency() {
  return {
    'Main Gate': ['Ignite', 'Workspace'],
    Ignite: ['Main Gate', 'OAT (Open Air Theatre)'],
    'OAT (Open Air Theatre)': ['Ignite', 'Library'],
    Library: ['OAT (Open Air Theatre)', 'Main Office'],
    'Main Office': ['Library'],
    Workspace: ['Main Gate', 'Amenity Block'],
    'Amenity Block': ['Workspace'],
  };
}

module.exports = {
  shortestPath,
  defaultCampusAdjacency,
};
