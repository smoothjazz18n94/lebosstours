import { STEPS } from "../data.js";
import Reveal from "./Reveal.jsx";
export default function PlanningProcess() {
  return (
    <section id="how"><div className="wrap">
      <Reveal className="sec-head"><h2>Your Journey, Made Simple.</h2></Reveal>
      <Reveal as="ol" className="steps">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</Reveal>
    </div></section>
  );
}
