import React from 'react';
import SectionHeading from './SectionHeading';
import ProjectGallery from './ProjectGallery';
const skills = [
  {
    title: 'Languages',
    items: 'Python, TypeScript, Go, JavaScript, SQL, Java, C#, C++, GraphQL, Ruby, HTML, CSS',
  },
  {
    title: 'Frameworks',
    items: 'React, FastAPI, PyTorch, LangGraph, LangChain, Node.js, TensorFlow, Spring Boot, Scikit-learn, Redux',
  },
  {
    title: 'Developer Tools',
    items: 'AWS, Docker, Kubernetes, Terraform, Claude Code, PostgreSQL, Redis, GCP, Kafka, Linux, Git',
  },
];
export default function Projects() {
  return (
    <>
      <section id="projects" className="content-section" aria-labelledby="projects-heading">
        <SectionHeading number="02" title={<span id="projects-heading">Selected projects</span>} description="Exploring reliable AI infrastructure and more efficient models." />
        <div className="project-grid">
          <article className="project">
            <p className="eyebrow">OPEN-SOURCE · AGENT INFRASTRUCTURE</p><h3>LocAI</h3>
            <p className="project-summary">Long-running AI agents, without losing their place.</p>
            <p>An open-source, model-agnostic runtime that keeps agent context durable, recovers from crashes, and moves sessions from a laptop to the cloud mid-task.</p>
            <ul><li>Adaptive model and tool routing with LangGraph, MCP, and Jev.</li><li>Checkpointed execution and secure sandboxing for reliable local-to-cloud workflows.</li></ul>
            <p className="technology-line">Python · TypeScript · LangGraph · MCP · PostgreSQL · Redis · GCP · AWS EC2</p>
            <a className="text-link" href="https://github.com/Sheharyar45/aegis-relay" target="_blank" rel="noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
          </article>
          <article className="project">
            <p className="eyebrow">MACHINE LEARNING · RESEARCH PAPER</p><h3>Specialized LLM Distillation</h3>
            <p className="project-summary">A small open model that matches the frontier, at a fraction of the cost.</p>
            <p>ML research under Prof. Denys Linkov. Post-trained Qwen3.5-4B with LoRA and reasoning distillation, reaching 99.5% held-out task success and matching Qwen3.8-Max at 93% lower validation cost per resolved task.</p>
            <ul><li>Built an agent benchmark extending τ²-bench across 39 task families with executable state verification, and evaluated 10+ post-training recipes including SFT, DPO, and expert-iteration RL.</li><li>CUDA training and multi-LoRA vLLM serving on H100s, with a policy-novelty router projected to reach 98.5% of frontier pass rate at 12× lower inference cost.</li></ul>
            <p className="technology-line">PyTorch · TRL · vLLM · LoRA · CUDA · Modal · H100</p>
            <a className="text-link" href="https://drive.google.com/file/d/1jX5cT9UfppRKez5EBNNHhZA-P8hNcRxE/view?usp=sharing" target="_blank" rel="noreferrer">Read the paper <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <ProjectGallery />
      </section>
      <section id="toolkit" className="content-section skills-section" aria-labelledby="skills-heading">
        <SectionHeading number="03" title={<span id="skills-heading">The toolkit</span>} description="The languages and tools I use to bring ideas to life." />
        <dl className="skills-list">{skills.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items}</dd></div>)}</dl>
      </section>
    </>
  );
}
