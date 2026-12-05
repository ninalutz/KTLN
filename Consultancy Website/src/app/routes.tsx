import { createBrowserRouter } from "react-router";
import {
  About,
  Home,
  NotFound,
  PastWork,
  Services,
  SiteLayout,
  Team,
  WorkWithUs,
} from "../site";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "team", Component: Team },
      { path: "past-work", Component: PastWork },
      { path: "work-with-us", Component: WorkWithUs },
      { path: "*", Component: NotFound },
    ],
  },
]);
