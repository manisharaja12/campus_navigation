const { shortestPath, defaultCampusAdjacency } = require('../utils/pathfinding');

function getRoute(req, res) {
  const from = req.query.from ?? req.body?.from;
  const to = req.query.to ?? req.body?.to;
  const graph = req.body?.graph;

  if (!from || !to) {
    return res.status(400).json({ message: 'from and to are required' });
  }

  const adj =
    graph && typeof graph === 'object' && !Array.isArray(graph)
      ? graph
      : defaultCampusAdjacency();

  const { path: nodePath, edgeCount } = shortestPath(adj, String(from), String(to));

  if (!nodePath) {
    return res.status(404).json({ message: 'No path found for the given nodes' });
  }

  return res.json({
    from,
    to,
    path: nodePath,
    edgeCount,
  });
}

module.exports = {
  getRoute,
};
