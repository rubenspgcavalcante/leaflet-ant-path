import SetupSection from "../components/stateless/SetupSection";
import Using from "../components/stateless/Using";
import Advanced from "../components/stateless/Advanced";

export default [
  {
    id: "including-installing",
    title: "Including / Installing",
    Component: SetupSection,
    variant: "installing",
  },
  { id: "importing", title: "Importing", Component: SetupSection, variant: "importing" },
  { id: "react", title: "Using with React Leaflet", Component: SetupSection, variant: "react" },
  { id: "using", title: "Using", Component: Using },
  { id: "advanced", title: "Advanced", Component: Advanced },
];
