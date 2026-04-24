import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, TrendingUp, Code2, Target, Users } from "lucide-react";

/**
 * Rwanda AI Agency & SaaS System - Execution Blueprint
 * Design: Brutalist Execution - Dark charcoal background, deep amber accents, bold typography
 * No rounded corners, high contrast, asymmetric layout, data-forward design
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-mono font-bold text-lg">RWANDA.AI</span>
          </div>
          <div className="flex gap-4">
            <a href="#roadmap" className="text-sm font-mono hover:text-primary transition-colors">
              ROADMAP
            </a>
            <a href="#services" className="text-sm font-mono hover:text-primary transition-colors">
              SERVICES
            </a>
            <a href="#milestones" className="text-sm font-mono hover:text-primary transition-colors">
              MILESTONES
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Asymmetric Split */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-sm font-mono text-primary font-bold tracking-wider">
                EXECUTION BLUEPRINT
              </div>
              <h1 className="font-mono font-black text-5xl leading-tight">
                Build a Million-Dollar AI Agency from Rwanda
              </h1>
            </div>
            <p className="text-lg text-muted-foreground font-sans leading-relaxed">
              No motivation. No fluff. Just tactical execution. From $0 to $10,000/month in 12 months using AI automation, strategic pricing, and relentless outreach.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" className="font-mono font-bold">
                Download Blueprint
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="font-mono font-bold">
                View Details
              </Button>
            </div>
          </div>

          {/* Right: Key Metrics */}
          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-6 py-4">
              <div className="text-sm font-mono text-primary font-bold">STARTING POSITION</div>
              <div className="text-3xl font-mono font-black mt-2">Age 17 | Rwanda | Limited Capital</div>
            </div>
            <div className="border-l-4 border-primary pl-6 py-4">
              <div className="text-sm font-mono text-primary font-bold">12-MONTH TARGET</div>
              <div className="text-3xl font-mono font-black mt-2">$10,000/mo MRR</div>
            </div>
            <div className="border-l-4 border-primary pl-6 py-4">
              <div className="text-sm font-mono text-primary font-bold">BUSINESS MODEL</div>
              <div className="text-lg font-mono font-bold mt-2">AI Automation Agency → SaaS</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Model */}
      <section className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="mb-12">
            <h2 className="font-mono font-black text-4xl mb-2">The Hybrid AI Automation Model</h2>
            <p className="text-muted-foreground font-sans text-lg">
              Start as an agency. Use profits and insights to build SaaS.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div className="border border-border p-8">
              <div className="text-sm font-mono text-primary font-bold mb-4">PHASE 1: MONTHS 1-6</div>
              <h3 className="font-mono font-black text-2xl mb-4">AI Automation Agency</h3>
              <ul className="space-y-3 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Sell chatbots, lead gen systems, content automation</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Low overhead, immediate cash flow</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Build client base and gather data</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Target: $5,000/mo</span>
                </li>
              </ul>
            </div>

            <div className="border border-border p-8">
              <div className="text-sm font-mono text-primary font-bold mb-4">PHASE 2: MONTHS 7-9</div>
              <h3 className="font-mono font-black text-2xl mb-4">SaaS Preparation</h3>
              <ul className="space-y-3 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Identify repeating automation patterns</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Build MVP of specialized tool</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Test with existing clients</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Refine product-market fit</span>
                </li>
              </ul>
            </div>

            <div className="border border-border p-8">
              <div className="text-sm font-mono text-primary font-bold mb-4">PHASE 3: MONTHS 10-12</div>
              <h3 className="font-mono font-black text-2xl mb-4">SaaS Launch & Scale</h3>
              <ul className="space-y-3 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Launch SaaS publicly</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Transition agency to high-ticket only</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Build recurring revenue</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">→</span>
                  <span>Target: $10,000/mo total</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services to Sell First */}
      <section id="services" className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="mb-12">
            <h2 className="font-mono font-black text-4xl mb-2">Services to Sell First</h2>
            <p className="text-muted-foreground font-sans text-lg">
              Focus on high-demand, low-complexity automation that generates immediate revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {[
              {
                icon: <Code2 className="w-6 h-6" />,
                title: "AI Customer Support Chatbots",
                desc: "Voiceflow/Chatbase for hotels, real estate, e-commerce. Handles 80% of FAQs automatically.",
                price: "$2,000 setup + $500/mo",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "AI Lead Generation Systems",
                desc: "Automated LinkedIn/Email outreach using Apollo.io. Generates qualified leads 24/7.",
                price: "$1,500 setup + $300/mo",
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Content Repurposing Automation",
                desc: "Turn 1 long video into 10 TikToks/Reels using AI. Saves 20+ hours/week.",
                price: "$1,000 setup + $200/mo",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Forex Analysis Dashboards",
                desc: "Custom AI tools summarizing market sentiment. Real-time alerts for traders.",
                price: "$3,000 setup + $800/mo",
              },
            ].map((service, idx) => (
              <div key={idx} className="border border-border p-8">
                <div className="text-primary mb-4">{service.icon}</div>
                <h3 className="font-mono font-bold text-xl mb-2">{service.title}</h3>
                <p className="font-sans text-sm text-muted-foreground mb-4">{service.desc}</p>
                <div className="font-mono text-primary font-bold text-sm">{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Strategy */}
      <section className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-mono font-black text-4xl mb-12">Pricing Strategy</h2>

          <div className="grid grid-cols-3 gap-8">
            <div className="border border-border p-8">
              <div className="font-mono font-bold text-primary mb-2">RWANDA (LOCAL)</div>
              <h3 className="font-mono font-black text-2xl mb-4">Setup + Retainer</h3>
              <div className="space-y-2 font-sans text-sm">
                <p><span className="text-primary font-bold">Setup:</span> $300</p>
                <p><span className="text-primary font-bold">Monthly:</span> $100</p>
                <p className="text-xs text-muted-foreground mt-4">
                  For local Rwandan businesses. Build reputation and case studies.
                </p>
              </div>
            </div>

            <div className="border border-primary border-2 p-8 bg-primary/5">
              <div className="font-mono font-bold text-primary mb-2">INTERNATIONAL (FOCUS)</div>
              <h3 className="font-mono font-black text-2xl mb-4">Setup + Retainer</h3>
              <div className="space-y-2 font-sans text-sm">
                <p><span className="text-primary font-bold">Setup:</span> $2,000</p>
                <p><span className="text-primary font-bold">Monthly:</span> $500</p>
                <p className="text-xs text-muted-foreground mt-4">
                  US/UK/EU clients. Where the real money is. Charge for value, not location.
                </p>
              </div>
            </div>

            <div className="border border-border p-8">
              <div className="font-mono font-bold text-primary mb-2">PERFORMANCE-BASED</div>
              <h3 className="font-mono font-black text-2xl mb-4">Commission Model</h3>
              <div className="space-y-2 font-sans text-sm">
                <p><span className="text-primary font-bold">Commission:</span> 10-20%</p>
                <p><span className="text-primary font-bold">On:</span> Revenue generated</p>
                <p className="text-xs text-muted-foreground mt-4">
                  For lead gen systems. Align incentives. High risk, high reward.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12-Month Roadmap */}
      <section id="roadmap" className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-mono font-black text-4xl mb-12">12-Month Roadmap</h2>

          <div className="space-y-6">
            {[
              { month: "1", focus: "Skill mastery & Lead Gen setup", goal: "1st Client ($500)" },
              { month: "2-3", focus: "Aggressive outreach & Local/Intl mix", goal: "$2,000/mo" },
              { month: "4-6", focus: "Systems, Outsourcing, High-ticket", goal: "$5,000/mo" },
              { month: "7-9", focus: "Identify SaaS niche from agency data", goal: "Build MVP" },
              { month: "10-12", focus: "Launch SaaS & Transition Agency", goal: "$10,000/mo" },
            ].map((item, idx) => (
              <div key={idx} className="border border-border p-6 flex gap-8 items-center">
                <div className="font-mono font-black text-3xl text-primary min-w-fit">
                  M{item.month}
                </div>
                <div className="flex-1">
                  <h3 className="font-mono font-bold text-lg mb-1">{item.focus}</h3>
                  <p className="text-sm text-muted-foreground font-sans">{item.goal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Income Milestones */}
      <section id="milestones" className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-mono font-black text-4xl mb-12">Income Milestones</h2>

          <div className="grid grid-cols-4 gap-6">
            {[
              { range: "$0 - $1k", desc: "2-3 local clients or 1 small intl client" },
              { range: "$1k - $3k", desc: "2-3 international retainers" },
              { range: "$3k - $7k", desc: "Hire 1 VA/Junior dev to handle building" },
              { range: "$7k - $10k", desc: "Launch SaaS + High-ticket consulting" },
            ].map((item, idx) => (
              <div key={idx} className="border border-border p-6">
                <div className="font-mono font-black text-2xl text-primary mb-3">{item.range}</div>
                <p className="font-sans text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Execution */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-mono font-black text-4xl mb-12">Weekly Execution Plan</h2>

          <div className="grid grid-cols-2 gap-8">
            {[
              { day: "Monday", task: "Outreach", detail: "50 emails/LinkedIn messages" },
              { day: "Tuesday", task: "Content Creation", detail: "3 TikToks, 1 LinkedIn post" },
              { day: "Wednesday", task: "Client Work", detail: "Building systems & automation" },
              { day: "Thursday", task: "Follow-ups & Sales", detail: "Close deals on Zoom" },
              { day: "Friday", task: "Skill Learning", detail: "New AI tools & Forex APIs" },
              { day: "Saturday", task: "Review & Plan", detail: "Metrics & next week strategy" },
            ].map((item, idx) => (
              <div key={idx} className="border border-border p-6">
                <div className="font-mono font-bold text-primary text-sm mb-2">{item.day}</div>
                <h3 className="font-mono font-black text-xl mb-2">{item.task}</h3>
                <p className="font-sans text-sm text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Stack */}
      <section className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-mono font-black text-4xl mb-12">Your Tech Stack</h2>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono font-bold text-primary mb-4">Automation & AI</h3>
              <ul className="space-y-2 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Make.com (formerly Integromat)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Zapier</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>OpenAI API (GPT-4o)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Claude 3.5 Sonnet</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono font-bold text-primary mb-4">Sales & Growth</h3>
              <ul className="space-y-2 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Apollo.io (Lead gen)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>HubSpot (Free CRM)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Loom (Video demos)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Stripe (Payments)</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono font-bold text-primary mb-4">Web & Development</h3>
              <ul className="space-y-2 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Framer (No-code sites)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Webflow (Advanced)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Voiceflow (Chatbots)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Chatbase (AI chat)</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono font-bold text-primary mb-4">Local Payment</h3>
              <ul className="space-y-2 font-sans text-sm">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Flutterwave (Rwanda)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Lipa Later (Mobile money)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>MTN Mobile Money</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Airtel Money</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Critical Mistakes */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="font-mono font-black text-4xl mb-12">Mistakes to Avoid</h2>

          <div className="space-y-4">
            {[
              {
                mistake: "Over-complicating",
                detail: "Don't build complex AI if a simple Zapier flow works. Complexity = slower execution.",
              },
              {
                mistake: "Under-pricing",
                detail: "Do NOT charge 'Rwanda prices' for 'International value.' You're solving real business problems.",
              },
              {
                mistake: "Working 'In' not 'On'",
                detail: "Spend at least 2 hours daily on sales/outreach, not just coding. Building ≠ Selling.",
              },
              {
                mistake: "Lack of focus",
                detail: "Don't be a generalist. Pick ONE niche (Real Estate or E-commerce). Go deep.",
              },
              {
                mistake: "No systems",
                detail: "Automate your own processes. Use Zapier for onboarding, Looker for reporting.",
              },
              {
                mistake: "Waiting for perfection",
                detail: "Launch with 80% done. Iterate based on client feedback. Speed > Perfection.",
              },
            ].map((item, idx) => (
              <div key={idx} className="border-l-4 border-primary pl-6 py-4">
                <h3 className="font-mono font-bold text-lg mb-2">❌ {item.mistake}</h3>
                <p className="font-sans text-sm text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h2 className="font-mono font-black text-4xl mb-6">The Only Thing Standing Between You and $10k/mo</h2>
          <p className="font-sans text-lg mb-8 max-w-2xl mx-auto">
            Is the volume of high-quality outreach and the speed of your iteration. You have the skills. You have the tools. You have the blueprint.
          </p>
          <p className="font-mono font-bold text-xl mb-8">Start today. Get your first client this week.</p>
          <Button size="lg" className="bg-primary-foreground text-primary font-mono font-bold hover:bg-primary-foreground/90">
            Download Full Blueprint PDF
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center font-mono text-sm text-muted-foreground">
          <p>Rwanda AI Agency & SaaS System | Built for execution | No fluff, just results</p>
          <p className="mt-4">© 2026 | Tactical Blueprint for Ambitious Builders</p>
        </div>
      </footer>
    </div>
  );
}
