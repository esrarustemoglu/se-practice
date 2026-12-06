import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { LanguageProvider } from "../i18n/LanguageContext";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fcfbf8] px-4 text-[#162423]">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-[#123c3a]">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-[#4a5d5b]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-[#123c3a] px-4 py-2 text-sm font-medium text-[#f3ede2] transition-colors hover:bg-[#0e302e]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fcfbf8] px-4 text-[#162423]">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">
          This page did not load
        </h1>
        <p className="mt-2 text-sm text-[#4a5d5b]">
          An unexpected error occurred. Try refreshing or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-lg bg-[#123c3a] px-4 py-2 text-sm font-medium text-[#f3ede2] transition-colors hover:bg-[#0e302e]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-[#d6dedb] bg-white px-4 py-2 text-sm font-medium text-[#162423] transition-colors hover:bg-[#f3ede2]"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Rustemoglu Esra Zhibek — Information Systems Student" },
      {
        name: "description",
        content:
          "Portfolio of Rustemoglu Esra Zhibek, Information Systems student at KBTU: full-stack web, Linux and DevOps.",
      },
      { name: "author", content: "Rustemoglu Esra Zhibek" },
      {
        property: "og:title",
        content: "Rustemoglu Esra Zhibek — Information Systems Student",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Rustemoglu Esra Zhibek, Information Systems student at KBTU: full-stack web, Linux and DevOps.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#fcfbf8] text-[#162423] antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Outlet />
      </LanguageProvider>
    </QueryClientProvider>
  );
}