
import {
  Outlet,
  createFileRoute,
} from "@tanstack/react-router";

export const Route = createFileRoute(
  "/tours/$tourId",
)({
  component: TourDetailsLayout,
});

function TourDetailsLayout() {
  return <Outlet />;
}