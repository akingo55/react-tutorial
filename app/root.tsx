import {
  isRouteErrorResponse,
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const location = useLocation();
  const message = location.state?.message;
  const messageType = location.state?.type ?? "success";
  const flashMessageClass =
    messageType === "warning"
      ? "border-b border-amber-200 bg-amber-50 px-6 py-3 text-sm font-medium text-amber-800"
      : "border-b border-emerald-200 bg-emerald-50 px-6 py-3 text-sm font-medium text-emerald-800";

  return (
    <>
      <header className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <NavLink to="/" className="text-lg font-bold">
            Task App
          </NavLink>

          <nav className="flex gap-4">
            <NavLink
              to="/"
              className="text-sm font-medium text-slate-300 hover:text-white"
            >
              Home
            </NavLink>
            <NavLink
              to="/tasks"
              className="text-sm font-medium text-slate-300 hover:text-white"
            >
              Tasks
            </NavLink>
            <NavLink
              to="/tasks/new"
              className="text-sm font-medium text-slate-300 hover:text-white"
            >
              New Task
            </NavLink>
          </nav>
        </div>
      </header>

      {message && (
        <div className={flashMessageClass}>
           <div className="mx-auto max-w-4xl">{message}</div>
        </div>
      )}

      <div className="mx-auto max-w-4xl px-6 py-8">
        <Outlet />
      </div>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
