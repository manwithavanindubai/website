import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import type { LinksFunction } from "@remix-run/cloudflare";

import "./tailwind.css";

export const links: LinksFunction = () => [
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
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11234436626"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-11234436626');

              if (!window.__whatsappContactTracking) {
                window.__whatsappContactTracking = true;

                document.addEventListener('click', function(event) {
                  var target = event.target;
                  if (!(target instanceof Element)) return;

                  var link = target.closest('a[href]');
                  if (!link) return;

                  try {
                    var url = new URL(link.href, window.location.href);
                    var isWhatsApp =
                      url.hostname === 'wa.me' ||
                      url.hostname === 'api.whatsapp.com' ||
                      url.hostname === 'web.whatsapp.com';

                    if (!isWhatsApp) return;

                    gtag('event', 'conversion', {
                      'send_to': 'AW-11234436626/eazrCJOCgO8cEJLM_-wp',
                      'value': 1.0,
                      'currency': 'AED'
                    });
                  } catch (error) {
                    // Keep the contact link working.
                  }
                }, true);
              }
            `,
          }}
        />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <Meta />
        <Links />
      </head>
      <body className="bg-white text-gray-900 font-inter">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
