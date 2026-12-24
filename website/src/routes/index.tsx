import { createFileRoute } from "@tanstack/react-router";
import { Closing, Questions } from "~/components/sections/after";
import { Hero } from "~/components/sections/hero";
import { TicketToPrompt } from "~/components/sections/prompt";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <main>
      <Hero />
      <TicketToPrompt />
      <Questions />
      <Closing />
    </main>
  );
}
