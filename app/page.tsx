import { Navigation } from "@/components/scrollytelling/navigation";
import { Hero } from "@/components/scrollytelling/hero";
import { Footer } from "@/components/scrollytelling/footer";
import { Section, SectionHeader } from "@/components/scrollytelling/section";
import { BrutalistCard, MetricCard, GradientInsightBox } from "@/components/scrollytelling/cards";
import { ModelComparisonTable } from "@/components/scrollytelling/model-comparison-table";
import { PlatformComparisonCards } from "@/components/scrollytelling/platform-comparison-cards";
import { WorkflowAutomationDiagram } from "@/components/scrollytelling/workflow-automation-diagram";
import { PromptPlayground } from "@/components/scrollytelling/prompt-playground";
import { PricingCalculator as GeminiPricingCalculator } from "@/components/scrollytelling/pricing-calculator";
import { AnimatedMetricCounters } from "@/components/scrollytelling/animated-metric-counters";
import { FutureRoadmapTimeline } from "@/components/scrollytelling/future-roadmap-timeline";
import { NextStepsActionCards } from "@/components/scrollytelling/next-steps-action-cards";
import { CompetitiveComparisonMatrix } from "@/components/scrollytelling/competitive-comparison-matrix";
import { ResourcesGrid } from "@/components/scrollytelling/resources-grid";
import { 
  Briefcase, 
  BarChart3, 
  Palette, 
  Cpu, 
  Globe, 
  Zap,
  FileText,
  MessageSquare,
  TrendingUp,
  Users,
  Lightbulb,
  PenTool,
} from "lucide-react";

