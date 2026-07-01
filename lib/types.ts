// ---------------------------------------------------------------------------
// Content model for the bilingual (Arabic-first) documentation site.
// Every localizable string is expressed as { ar, en } so Arabic and English
// stay in structural parity. Pages are authored as JSON "block" arrays and
// rendered by a single BlockRenderer, guaranteeing consistent styling.
// ---------------------------------------------------------------------------

export type Locale = "ar" | "en";

export interface LangText {
  ar: string;
  en: string;
}

export type Status =
  | "confirmed"
  | "assumption"
  | "tbd"
  | "risk"
  | "decision"
  | "mvp"
  | "phase2"
  | "phase3"
  | "future";

export interface Badge {
  label: LangText;
  status: Status;
}

// --- Block union ------------------------------------------------------------

export interface LeadBlock {
  type: "lead";
  text: LangText;
}

export interface HeadingBlock {
  type: "heading";
  level?: 2 | 3;
  text: LangText;
  id?: string;
}

export interface ParagraphBlock {
  type: "paragraph";
  text: LangText;
}

export interface ListBlock {
  type: "list";
  ordered?: boolean;
  items: LangText[];
}

export interface CalloutBlock {
  type: "callout";
  variant:
    | "info"
    | "success"
    | "warning"
    | "danger"
    | "assumption"
    | "tbd"
    | "decision";
  title?: LangText;
  text: LangText;
}

export interface TableBlock {
  type: "table";
  headers: LangText[];
  rows: LangText[][];
  caption?: LangText;
  dense?: boolean;
}

export interface CardsBlock {
  type: "cards";
  columns?: 2 | 3 | 4;
  items: {
    title: LangText;
    text: LangText;
    badge?: Badge;
    icon?: string;
  }[];
}

export interface KpiGridBlock {
  type: "kpiGrid";
  items: {
    label: LangText;
    value?: LangText;
    target?: LangText;
  }[];
}

export interface BadgesBlock {
  type: "badges";
  title?: LangText;
  items: Badge[];
}

export interface ChecklistBlock {
  type: "checklist";
  title?: LangText;
  items: LangText[];
}

export interface FlowBlock {
  type: "flow";
  title?: LangText;
  orientation?: "horizontal" | "vertical";
  steps: {
    title: LangText;
    text?: LangText;
    actor?: LangText;
  }[];
  caption?: LangText;
}

export interface ArchitectureBlock {
  type: "architecture";
  layers: {
    name: LangText;
    description?: LangText;
    components: { name: LangText; note?: LangText }[];
  }[];
  caption?: LangText;
}

export interface ErdBlock {
  type: "erd";
  entities: {
    name: string; // technical identifier (LTR)
    code?: string; // e.g. ENT-001
    fields: {
      name: string;
      type?: string;
      key?: "PK" | "FK" | "";
      note?: LangText;
    }[];
  }[];
  relationships: {
    from: string;
    to: string;
    label: LangText;
    cardinality?: string; // e.g. "1..*"
  }[];
  caption?: LangText;
}

export interface TimelineBlock {
  type: "timeline";
  items: {
    phase: LangText;
    duration: LangText;
    detail: LangText;
    badge?: Badge;
  }[];
  caption?: LangText;
}

export interface MatrixBlock {
  type: "matrix";
  rowHeader: LangText;
  columns: LangText[];
  rows: {
    label: LangText;
    cells: string[]; // "full" | "partial" | "none" | "yes" | "no" | literal
  }[];
  legend?: { symbol: string; meaning: LangText }[];
  caption?: LangText;
}

export interface DividerBlock {
  type: "divider";
}

export interface RelatedBlock {
  type: "related";
  title?: LangText;
  links: string[]; // page slugs
}

export interface ScreensBlock {
  type: "screens";
  kind: "app" | "admin"; // rendered high-fidelity mockup gallery
}

export type Block =
  | LeadBlock
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | CalloutBlock
  | TableBlock
  | CardsBlock
  | KpiGridBlock
  | BadgesBlock
  | ChecklistBlock
  | FlowBlock
  | ArchitectureBlock
  | ErdBlock
  | TimelineBlock
  | MatrixBlock
  | DividerBlock
  | RelatedBlock
  | ScreensBlock;

export type PageCategory =
  | "commercial"
  | "business"
  | "product"
  | "technical"
  | "delivery"
  | "design";

export interface DocPage {
  slug: string;
  code: string; // short code, e.g. "BRD"
  order: number;
  category: PageCategory;
  icon: string;
  title: LangText;
  subtitle?: LangText;
  summary: LangText;
  blocks: Block[];
}
