import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { AdminDashboard } from "./components/AdminDashboard";
import { MigrantList } from "./components/MigrantList";
import { MigrantForm } from "./components/MigrantForm";
import { MigrantDetails } from "./components/MigrantDetails";
import { FinancialSupport } from "./components/FinancialSupport";
import { HealthService } from "./components/HealthService";
import { Reports } from "./components/Reports";
import { NotFound } from "./components/NotFound";
import { Login } from "./components/Login";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "migrants", Component: MigrantList },
      { path: "migrants/new", Component: MigrantForm },
      { path: "migrants/:id/edit", Component: MigrantForm },
      { path: "migrants/:id", Component: MigrantDetails },
      { path: "migrants/:id/financial-support", Component: FinancialSupport },
      { path: "migrants/:id/health", Component: HealthService },
      { path: "reports", Component: Reports },
      { path: "*", Component: NotFound },
    ],
  },
]);