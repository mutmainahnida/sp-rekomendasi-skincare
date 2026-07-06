import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from "@tanstack/react-router"
import { AppLayout } from "./components/layout/app-layout.tsx"
import { getUser } from "./libs/auth.ts"
import { LandingPage } from "./pages/Landing.tsx"
import { LoginPage } from "./pages/Login.tsx"
import { RegisterPage } from "./pages/Signup.tsx"
import { DashboardPage } from "./pages/MainPage.tsx"
import { ScreeningIntroPage } from "./pages/ScreeningIntro.tsx"
import { ScreeningQuestionsPage } from "./pages/ScreeningQuestions.tsx"
import { AnalysisPage } from "./pages/Analysis.tsx"
import { ResultPage } from "./pages/Result.tsx"
import { RecommendationsPage } from "./pages/Recommendations.tsx"
import { HistoryPage } from "./pages/History.tsx"
import { ProfilePage } from "./pages/Profile.tsx"

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: () => {
    if (getUser()) throw redirect({ to: "/dashboard" })
  },
  component: LoginPage,
})

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  beforeLoad: () => {
    if (getUser()) throw redirect({ to: "/dashboard" })
  },
  component: RegisterPage,
})

// Pathless authenticated layout route
const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app",
  beforeLoad: () => {
    if (!getUser()) throw redirect({ to: "/login" })
  },
  component: AppLayout,
})

const dashboardRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/dashboard",
  component: DashboardPage,
})

const screeningRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/screening",
  component: ScreeningIntroPage,
})

const questionsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/screening/questions",
  component: ScreeningQuestionsPage,
})

const analysisRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/screening/analysis",
  component: AnalysisPage,
})

const resultRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/screening/result",
  component: ResultPage,
})

const recommendationsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/recommendations",
  component: RecommendationsPage,
})

const historyRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/history",
  component: HistoryPage,
})

const profileRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/profile",
  component: ProfilePage,
})

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  appRoute.addChildren([
    dashboardRoute,
    screeningRoute,
    questionsRoute,
    analysisRoute,
    resultRoute,
    recommendationsRoute,
    historyRoute,
    profileRoute,
  ]),
])

export const router = createRouter({ routeTree })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
