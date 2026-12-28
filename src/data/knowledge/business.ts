import type { ValueChainSegment } from "@/types/equipment";

export interface SegmentEconomics {
  segment: ValueChainSegment;
  howItEarns: string;
  marginFormula: string;
  swingFactors: string[];
  riskProfile: string;
}

export const segmentEconomics: SegmentEconomics[] = [
  {
    segment: "upstream",
    howItEarns: "Sells crude oil and gas at market prices. Profit is the gap between the realised price and the cost of finding, developing and producing each barrel.",
    marginFormula: "Price − (lifting cost + royalties & taxes + transport)",
    swingFactors: ["Oil & gas prices", "Production uptime", "Reservoir decline"],
    riskProfile: "Highest price exposure; large, long-lived capital commitments",
  },
  {
    segment: "midstream",
    howItEarns: "Charges fees (tariffs) to move, store and process hydrocarbons, often under long-term contracts.",
    marginFormula: "Volume × tariff − (energy + operations + integrity costs)",
    swingFactors: ["Contracted volumes", "Asset availability", "Regulated tariff levels"],
    riskProfile: "Lower price exposure; utility-like, volume-driven returns",
  },
  {
    segment: "refining",
    howItEarns: "Buys crude and sells products. Profit depends on the spread between product and crude prices (the 'crack spread').",
    marginFormula: "Product value − crude cost − operating cost",
    swingFactors: ["Crack spreads", "Crude selection", "Unit reliability & yields"],
    riskProfile: "Thin, volatile margins; reliability decides who profits",
  },
  {
    segment: "distribution",
    howItEarns: "Earns throughput fees or a supply margin for moving products from terminals to customers.",
    marginFormula: "Throughput × fee − (terminal + transport costs)",
    swingFactors: ["Truck & bay utilisation", "Measurement losses", "Logistics efficiency"],
    riskProfile: "Cost-efficiency game; scale and logistics matter most",
  },
  {
    segment: "marketing",
    howItEarns: "Sells fuel at a retail margin per litre plus income from convenience retail, car wash, EV charging and services.",
    marginFormula: "(Fuel margin × volume) + non-fuel gross margin − site costs",
    swingFactors: ["Local price competition", "Footfall & shop conversion", "Wetstock losses"],
    riskProfile: "Customer-facing; brand, location and convenience drive returns",
  },
];

export interface Kpi {
  name: string;
  segment: ValueChainSegment | "cross-cutting";
  definition: string;
  formula: string;
  digitalLever: string;
}

export const kpis: Kpi[] = [
  { name: "Lifting cost", segment: "upstream", definition: "Operating cost to produce each barrel of oil equivalent", formula: "Production opex ÷ barrels of oil equivalent produced", digitalLever: "Automation, remote operations, predictive maintenance" },
  { name: "Production efficiency", segment: "upstream", definition: "Actual production as a share of the maximum the wells and facilities could deliver", formula: "Actual production ÷ potential production × 100", digitalLever: "Well surveillance and exception-based operations" },
  { name: "Asset availability", segment: "midstream", definition: "Share of time an asset can run when required", formula: "(Total time − downtime) ÷ total time × 100", digitalLever: "Condition monitoring and health scores" },
  { name: "Gross refining margin", segment: "refining", definition: "Value of products minus cost of crude, per barrel processed", formula: "(Product revenue − crude cost) ÷ barrels processed", digitalLever: "Margin analytics and crude selection" },
  { name: "Utilisation", segment: "refining", definition: "Crude actually processed as a share of nameplate capacity", formula: "Crude processed ÷ capacity × 100", digitalLever: "Advanced process control, reliability programmes" },
  { name: "Truck turnaround time", segment: "distribution", definition: "Time from a truck entering the terminal to leaving loaded", formula: "Exit time − entry time (average)", digitalLever: "Slot booking and terminal automation" },
  { name: "Wetstock loss", segment: "marketing", definition: "Unexplained fuel loss between deliveries, sales and stock", formula: "(Opening + deliveries − sales − closing) ÷ sales × 100", digitalLever: "Automatic tank gauging and loss analytics" },
  { name: "Non-fuel share of margin", segment: "marketing", definition: "Share of site gross margin from shop and services", formula: "Non-fuel gross margin ÷ total gross margin × 100", digitalLever: "Loyalty, personalised offers, site scorecards" },
  { name: "Tier 1 PSE rate", segment: "cross-cutting", definition: "Serious process safety events normalised by hours worked", formula: "Tier 1 events × 200,000 ÷ total work hours", digitalLever: "Barrier management and incident analytics" },
  { name: "Methane intensity", segment: "cross-cutting", definition: "Methane emitted relative to gas marketed or produced", formula: "Methane emitted ÷ gas produced × 100", digitalLever: "LDAR, satellite detection and MRV" },
];
