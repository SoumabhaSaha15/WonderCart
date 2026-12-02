import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main
      data-route-focus
      tabIndex={-1}
      className="mx-auto min-h-svh w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
    >
      <h1 className="text-4xl font-semibold tracking-tight">About</h1>
    </main>
  );
}