export default function GeminiGuidePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />

      {/* Executive Summary */}
      <Section id="overview" background="white" padding="xl">
        <div className="max-w-4xl mx-auto">
          <div className="border-l-8 border-[#0066FF] bg-white p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Executive Summary</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Google Gemini represents a paradigm shift in AI capabilities, offering multimodal 
              understanding, unprecedented context windows, and deep integration across Google&apos;s 
              ecosystem. This guide synthesizes comprehensive research to help entrepreneurs, 
              executives, and creatives maximize value from Gemini&apos;s tools, platforms, and features.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="#entrepreneurs" className="group">
              <BrutalistCard variant="entrepreneur" className="h-full">
                <Briefcase className="w-8 h-8 text-emerald-600 mb-3" />
                <h3 className="font-bold text-lg mb-1">Entrepreneurs</h3>
                <p className="text-sm text-muted-foreground">
                  Business automation, market research, product development
                </p>
              </BrutalistCard>
            </a>
            <a href="#executives" className="group">
              <BrutalistCard variant="executive" className="h-full">
                <BarChart3 className="w-8 h-8 text-violet-600 mb-3" />
                <h3 className="font-bold text-lg mb-1">Executives</h3>
                <p className="text-sm text-muted-foreground">
                  Strategic decision-making, data analysis, leadership communication
                </p>
              </BrutalistCard>
            </a>
            <a href="#creatives" className="group">
              <BrutalistCard variant="creative" className="h-full">
                <Palette className="w-8 h-8 text-amber-600 mb-3" />
                <h3 className="font-bold text-lg mb-1">Creatives</h3>
                <p className="text-sm text-muted-foreground">
                  Content creation, design workflows, multimodal generation
                </p>
              </BrutalistCard>
            </a>
          </div>
        </div>
      </Section>

      {/* Ecosystem Overview */}
      <Section id="ecosystem" background="muted" padding="xl">
        <SectionHeader
          title="The Gemini Ecosystem Overview"
          subtitle="Understanding the models, platforms, and core capabilities that power Google's AI ecosystem"
          align="center"
        />

        {/* Models */}
        <div className="mb-16">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-[#0066FF]" />
            Models & Capabilities
          </h3>
          <ModelComparisonTable />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <BrutalistCard>
              <h4 className="font-bold mb-2">Gemini 1.5 Pro</h4>
              <p className="text-sm text-muted-foreground">
                Breakthrough long-context understanding with 1 million token window, 
                enabling analysis of extensive documents, codebases, and multimedia content.
              </p>
            </BrutalistCard>
            <BrutalistCard>
              <h4 className="font-bold mb-2">Gemini 2.0</h4>
              <p className="text-sm text-muted-foreground">
                Built for the agentic era with native image/audio output, enhanced tool use, 
                and multimodal reasoning across text, code, images, and video.
              </p>
            </BrutalistCard>
            <BrutalistCard>
              <h4 className="font-bold mb-2">Gemini 2.5 Pro</h4>
              <p className="text-sm text-muted-foreground">
                Latest advancement delivering state-of-the-art performance with improved 
                reasoning, coding capabilities, and multimodal understanding.
              </p>
            </BrutalistCard>
          </div>
        </div>

        {/* Platforms */}
        <div className="mb-16">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Globe className="w-6 h-6 text-[#0066FF]" />
            Platform Options
          </h3>
          <PlatformComparisonCards />
        </div>

        {/* Core Capabilities */}
        <div>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-[#0066FF]" />
            Core Capabilities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BrutalistCard variant="royal">
              <h4 className="font-bold mb-2">Multimodal Processing</h4>
              <p className="text-sm text-muted-foreground">
                Native understanding and generation across text, images, audio, and video 
                enables comprehensive content analysis and creation.
              </p>
            </BrutalistCard>
            <BrutalistCard variant="royal">
              <h4 className="font-bold mb-2">Long Context Windows</h4>
              <p className="text-sm text-muted-foreground">
                Process up to 1 million tokens (approximately 1,500 pages or 30,000 lines 
                of code) for deep document analysis and complex reasoning.
              </p>
            </BrutalistCard>
            <BrutalistCard variant="royal">
              <h4 className="font-bold mb-2">Function Calling & Tool Use</h4>
              <p className="text-sm text-muted-foreground">
                Connect models to external tools, APIs, and real-time data sources including 
                Google Search, Code Execution, and custom functions.
              </p>
            </BrutalistCard>
          </div>
        </div>
      </Section>

      {/* Entrepreneurs Section */}
      <Section id="entrepreneurs" background="white" padding="xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Briefcase className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Entrepreneurs</h2>
            <p className="text-muted-foreground">Building & Scaling with AI</p>
          </div>
        </div>

        <p className="text-lg text-muted-foreground mb-10 max-w-3xl">
          Entrepreneurs leverage Gemini to accelerate business growth through automation 
          and market intelligence. From drafting business documents to conducting competitive 
          analysis, Gemini becomes your AI-powered co-founder.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="border-l-4 border-emerald-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Business Automation
              </h3>
              <p className="text-muted-foreground mb-4">
                Automate email responses, generate business documents, and create marketing materials.
              </p>
              <div className="bg-muted p-4 font-mono text-sm">
                <span className="text-muted-foreground">Example prompt:</span>
                <br />
                &quot;Draft a professional email responding to a partnership inquiry for my 
                sustainable fashion startup, highlighting our unique value proposition.&quot;
              </div>
            </div>

            <div className="border-l-4 border-emerald-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Market Research & Competitive Analysis
              </h3>
              <p className="text-muted-foreground mb-4">
                Use Deep Research to analyze market trends and competitors automatically.
              </p>
              <div className="bg-muted p-4 font-mono text-sm">
                <span className="text-muted-foreground">Example prompt:</span>
                <br />
                &quot;Conduct competitive analysis on the top 5 companies in the electric vehicle 
                charging industry, comparing pricing, target markets, and key differentiators.&quot;
              </div>
            </div>

            <WorkflowAutomationDiagram />
          </div>

          <div className="space-y-4">
            <MetricCard
              metric="5+ hrs/week"
              description="Time saved on routine tasks"
              sentiment="good"
            />
            <MetricCard
              metric="10x faster"
              description="Market research completion"
              sentiment="good"
            />
          </div>
        </div>
      </Section>

      {/* Executives Section */}
      <Section id="executives" background="muted" padding="xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-violet-100 text-violet-600 flex items-center justify-center">
            <BarChart3 className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Executives</h2>
            <p className="text-muted-foreground">Strategic Leadership with AI</p>
          </div>
        </div>

        <p className="text-lg text-muted-foreground mb-10 max-w-3xl">
          Executives use Gemini for data-driven decision-making and efficient communication. 
          Transform how you analyze information, prepare for meetings, and communicate strategy 
          across your organization.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="border-l-4 border-violet-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Strategic Decision-Making
              </h3>
              <p className="text-muted-foreground mb-4">
                Analyze complex data in Sheets and generate executive summaries instantly.
              </p>
              <div className="bg-white p-4 font-mono text-sm border-2 border-border">
                <span className="text-muted-foreground">Example prompt:</span>
                <br />
                &quot;Summarize Q4 performance data and identify three strategic priorities for 
                next quarter based on revenue trends and market conditions.&quot;
              </div>
            </div>

            <div className="border-l-4 border-violet-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Meeting Optimization
              </h3>
              <p className="text-muted-foreground mb-4">
                Gemini in Meet captures notes automatically, enabling full presence. 
                Use &quot;Take notes with Gemini&quot; to generate action items and summaries.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <MetricCard
              metric="105 min/week"
              description="Saved through automated workflows"
              sentiment="good"
            />
            <MetricCard
              metric="40%"
              description="Faster report generation"
              sentiment="good"
            />
          </div>
        </div>
      </Section>

      {/* Creatives Section */}
      <Section id="creatives" background="white" padding="xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-amber-100 text-amber-600 flex items-center justify-center">
            <Palette className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Creatives</h2>
            <p className="text-muted-foreground">Amplifying Innovation with AI</p>
          </div>
        </div>

        <p className="text-lg text-muted-foreground mb-10 max-w-3xl">
          Creatives leverage multimodal capabilities for content generation and design workflows. 
          From brainstorming concepts to generating visual assets, Gemini amplifies your creative output.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="border-l-4 border-amber-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Content Generation
              </h3>
              <p className="text-muted-foreground mb-4">
                Generate marketing copy, blog posts, and social content with consistent brand voice.
              </p>
              <div className="bg-muted p-4 font-mono text-sm">
                <span className="text-muted-foreground">Example prompt:</span>
                <br />
                &quot;Create three variations of social media captions for a product launch, 
                each targeting different audience segments with varying tones.&quot;
              </div>
            </div>

            <div className="border-l-4 border-amber-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <PenTool className="w-5 h-5" />
                Design Workflows
              </h3>
              <p className="text-muted-foreground mb-4">
                Generate images in Slides and create presentations rapidly. 
                Use &quot;Create image&quot; to visualize concepts from text descriptions.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 pl-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Collaborative Ideation
              </h3>
              <p className="text-muted-foreground mb-4">
                Brainstorm concepts and iterate designs with AI as your creative partner.
              </p>
              <div className="bg-muted p-4 font-mono text-sm">
                <span className="text-muted-foreground">Example prompt:</span>
                <br />
                &quot;Generate 10 unique campaign concepts for a wellness brand targeting 
                millennials, focusing on authenticity and community.&quot;
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <MetricCard
              metric="+40%"
              description="Boost in creative output"
              sentiment="good"
            />
            <MetricCard
              metric="3x"
              description="More content variations"
              sentiment="good"
            />
          </div>
        </div>
      </Section>

      {/* Advanced Features */}
      <Section id="advanced" background="muted" padding="xl">
        <SectionHeader
          title="Advanced Features & Optimization"
          subtitle="Master prompt engineering, workflow automation, and strategic optimization strategies"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">Prompt Engineering Excellence</h3>
            <p className="text-muted-foreground mb-6">
              Mastering Gemini requires strategic prompt design. Use clear instructions with 
              specific constraints, add context through few-shot examples, and structure complex 
              requests with input/output prefixes.
            </p>
            <PromptPlayground />
          </div>
          <div className="space-y-4">
            <MetricCard
              metric="1M tokens"
              description="Context window for analyzing entire codebases or novels"
              sentiment="neutral"
            />
            <MetricCard
              metric="100+ languages"
              description="Multimodal understanding across text, image, audio, video"
              sentiment="neutral"
            />
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-bold mb-4">Competitive Edge Analysis</h3>
          <p className="text-muted-foreground mb-6">
            Gemini excels in multimodal analysis, ecosystem integration, and real-time information access. 
            Choose based on your primary use case: Gemini for integrated workflows, ChatGPT for complex 
            logic, Claude for creative content.
          </p>
          <CompetitiveComparisonMatrix />
        </div>

        <GradientInsightBox className="mt-10">
          <h4 className="text-xl font-bold mb-3">Strategic Optimization</h4>
          <p className="text-white/90">
            Combine prompt templates with Workspace Studio agents to create repeatable workflows. 
            Use Gemini&apos;s multimodal strength for visual analysis, then export to Sheets for data 
            processing—leveraging each tool&apos;s specialty within one ecosystem.
          </p>
        </GradientInsightBox>
      </Section>

      {/* Pricing */}
      <Section id="pricing" background="white" padding="xl">
        <SectionHeader
          title="Investment & Access Models"
          subtitle="Flexible pricing across four tiers, designed to scale from individual experimentation to enterprise deployment"
          align="center"
        />

        <div className="overflow-x-auto mb-10">
          <table className="w-full border-2 border-border">
            <thead>
              <tr className="bg-[#0066FF] text-white">
                <th className="px-6 py-4 text-left font-bold">Tier</th>
                <th className="px-6 py-4 text-left font-bold">Price</th>
                <th className="px-6 py-4 text-left font-bold">Best For</th>
                <th className="px-6 py-4 text-left font-bold">Key Features</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b-2 border-border bg-white">
                <td className="px-6 py-4 font-bold">Free</td>
                <td className="px-6 py-4">$0</td>
                <td className="px-6 py-4">Exploration</td>
                <td className="px-6 py-4 text-muted-foreground">Basic Gemini access, limited rate limits</td>
              </tr>
              <tr className="border-b-2 border-border bg-muted/30">
                <td className="px-6 py-4 font-bold">Google AI Pro</td>
                <td className="px-6 py-4">$19.99/month</td>
                <td className="px-6 py-4">Power users</td>
                <td className="px-6 py-4 text-muted-foreground">2M token context, priority access, advanced models</td>
              </tr>
              <tr className="border-b-2 border-border bg-white">
                <td className="px-6 py-4 font-bold">Workspace Plans</td>
                <td className="px-6 py-4">$14-22/user/mo</td>
                <td className="px-6 py-4">Teams</td>
                <td className="px-6 py-4 text-muted-foreground">Gemini in Gmail/Docs/Sheets, 2-5TB storage</td>
              </tr>
              <tr className="bg-muted/30">
                <td className="px-6 py-4 font-bold">Vertex AI Enterprise</td>
                <td className="px-6 py-4">Custom</td>
                <td className="px-6 py-4">Enterprises</td>
                <td className="px-6 py-4 text-muted-foreground">Data sovereignty, SLAs, dedicated support</td>
              </tr>
            </tbody>
          </table>
        </div>

        <GeminiPricingCalculator />
      </Section>

      {/* Impact & Case Studies */}
      <Section id="impact" background="muted" padding="xl">
        <SectionHeader
          title="Proven Impact Across Industries"
          subtitle="Organizations report measurable productivity gains from Gemini integration"
          align="center"
        />

        <AnimatedMetricCounters />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <BrutalistCard>
            <h4 className="font-bold mb-2">Equifax</h4>
            <p className="text-sm text-muted-foreground">
              Migrated 48 hours to Workspace, achieving ruthless collaboration across teams.
            </p>
          </BrutalistCard>
          <BrutalistCard>
            <h4 className="font-bold mb-2">MEDITECH</h4>
            <p className="text-sm text-muted-foreground">
              Saves 7 hours per employee weekly using Gemini in healthcare workflows.
            </p>
          </BrutalistCard>
          <BrutalistCard>
            <h4 className="font-bold mb-2">Incubeta</h4>
            <p className="text-sm text-muted-foreground">
              Achieved 50% ROI improvement on marketing campaigns through AI-driven insights.
            </p>
          </BrutalistCard>
        </div>
      </Section>

      {/* Roadmap */}
      <Section id="roadmap" background="white" padding="xl">
        <SectionHeader
          title="Future Roadmap: 2026 & Beyond"
          subtitle="Google's roadmap centers on agentic AI capabilities with enhanced multimodal reasoning"
          align="center"
        />

        <FutureRoadmapTimeline />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <BrutalistCard variant="royal">
            <h4 className="font-bold mb-2">Gemini 3</h4>
            <p className="text-sm text-muted-foreground">
              Enhanced multimodal reasoning and extended context windows for complex workflows.
            </p>
          </BrutalistCard>
          <BrutalistCard variant="royal">
            <h4 className="font-bold mb-2">Universal Commerce Protocol</h4>
            <p className="text-sm text-muted-foreground">
              AI-powered shopping experiences with checkout integration across platforms.
            </p>
          </BrutalistCard>
          <BrutalistCard variant="royal">
            <h4 className="font-bold mb-2">Agent Builder & Designer</h4>
            <p className="text-sm text-muted-foreground">
              Democratize custom agent creation for specialized workflows without coding.
            </p>
          </BrutalistCard>
        </div>
      </Section>

      {/* Next Steps */}
      <Section id="next-steps" background="muted" padding="xl">
        <SectionHeader
          title="Your Next Steps"
          subtitle="Role-specific action plans to get started with Gemini today"
          align="center"
        />

        <NextStepsActionCards />
      </Section>

      {/* Resources */}
      <Section id="resources" background="white" padding="xl">
        <SectionHeader
          title="Essential Resources"
          subtitle="Everything you need to start maximizing Gemini's potential"
          align="center"
        />

        <ResourcesGrid />
      </Section>

      <Footer />
    </main>
  );
}
