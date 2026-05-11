import { ForceGraph } from "./ForceGraph.jsx";
import miserablesRaw from "./miserables.json";

const names = miserablesRaw.nodes.map((n) => n.name);

const graphData = {
  nodes: miserablesRaw.nodes.map((n) => ({
    id: n.name,
    group: n.group,
  })),
  links: miserablesRaw.links.map((l) => ({
    source: names[l.source],
    target: names[l.target],
    value: l.value,
  })),
};

export default function App() {
  return <ForceGraph data={graphData} />;
}
