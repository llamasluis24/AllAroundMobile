import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/services/mobile-home-leveling")({
  component: MobileHomeLevelingLayout,
});

function MobileHomeLevelingLayout() {
  return <Outlet />;
}
