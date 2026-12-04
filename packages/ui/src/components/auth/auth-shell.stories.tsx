import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../ui/button.js";
import { Input } from "../ui/input.js";
import { AuthShell } from "./auth-shell.js";

const meta = {
  title: "Shell/AuthShell",
  component: AuthShell,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof AuthShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {
  args: {
    title: "Sign in to Noirly",
    lead: "One account for Ledger, Flow, Split and Pulse",
    logo: <span className="font-display text-2xl font-medium">Noirly</span>,
    children: (
      <div className="grid gap-4">
        <Input type="email" placeholder="Email" aria-label="Email" />
        <Button className="w-full">Continue</Button>
      </div>
    ),
    footer: <p>No account yet? Create one in a minute</p>,
  },
};
