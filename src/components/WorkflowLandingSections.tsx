import Link from "next/link";
import { Button } from "@/components/ui/button";

export const workflowFaqs = [
  { question: "Do we need to know which AI tool we want?", answer: "No. Bring the task and explain what makes it difficult. Tool selection comes after understanding the requirements." },
  { question: "Can we keep our existing software?", answer: "That’s the starting point. We’ll assess available integrations, access permissions and limitations before recommending changes." },
  { question: "Will the workflow run without human review?", answer: "That depends on the task and the consequences of an error. We agree which outputs need review and which actions require approval during scoping." },
  { question: "How do we know whether it’s helping?", answer: "Choose a baseline before making changes, such as time per task, turnaround time or corrections required. Compare the new process against the same measure." },
  { question: "What about sensitive information?", answer: "Discuss data access, storage, provider settings and your organization’s requirements before sharing sensitive material or connecting systems. Use a non-sensitive example for the first conversation." },
  { question: "Is ongoing maintenance included?", answer: "Support, monitoring and future changes need an agreed scope. We’ll clarify what’s included before work begins." },
];

const examples = [
  ["Document intake", "Organizing incoming files and identifying missing information for review."],
  ["Reporting", "Gathering information and preparing a draft for the person responsible."],
  ["Follow-ups", "Tracking outstanding requests and preparing reminders."],
  ["Internal knowledge", "Helping staff find relevant information in approved materials."],
];
const steps = [
  ["Understand the current process", "Walk us through what happens today: the systems involved, the manual steps, the exceptions and the time they take."],
  ["Choose a useful first change", "Identify a bounded improvement. Agree what success means and how to test it before expanding the scope."],
  ["Build or configure what’s needed", "Use existing software where it fits. Add custom engineering where the requirements justify it, with review points appropriate to the task."],
  ["Put your team in a position to use it", "Agree the training, documentation and handoff as part of the engagement. Define ongoing support separately, so everyone knows who is responsible after delivery."],
];
const heading = "mb-6 font-heading text-4xl font-bold leading-tight md:text-5xl";
const section = "mx-auto max-w-7xl px-6 py-20 md:py-24";
const body = "text-lg leading-relaxed text-muted-foreground";

export default function WorkflowLandingSections() {
  return <>
    <section className="mx-auto max-w-7xl px-6 py-8 text-muted-foreground">
      <p>AI Solutions is part of <Link href="https://www.raidguild.org/" className="underline">RaidGuild</Link>, a builder-owned web3 and applied-AI development collective, run as a DAO since 2019.</p>
      <p className="mt-3">Start with a free 20-minute introduction to see if there is a fit. The 30-minute Bootstrap readiness conversation is a separate next step if we explore that program together.</p>
    </section>
    <section className={section} aria-labelledby="bottlenecks">
      <h2 id="bottlenecks" className={heading}>Where does the work get stuck?</h2>
      <div className={`max-w-3xl space-y-5 ${body}`}>
        <p>Documents arrive in different places. Someone copies information between systems. Reports need assembling before anyone can act on them.</p>
        <p>We start with the process, the people responsible for it and what a useful improvement would look like. Sometimes an existing tool is enough. Sometimes the gap needs custom engineering.</p>
      </div>
    </section>
    <section id="engagements" className={`${section} scroll-mt-20 border-t border-border`} aria-labelledby="engagement-title">
      <h2 id="engagement-title" className={heading}>Two ways to work with RaidGuild</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <article className="flex flex-col border border-primary/30 bg-card/55 p-6 md:p-8">
          <h3 className="mb-3 font-heading text-3xl font-bold text-primary">AI Bootstrap</h3>
          <p className="mb-5 text-xl">Build confidence by working on real tasks.</p>
          <p className="mb-5 leading-relaxed text-muted-foreground">For owners and teams who want hands-on help making AI useful in day-to-day work. Work through real processes together and learn how to use and review the results.</p>
          <p className="mb-6 leading-relaxed text-muted-foreground">A good starting point if you have AI tools but aren’t sure where they fit, or want help turning an experiment into a repeatable practice.</p>
          <Button asChild className="mt-auto self-start"><Link href="/offerings">Explore AI Bootstrap</Link></Button>
        </article>
        <article className="flex flex-col border border-accent/30 bg-card/55 p-6 md:p-8">
          <h3 className="mb-3 font-heading text-3xl font-bold text-accent">Custom AI Engineering</h3>
          <p className="mb-5 text-xl">Connect the parts your existing tools don’t cover.</p>
          <p className="mb-5 leading-relaxed text-muted-foreground">We scope and build custom applications, integrations and workflows around your requirements. Decide where AI is useful, where conventional software fits better and which actions need human approval.</p>
          <p className="mb-6 leading-relaxed text-muted-foreground">A good fit when work spans several systems, has important exceptions or needs a purpose-built interface.</p>
          <Button asChild variant="outline" className="mt-auto self-start"><Link href="/contact">Discuss a custom workflow</Link></Button>
        </article>
      </div>
    </section>
    <section className={`${section} border-t border-border`} aria-labelledby="examples-title">
      <h2 id="examples-title" className={heading}>Start small enough to measure</h2>
      <p className={`mb-8 max-w-3xl ${body}`}>Choose a task with a clear beginning, a clear output and someone who can judge whether the result is useful.</p>
      <div className="grid gap-5 sm:grid-cols-2">{examples.map(([title, description]) => <article key={title} className="border border-border bg-card/45 p-6"><h3 className="mb-3 font-heading text-2xl">{title}</h3><p className="leading-relaxed text-muted-foreground">{description}</p></article>)}</div>
      <p className="mt-6 text-sm text-muted-foreground">Illustrative starting points to assess together, not client case studies or promises that every process should be automated.</p>
    </section>
    <section className={`${section} border-t border-border`} aria-labelledby="process-title">
      <h2 id="process-title" className={heading}>How we approach the work</h2>
      <ol className="grid gap-8 md:grid-cols-2">{steps.map(([title, description], index) => <li key={title}><p className="mb-3 font-mono text-sm text-accent">0{index + 1}</p><h3 className="mb-3 font-heading text-2xl">{title}</h3><p className="leading-relaxed text-muted-foreground">{description}</p></li>)}</ol>
    </section>
    <section className={`${section} border-t border-border`} aria-labelledby="faq-title">
      <h2 id="faq-title" className={heading}>Questions before we start</h2>
      <div className="max-w-3xl space-y-8">{workflowFaqs.map(({ question, answer }) => <div key={question}><h3 className="mb-3 font-heading text-2xl">{question}</h3><p className="leading-relaxed text-muted-foreground">{answer}</p></div>)}</div>
    </section>
    <section className={`${section} border-t border-primary/30`} aria-labelledby="call-title">
      <h2 id="call-title" className={heading}>What would you take off your team’s plate?</h2>
      <p className={`mb-8 max-w-3xl ${body}`}>Bring one recurring task to a free 20-minute call. We’ll help you assess whether it’s worth simplifying and what to investigate next.</p>
      <Button asChild size="lg"><Link href="/contact">Request your workflow call</Link></Button>
      <p className="mt-4 text-sm text-muted-foreground">Send an inquiry and we’ll follow up to arrange a time.</p>
    </section>
  </>;
}
