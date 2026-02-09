"use client";

import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Users, Activity, Sparkles, Building2, Rocket } from "lucide-react";

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: {
      name: string;
      cost: number;
      bestFor: string;
      features: string[];
    };
  }>;
}

const CustomTooltip = ({ active, payload }: TooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white border-2 border-[#0066FF] p-4 shadow-[4px_4px_0_0_rgba(0,102,255,0.2)]">
        <p className="font-bold text-foreground mb-1">{data.name}</p>
        <p className="text-2xl font-extrabold text-[#0066FF] mb-2">
          ${data.cost.toLocaleString()}
          <span className="text-sm font-normal text-muted-foreground">/mo</span>
        </p>
        <p className="text-xs text-muted-foreground mb-2">Best for: {data.bestFor}</p>
        <ul className="text-xs text-muted-foreground space-y-0.5">
          {data.features.map((f, i) => (
            <li key={i} className="flex items-center gap-1">
              <span className="w-1 h-1 bg-[#0066FF] rounded-full" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return null;
};

export function PricingCalculator() {
  const [teamSize, setTeamSize] = useState(5);
  const [monthlyTasks, setMonthlyTasks] = useState(500);
  const [isAnnual, setIsAnnual] = useState(false);

  const pricing = useMemo(() => {
    // Google AI Pro: $19.99/user/month
    const aiProBase = 19.99;
    const aiProMonthly = aiProBase * teamSize;
    const aiProAnnual = aiProMonthly * 0.83; // ~17% discount annual

    // Workspace Standard: $14/user/month
    const wsStandardBase = 14;
    const wsStandardMonthly = wsStandardBase * teamSize;
    const wsStandardAnnual = wsStandardMonthly * 0.85; // 15% discount

    // Workspace Plus: $22/user/month
    const wsPlusBase = 22;
    const wsPlusMonthly = wsPlusBase * teamSize;
    const wsPlusAnnual = wsPlusMonthly * 0.85;

    // API Usage estimate (based on tasks, assuming ~$0.01 per task for mixed usage)
    const taskCostFactor = monthlyTasks > 1000 ? 0.008 : monthlyTasks > 500 ? 0.01 : 0.012;
    const apiUsageCost = monthlyTasks * taskCostFactor;

    const multiplier = isAnnual ? 1 : 1;
    const annualMultiplier = isAnnual ? 0.85 : 1;

    return [
      {
        name: "Free Tier",
        cost: 0,
        fill: "#94A3B8",
        bestFor: "Exploration",
        features: ["Basic Gemini access", "Limited rate limits", "Personal use only"],
      },
      {
        name: "AI Pro",
        cost: Math.round(aiProMonthly * annualMultiplier),
        fill: "#0066FF",
        bestFor: "Power users",
        features: ["2M token context", "Priority access", "Advanced models"],
      },
      {
        name: "Workspace Std",
        cost: Math.round(wsStandardMonthly * annualMultiplier),
        fill: "#10B981",
        bestFor: "Growing teams",
        features: ["Gemini in Gmail/Docs", "2TB storage/user", "Team collaboration"],
      },
      {
        name: "Workspace Plus",
        cost: Math.round(wsPlusMonthly * annualMultiplier),
        fill: "#8B5CF6",
        bestFor: "Scaling teams",
        features: ["All Standard features", "5TB storage/user", "Advanced security"],
      },
      {
        name: "Est. API Usage",
        cost: Math.round(apiUsageCost * multiplier),
        fill: "#F59E0B",
        bestFor: "Custom development",
        features: ["Pay-per-use", "Full API access", "Custom integrations"],
      },
    ];
  }, [teamSize, monthlyTasks, isAnnual]);

  const annualSavings = useMemo(() => {
    if (!isAnnual) return 0;
    // Calculate total monthly costs without discount
    const monthlyTotal = (19.99 + 14 + 22) * teamSize;
    const annualTotal = pricing.slice(1, 4).reduce((sum, p) => sum + p.cost, 0);
    const monthlySaved = (monthlyTotal - annualTotal);
    return Math.round(monthlySaved * 12);
  }, [teamSize, pricing, isAnnual]);

  const totalMonthlyCost = useMemo(() => {
    // Sum of most likely stack: AI Pro + Workspace Plus + API
    return pricing[1].cost + pricing[3].cost + pricing[4].cost;
  }, [pricing]);

  return (
    <div className="bg-white border-2 border-border p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[#E6F0FF] text-[#0066FF] flex items-center justify-center">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-lg">Pricing Calculator</h3>
          <p className="text-sm text-muted-foreground">Estimate your monthly costs</p>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Team Size Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Users className="w-4 h-4 text-[#0066FF]" />
              Team Size
            </Label>
            <span className="text-lg font-bold text-[#0066FF] bg-[#E6F0FF] px-3 py-1">
              {teamSize}
            </span>
          </div>
          <Slider
            value={[teamSize]}
            onValueChange={(v) => setTeamSize(v[0])}
            min={1}
            max={50}
            step={1}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1 user</span>
            <span>50 users</span>
          </div>
        </div>

        {/* Monthly Tasks Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-sm font-medium">
              <Activity className="w-4 h-4 text-[#0066FF]" />
              Monthly Tasks
            </Label>
            <span className="text-lg font-bold text-[#0066FF] bg-[#E6F0FF] px-3 py-1">
              {monthlyTasks.toLocaleString()}
            </span>
          </div>
          <Slider
            value={[monthlyTasks]}
            onValueChange={(v) => setMonthlyTasks(v[0])}
            min={100}
            max={5000}
            step={100}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>100 tasks</span>
            <span>5,000 tasks</span>
          </div>
        </div>

        {/* Annual Toggle */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-sm font-medium">
              Billing Period
            </Label>
          </div>
          <div className="flex items-center gap-4 p-4 bg-muted/50 border-2 border-border">
            <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="cursor-pointer"
            />
            <span className={`text-sm font-medium transition-colors ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
              Annual
            </span>
          </div>
          {isAnnual && (
            <div className="text-xs text-emerald-600 font-medium bg-emerald-50 p-2 border-l-2 border-emerald-500">
              Save up to ${annualSavings.toLocaleString()}/year with annual billing
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 md:h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={pricing} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
            <XAxis
              dataKey="name"
              tick={{ fill: '#5A6B7D', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#D1D9E6' }}
            />
            <YAxis
              tick={{ fill: '#5A6B7D', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#D1D9E6' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: '#E6F0FF' }}
            />
            <Bar dataKey="cost" radius={[2, 2, 0, 0]}>
              {pricing.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#E6F0FF] border-l-4 border-[#0066FF] p-4">
          <div className="flex items-center gap-2 mb-1">
            <Rocket className="w-4 h-4 text-[#0066FF]" />
            <span className="text-xs text-muted-foreground font-medium">Recommended Stack</span>
          </div>
          <div className="text-2xl font-extrabold text-[#0066FF]">
            ${totalMonthlyCost.toLocaleString()}
            <span className="text-sm font-normal text-muted-foreground">/mo</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">AI Pro + Workspace Plus + API</p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-muted-foreground font-medium">Per User Cost</span>
          </div>
          <div className="text-2xl font-extrabold text-emerald-600">
            ${teamSize > 0 ? Math.round(totalMonthlyCost / teamSize) : 0}
            <span className="text-sm font-normal text-muted-foreground">/user/mo</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Based on current team size</p>
        </div>

        <div className="bg-violet-50 border-l-4 border-violet-500 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-4 h-4 text-violet-600" />
            <span className="text-xs text-muted-foreground font-medium">Annual Investment</span>
          </div>
          <div className="text-2xl font-extrabold text-violet-600">
            ${(totalMonthlyCost * 12).toLocaleString()}
            <span className="text-sm font-normal text-muted-foreground">/year</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {isAnnual ? 'With annual discount applied' : 'Switch to annual to save'}
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-xs text-muted-foreground mt-6 text-center">
        Estimates based on published pricing. Actual costs may vary based on usage patterns and enterprise agreements.
        Contact Google Cloud sales for custom enterprise pricing.
      </p>
    </div>
  );
}
