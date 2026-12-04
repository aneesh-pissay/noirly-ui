import type { Meta, StoryObj } from "@storybook/react";
import { AppShell } from "./app-shell.js";
import { PageContainer } from "./page-container.js";
import { PageHeader } from "./page-header.js";
import { Button } from "../ui/button.js";
import { Badge } from "../ui/badge.js";
import { Avatar } from "../ui/avatar.js";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card.js";
import { StatCell, StatGroup } from "../ui/stat.js";
import { DataTable, type DataTableColumn } from "../ui/data-table.js";
import { Tabs } from "../ui/tabs.js";
import { EmptyState } from "../ui/empty-state.js";
import { SkeletonRows } from "../ui/skeleton.js";
import { SidebarBrand } from "./sidebar-brand.js";

const meta = {
  title: "Shell/AppShell",
  component: AppShell,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

const groups = [
  {
    items: [
      { href: "/overview", label: "Overview" },
      { href: "/accounts", label: "Accounts" },
    ],
  },
  {
    label: "Money",
    items: [
      { href: "/transactions", label: "Transactions", badge: 12 },
      { href: "/budgets", label: "Budgets" },
      { href: "/reports", label: "Reports" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { href: "/members", label: "Members" },
      { href: "/settings", label: "Settings" },
    ],
  },
];

const brand = (
  <SidebarBrand
    logo={<span className="font-display text-[0.9375rem] font-medium">L</span>}
    title="Ledger"
    subtitle="Household"
  />
);

const footer = (
  <div className="flex items-center gap-2 px-1">
    <Avatar name="Riya Menon" />
    <span className="flex min-w-0 flex-col">
      <span className="truncate text-[0.8125rem] font-medium leading-5">Riya Menon</span>
      <span className="text-[0.75rem] leading-4 text-[var(--text-muted)]">Owner</span>
    </span>
  </div>
);

type Account = {
  id: string;
  name: string;
  type: string;
  balance: string;
  updated: string;
  status: "active" | "syncing";
};

const accounts: Account[] = [
  { id: "1", name: "HDFC Savings", type: "Bank", balance: "₹2,10,400", updated: "2h ago", status: "active" },
  { id: "2", name: "ICICI Credit", type: "Card", balance: "−₹18,240", updated: "2h ago", status: "active" },
  { id: "3", name: "Zerodha", type: "Investment", balance: "₹2,90,750", updated: "1d ago", status: "syncing" },
  { id: "4", name: "Cash", type: "Wallet", balance: "₹1,240", updated: "3d ago", status: "active" },
];

const columns: DataTableColumn<Account>[] = [
  { id: "name", header: "Account", primary: true, cell: (r) => r.name },
  { id: "type", header: "Type", hideOnMobile: true, cell: (r) => r.type },
  {
    id: "status",
    header: "Status",
    hideOnMobile: true,
    cell: (r) => (
      <Badge dot tone={r.status === "active" ? "positive" : "neutral"}>
        {r.status === "active" ? "Active" : "Syncing"}
      </Badge>
    ),
  },
  { id: "balance", header: "Balance", numeric: true, cell: (r) => r.balance },
  { id: "updated", header: "Updated", numeric: true, hideOnMobile: true, cell: (r) => r.updated },
];

export const Ledger: Story = {
  args: {
    sidebar: { brand, groups, footer },
    header: {
      breadcrumb: [{ label: "Ledger", href: "/" }, { label: "Accounts" }],
      brand: <span className="text-[0.9375rem] font-medium">Accounts</span>,
      onCommandClick: () => {},
      actions: <Avatar name="Riya Menon" />,
    },
    children: (
      <PageContainer>
        <PageHeader
          eyebrow="4 active, 1 syncing"
          title="Accounts"
          lead="What you own and owe, reconciled every few hours"
          action={
            <>
              <Button variant="secondary" size="sm">
                Import
              </Button>
              <Button size="sm">Add account</Button>
            </>
          }
          toolbar={
            <Tabs
              aria-label="Account views"
              activeId="all"
              items={[
                { id: "all", label: "All", count: 4 },
                { id: "banks", label: "Banks", count: 1 },
                { id: "cards", label: "Cards", count: 1 },
                { id: "archived", label: "Archived" },
              ]}
            />
          }
        />

        <StatGroup>
          <StatCell label="Net worth" value="₹4,82,910" delta="4.2%" trend="up" caption="vs last month" />
          <StatCell label="Spent this month" value="₹18,240" delta="1.1%" trend="down" caption="vs last month" />
          <StatCell label="Budget left" value="₹31,760" delta="63%" trend="flat" caption="of ₹50,000" />
          <StatCell label="Accounts" value="4" caption="1 syncing" />
        </StatGroup>

        <Card>
          <CardHeader>
            <CardTitle>All accounts</CardTitle>
          </CardHeader>
          <DataTable columns={columns} rows={accounts} rowKey={(r) => r.id} caption="Accounts" />
        </Card>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <CardContent>
              <SkeletonRows rows={4} />
            </CardContent>
          </Card>
          <Card>
            <EmptyState
              title="No budgets yet"
              description="Set a monthly cap on a category and Ledger will track what is left."
              action={<Button size="sm">Create a budget</Button>}
            />
          </Card>
        </div>
      </PageContainer>
    ),
  },
};
