import React from "react";
import {
  PagesDemo,
  DataFetchingDemo,
  ISRDemo,
  StaticFileDemo,
  PreRenderingDemo,
  PartialPreRenderingDemo,
  SSRDemo,
  CSRDemo,
  RoutingDemo,
  NestedRoutingDemo,
  DynamicRoutingDemo,
  ImperativeRoutingDemo,
  LinkDemo,
  TypeScriptDemo,
  EnvDemo,
  FileConventionsDemo,
  ESLintDemo,
  APIRoutesDemo,
  DynamicAPIDemo,
  RouteHandlersDemo,
  MiddlewareDemo,
  ResponseHelpersDemo,
} from "@/components/Demos";

export type SubTopic = {
  id: string;
  title: string;
  theory: string;
  code: string;
  result: string;
  demo?: React.ComponentType;
};

export type Topic = {
  id: string;
  title: string;
  subTopics: SubTopic[];
};



//Routing Demo Components 
const RoutingDemo = () => (
  <div className="p-4 bg-blue-50 rounded-lg">
    <h2 className="text-xl font-bold text-blue-800">File-Based Routing</h2>
    <div className="mt-2 text-blue-600">
      <p>📁 app/about/page.tsx → /about</p>
      <p>📁 app/contact/page.tsx → /contact</p>
      <p>📁 app/blog/page.tsx → /blog</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• No configuration needed</p>
      <p>• Automatic route generation</p>
      <p>• SEO-friendly URLs</p>
    </div>
  </div>
);

const NestedRoutingDemo = () => (
  <div className="p-4 bg-green-50 rounded-lg">
    <h2 className="text-xl font-bold text-green-800">Nested Routes</h2>
    <div className="mt-2 text-green-600">
      <p>📁 app/dashboard/page.tsx → /dashboard</p>
      <p>📁 app/dashboard/settings/page.tsx → /dashboard/settings</p>
      <p>📁 app/dashboard/profile/page.tsx → /dashboard/profile</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• Hierarchical URL structure</p>
      <p>• Shared layouts possible</p>
      <p>• Organized code structure</p>
    </div>
  </div>
);

const DynamicRoutingDemo = () => {
  const [currentId, setCurrentId] = React.useState("123");
  
  return (
    <div className="p-4 bg-purple-50 rounded-lg">
      <h2 className="text-xl font-bold text-purple-800">Dynamic Routes</h2>
      <div className="mt-2">
        <p className="text-purple-600">📁 app/blog/[id]/page.tsx</p>
        <div className="mt-2 p-2 bg-white rounded border">
          <p className="text-sm text-gray-600">Current ID: {currentId}</p>
          <div className="mt-2 space-x-2">
            <button 
              onClick={() => setCurrentId("123")}
              className="px-2 py-1 bg-purple-200 rounded text-sm hover:bg-purple-300"
            >
              ID: 123
            </button>
            <button 
              onClick={() => setCurrentId("456")}
              className="px-2 py-1 bg-purple-200 rounded text-sm hover:bg-purple-300"
            >
              ID: 456
            </button>
            <button 
              onClick={() => setCurrentId("789")}
              className="px-2 py-1 bg-purple-200 rounded text-sm hover:bg-purple-300"
            >
              ID: 789
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            URL: /blog/{currentId}
          </p>
        </div>
      </div>
    </div>
  );
};

const ImperativeRoutingDemo = () => {
  const [currentPath, setCurrentPath] = React.useState("/home");
  
  const navigate = (path: string) => {
    setCurrentPath(path);
  };
  
  return (
    <div className="p-4 bg-orange-50 rounded-lg">
      <h2 className="text-xl font-bold text-orange-800">Programmatic Navigation</h2>
      <div className="mt-2">
        <p className="text-orange-600">Current Path: {currentPath}</p>
        <div className="mt-2 space-x-2">
          <button 
            onClick={() => navigate("/about")}
            className="px-3 py-1 bg-orange-200 rounded hover:bg-orange-300"
          >
            Go to About
          </button>
          <button 
            onClick={() => navigate("/contact")}
            className="px-3 py-1 bg-orange-200 rounded hover:bg-orange-300"
          >
            Go to Contact
          </button>
          <button 
            onClick={() => navigate("/dashboard")}
            className="px-3 py-1 bg-orange-200 rounded hover:bg-orange-300"
          >
            Go to Dashboard
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Uses router.push() for navigation
        </p>
      </div>
    </div>
  );
};

const LinkDemo = () => (
  <div className="p-4 bg-indigo-50 rounded-lg">
    <h2 className="text-xl font-bold text-indigo-800">Client-Side Navigation</h2>
    <div className="mt-2 text-indigo-600">
      <p>🔗 Link components provide:</p>
      <div className="mt-2 text-sm text-gray-600">
        <p>• Fast client-side navigation</p>
        <p>• Prefetching for better performance</p>
        <p>• No full page reload</p>
        <p>• Maintains app state</p>
      </div>
    </div>
    <div className="mt-2 p-2 bg-white rounded border">
      <p className="text-sm text-gray-600">Example:</p>
      <code className="text-xs bg-gray-100 p-1 rounded">
        &lt;Link href="/about"&gt;About Us&lt;/Link&gt;
      </code>
    </div>
  </div>
);

// Configuration Demo Components
const TypeScriptDemo = () => (
  <div className="p-4 bg-blue-50 rounded-lg">
    <h2 className="text-xl font-bold text-blue-800">TypeScript Support</h2>
    <div className="mt-2 text-blue-600">
      <p>✅ Type safety out of the box</p>
      <p>✅ Auto-generated tsconfig.json</p>
      <p>✅ IntelliSense and error checking</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• .tsx files for React components</p>
      <p>• .ts files for utilities and configs</p>
      <p>• Automatic type inference</p>
    </div>
  </div>
);

const EnvDemo = () => {
  const [envVars, setEnvVars] = React.useState({
    apiUrl: "http://localhost:3000",
    nodeEnv: "development",
    publicVar: "This is public!"
  });

  return (
    <div className="p-4 bg-green-50 rounded-lg">
      <h2 className="text-xl font-bold text-green-800">Environment Variables</h2>
      <div className="mt-2">
        <div className="space-y-2">
          <div className="p-2 bg-white rounded border">
            <p className="text-sm text-gray-600">NEXT_PUBLIC_API_URL</p>
            <p className="text-green-600 font-mono">{envVars.apiUrl}</p>
          </div>
          <div className="p-2 bg-white rounded border">
            <p className="text-sm text-gray-600">NODE_ENV</p>
            <p className="text-green-600 font-mono">{envVars.nodeEnv}</p>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-600">
          <p>• NEXT_PUBLIC_ prefix for client access</p>
          <p>• Server-only vars stay secure</p>
          <p>• Automatic validation</p>
        </div>
      </div>
    </div>
  );
};

const FileConventionsDemo = () => (
  <div className="p-4 bg-purple-50 rounded-lg">
    <h2 className="text-xl font-bold text-purple-800">File Conventions</h2>
    <div className="mt-2 text-purple-600">
      <p>📄 page.tsx → Route component</p>
      <p>🏗️ layout.tsx → Shared layout</p>
      <p>⏳ loading.tsx → Loading UI</p>
      <p>❌ error.tsx → Error boundary</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• Automatic behavior based on filename</p>
      <p>• Consistent app structure</p>
      <p>• Built-in error handling</p>
    </div>
  </div>
);

const ESLintDemo = () => (
  <div className="p-4 bg-orange-50 rounded-lg">
    <h2 className="text-xl font-bold text-orange-800">ESLint Integration</h2>
    <div className="mt-2 text-orange-600">
      <p> Next.js recommended rules</p>
      <p> React best practices</p>
      <p> TypeScript support</p>
    </div>
    <div className="mt-2 p-2 bg-white rounded border">
      <p className="text-sm text-gray-600">Command:</p>
      <code className="text-xs bg-gray-100 p-1 rounded">npm run lint</code>
    </div>
  </div>
);

// API Demo Components
const APIRoutesDemo = () => {
  const [response, setResponse] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const testAPI = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hello');
      const data = await res.json();
      setResponse(data);
    } catch (error) {
      setResponse({ error: 'API not available' });
    }
    setLoading(false);
  };

  return (
    <div className="p-4 bg-blue-50 rounded-lg">
      <h2 className="text-xl font-bold text-blue-800">API Routes Demo</h2>
      <div className="mt-2">
        <button 
          onClick={testAPI}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Testing...' : 'Test API'}
        </button>
        {response && (
          <div className="mt-2 p-2 bg-white rounded border">
            <p className="text-sm text-gray-600">Response:</p>
            <pre className="text-xs bg-gray-100 p-2 rounded mt-1">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

const DynamicAPIDemo = () => {
  const [id, setId] = React.useState("123");
  const [response, setResponse] = React.useState(null);

  const testDynamicAPI = async () => {
    try {
      const res = await fetch(`/api/users/${id}`);
      const data = await res.json();
      setResponse(data);
    } catch (error) {
      setResponse({ error: 'Dynamic API not available' });
    }
  };

  return (
    <div className="p-4 bg-green-50 rounded-lg">
      <h2 className="text-xl font-bold text-green-800">Dynamic API Routes</h2>
      <div className="mt-2">
        <div className="flex items-center space-x-2 mb-2">
          <input 
            type="text" 
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="px-2 py-1 border rounded text-sm"
            placeholder="Enter ID"
          />
          <button 
            onClick={testDynamicAPI}
            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
          >
            Test
          </button>
        </div>
        <p className="text-sm text-gray-600">URL: /api/users/{id}</p>
        {response && (
          <div className="mt-2 p-2 bg-white rounded border">
            <pre className="text-xs bg-gray-100 p-2 rounded">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

const RouteHandlersDemo = () => (
  <div className="p-4 bg-purple-50 rounded-lg">
    <h2 className="text-xl font-bold text-purple-800">App Router Route Handlers</h2>
    <div className="mt-2 text-purple-600">
      <p> HTTP methods: GET, POST, PUT, DELETE</p>
      <p> Type-safe with TypeScript</p>
      <p> Built-in request/response helpers</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• app/api/hello/route.ts</p>
      <p>• Export named functions (GET, POST, etc.)</p>
      <p>• Use NextResponse for responses</p>
    </div>
  </div>
);

const MiddlewareDemo = () => (
  <div className="p-4 bg-orange-50 rounded-lg">
    <h2 className="text-xl font-bold text-orange-800">API Middleware</h2>
    <div className="mt-2 text-orange-600">
      <p>🔐 Authentication & Authorization</p>
      <p>📝 Request/Response logging</p>
      <p>🛡️ Rate limiting & validation</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• Runs before route handlers</p>
      <p>• Can modify requests/responses</p>
      <p>• Perfect for cross-cutting concerns</p>
    </div>
  </div>
);

const ResponseHelpersDemo = () => (
  <div className="p-4 bg-indigo-50 rounded-lg">
    <h2 className="text-xl font-bold text-indigo-800">Response Helpers</h2>
    <div className="mt-2 text-indigo-600">
      <p> NextResponse.json() - JSON responses</p>
      <p> NextResponse.text() - Text responses</p>
      <p> NextResponse.redirect() - Redirects</p>
    </div>
    <div className="mt-2 text-sm text-gray-600">
      <p>• Set custom headers</p>
      <p>• Control status codes</p>
      <p>• Type-safe responses</p>
    </div>
  </div>
);
// (moved routing demo components above topics array)

// (moved configuration demo components above topics array)

// (moved API demo components above topics array)

export const topics: Topic[] = [
  {
    id: "features",
    title: "Next.js Features",
    subTopics: [
      { 
        id: "pages", 
        title: "Next.js - Pages", 
        theory: "Pages are the foundation of Next.js applications. In the App Router (Next.js 13+), each page is a React component that lives in the app directory. When you create a file called page.tsx, it automatically becomes a route that users can visit. This file-based routing system makes it incredibly easy to create new pages - just add a new folder with a page.tsx file inside it! Pages can be server components (default) or client components (with 'use client' directive). Server components render on the server and are great for SEO and performance, while client components run in the browser and can use React hooks and browser APIs.", 
        code: `// app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About Our Company</h1>
      <p>This page was created by simply adding a page.tsx file!</p>
    </div>
  );
}`,
        result: "This creates a route at /about that displays the About page",
        demo: PagesDemo
      },
      { 
        id: "data-fetching", 
        title: "Next.js - Data Fetching", 
        theory: "Next.js provides multiple ways to fetch data, each optimized for different use cases. Server-Side Rendering (SSR) fetches data on every request, perfect for dynamic content that changes frequently. Static Site Generation (SSG) fetches data at build time, ideal for content that doesn't change often. Client-Side Rendering (CSR) fetches data in the browser using useEffect, great for interactive features. The App Router introduces new patterns like async server components and the fetch API with built-in caching. You can also use libraries like SWR or React Query for more advanced client-side data fetching with caching, revalidation, and optimistic updates.", 
        code: `// Server Component (SSR/SSG)
async function getServerData() {
  const res = await fetch('https://api.example.com/data');
  return res.json();
}

export default async function Page() {
  const data = await getServerData();
  return <h1>{data.title}</h1>;
}

// Client Component (CSR)
"use client";
import { useEffect, useState } from 'react';

export default function ClientPage() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []);
  
  return <h1>{data?.title || 'Loading...'}</h1>;
}`,
        result: "Different rendering strategies for different needs",
        demo: DataFetchingDemo
      },
      { 
        id: "isr", 
        title: "Next.js - ISR (Incremental Static Regeneration)", 
        theory: "ISR is one of Next.js's most powerful features! It combines the benefits of static generation (fast loading) with the flexibility of server-side rendering (fresh data). With ISR, your pages are statically generated at build time, but they can be regenerated in the background when new requests come in. You set a revalidation time (like 60 seconds), and if a request comes in after that time, Next.js serves the cached version while regenerating the page in the background. This means users always get fast responses, but the content stays relatively fresh. Perfect for blogs, e-commerce product pages, or any content that changes occasionally but doesn't need to be real-time.", 
        code: `// pages/posts/[id].js (Pages Router)
export async function getStaticProps({ params }) {
  const post = await fetchPost(params.id);
  
  return {
    props: { post },
    revalidate: 60 // Regenerate every 60 seconds
  };
}

// app/posts/[id]/page.tsx (App Router)
export default async function PostPage({ params }) {
  const post = await fetch(\`/api/posts/\${params.id}\`, {
    next: { revalidate: 60 } // ISR with 60s revalidation
  });
  
  return <h1>{post.title}</h1>;
}`,
        result: "Static performance with dynamic freshness",
        demo: ISRDemo
      },
      { 
        id: "static-file-serving", 
        title: "Next.js - Static File Serving", 
        theory: "Next.js makes serving static files incredibly simple. Any file you place in the public directory becomes available at the root of your domain. For example, if you put logo.png in the public folder, it's accessible at yoursite.com/logo.png. This is perfect for images, icons, fonts, robots.txt, favicon.ico, and other static assets. The public directory is served directly by Next.js, so these files are optimized and cached properly. You can organize files in subdirectories within public, and they'll maintain that structure in the URL. Remember: never import files from the public directory in your code - always reference them by their public URL path.", 
        code: `// File structure:
// public/
//   ├── logo.png
//   ├── favicon.ico
//   ├── images/
//   │   └── hero.jpg
//   └── icons/
//       └── arrow.svg

// Usage in components:
export default function HomePage() {
  return (
    <div>
      <img src="/logo.png" alt="Company Logo" />
      <img src="/images/hero.jpg" alt="Hero Image" />
      <img src="/icons/arrow.svg" alt="Arrow" />
    </div>
  );
}`,
        result: "Files served directly from /public directory",
        demo: StaticFileDemo
      },
      { 
        id: "pre-rendering", 
        title: "Next.js - Pre-Rendering", 
        theory: "Pre-rendering is what makes Next.js so powerful for SEO and performance. Instead of sending an empty HTML shell to the browser (like traditional SPAs), Next.js generates the complete HTML for each page ahead of time. This means search engines can crawl your content, users see content immediately (even with slow JavaScript), and your Core Web Vitals scores improve dramatically. There are two types: Static Generation (build-time) and Server-Side Rendering (request-time). Static Generation is the default and recommended approach - pages are pre-rendered at build time and served from a CDN. SSR pre-renders on each request, which is slower but ensures fresh data. The beauty is that you can mix both approaches in the same app, choosing the right strategy for each page.", 
        code: `// Static Generation (default - build time)
export default function HomePage() {
  return <h1>This page is pre-rendered at build time!</h1>;
}

// Server-Side Rendering (request time)
export async function getServerSideProps() {
  const data = await fetchFreshData();
  return { props: { data } };
}

export default function DynamicPage({ data }) {
  return <h1>This page is pre-rendered on each request!</h1>;
}`,
        result: "HTML is ready before JavaScript loads",
        demo: PreRenderingDemo
      },
      { 
        id: "partial-pre-rendering", 
        title: "Next.js - Partial Pre-Rendering (PPR)", 
        theory: "Partial Pre-Rendering is an experimental feature that gives you the best of both worlds. It allows you to have some parts of your page pre-rendered (static) while other parts are rendered on-demand (dynamic). This is perfect for pages that have mostly static content but need some dynamic elements. For example, a blog post with static content but dynamic comments, or a product page with static details but dynamic pricing. PPR uses React's Suspense boundaries to identify which parts should be static and which should be dynamic. The static parts are pre-rendered at build time, while dynamic parts are rendered on the server when requested. This results in faster page loads while maintaining the flexibility of dynamic content.", 
        code: `// Static shell with dynamic content
export default function ProductPage() {
  return (
    <div>
      {/* Static content - pre-rendered */}
      <h1>Amazing Product</h1>
      <p>This content is pre-rendered at build time.</p>
      
      {/* Dynamic content - rendered on request */}
      <Suspense fallback={<div>Loading price...</div>}>
        <DynamicPricing />
      </Suspense>
      
      <Suspense fallback={<div>Loading reviews...</div>}>
        <DynamicReviews />
      </Suspense>
    </div>
  );
}`,
        result: "Mix of static and dynamic content",
        demo: PartialPreRenderingDemo
      },
      { 
        id: "server-side-rendering", 
        title: "Next.js - Server-Side Rendering (SSR)", 
        theory: "Server-Side Rendering means that your page is generated on the server for each request. This ensures that users always get the most up-to-date content, but it comes at the cost of performance since the server has to do work on every request. SSR is perfect for pages with data that changes frequently, like dashboards, real-time feeds, or personalized content. In the Pages Router, you use getServerSideProps to fetch data on each request. In the App Router, server components are rendered on the server by default. SSR is great for SEO because search engines get fully rendered HTML, and it's also good for users on slow devices since the server does the heavy lifting. However, it can be slower than static generation and puts more load on your server.", 
        code: `// Pages Router - getServerSideProps
export async function getServerSideProps(context) {
  const { req, res, query } = context;
  
  // Fetch data on each request
  const data = await fetchDataFromAPI();
  
  return {
    props: { data }
  };
}

export default function SSRPage({ data }) {
  return <h1>Fresh data: {data.title}</h1>;
}

// App Router - Server Component (default)
export default async function SSRPage() {
  // This runs on the server for each request
  const data = await fetchDataFromAPI();
  
  return <h1>Fresh data: {data.title}</h1>;
}`,
        result: "Content generated fresh on each request",
        demo: SSRDemo
      },
      { 
        id: "client-side-rendering", 
        title: "Next.js - Client-Side Rendering (CSR)", 
        theory: "Client-Side Rendering happens in the browser after the JavaScript has loaded. This is what traditional React apps do - they send an empty HTML shell and then JavaScript renders the content. CSR is great for interactive features, real-time updates, and user-specific content. In Next.js, you use the 'use client' directive to mark components that should run in the browser. These components can use React hooks like useState, useEffect, and browser APIs. CSR provides the best user experience for interactive features, but it's not great for SEO since search engines see an empty page initially. The key is to use CSR strategically - for interactive parts of your app while keeping the main content server-rendered for SEO benefits.", 
        code: `"use client";
import { useState, useEffect } from 'react';

export default function ClientComponent() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Fetch data after component mounts
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []);
  
  return (
    <div>
      <h1>Interactive Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      {data && <p>Data: {data.message}</p>}
    </div>
  );
}`,
        result: "Interactive content rendered in the browser",
        demo: CSRDemo
      }
    ]
  },

  {
    id: "routing",
    title: "Next.js Routing",
    subTopics: [
      { 
        id: "routing-basics", 
        title: "Next.js - File-Based Routing", 
        theory: "Next.js uses a file-based routing system that's incredibly intuitive. In the App Router (Next.js 13+), every page.tsx file inside the app directory automatically becomes a route. This means you don't need to configure routes manually - just create files and folders, and Next.js handles the rest! The file structure directly maps to your URL structure. For example, app/about/page.tsx creates the /about route, and app/contact/page.tsx creates the /contact route. This approach makes it easy to understand your app's structure just by looking at the file system. It also makes adding new pages as simple as creating a new file.", 
        code: `// File structure:
// app/
//   ├── page.tsx          → /
//   ├── about/
//   │   └── page.tsx      → /about
//   ├── contact/
//   │   └── page.tsx      → /contact
//   └── blog/
//       └── page.tsx      → /blog

// app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About Us</h1>
      <p>Learn more about our company!</p>
    </div>
  );
}`,
        result: "Automatic route generation based on file structure",
        demo: RoutingDemo
      },
      { 
        id: "nested-routing", 
        title: "Next.js - Nested Routing", 
        theory: "Nested routing allows you to create hierarchical URL structures that reflect your app's organization. When you create nested folders in the app directory, they automatically create nested routes. For example, app/dashboard/settings/page.tsx creates the route /dashboard/settings. This is perfect for admin panels, user dashboards, or any sectioned content. Nested routes can share layouts using layout.tsx files, which means you can have a common header, sidebar, or navigation for all pages within a section. This reduces code duplication and provides a consistent user experience. You can nest as deep as you need, creating complex but organized URL structures.", 
        code: `// File structure:
// app/
//   ├── dashboard/
//   │   ├── layout.tsx        → Shared layout for all dashboard pages
//   │   ├── page.tsx          → /dashboard
//   │   ├── settings/
//   │   │   └── page.tsx      → /dashboard/settings
//   │   ├── profile/
//   │   │   └── page.tsx      → /dashboard/profile
//   │   └── analytics/
//   │       └── page.tsx      → /dashboard/analytics

// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav>Dashboard Navigation</nav>
      <main>{children}</main>
    </div>
  );
}`,
        result: "Hierarchical routes with shared layouts",
        demo: NestedRoutingDemo
      },
      { 
        id: "dynamic-routing", 
        title: "Next.js - Dynamic Routing", 
        theory: "Dynamic routing allows you to create routes that can handle variable parameters. You use square brackets in your file names to create dynamic segments. For example, [id] creates a dynamic route parameter. This is perfect for blog posts, user profiles, product pages, or any content that needs to display different data based on a parameter. You can have multiple dynamic segments in a single route, like [category]/[id]. The parameters are passed to your page component as props, and you can use them to fetch the appropriate data. Dynamic routes are essential for creating scalable applications that can handle large amounts of content without creating individual files for each item.", 
        code: `// File structure:
// app/
//   ├── blog/
//   │   ├── [id]/
//   │   │   └── page.tsx      → /blog/123, /blog/456, etc.
//   ├── users/
//   │   ├── [userId]/
//   │   │   └── page.tsx      → /users/john, /users/jane, etc.
//   └── products/
//       ├── [category]/
//       │   └── [id]/
//       │       └── page.tsx  → /products/electronics/123

// app/blog/[id]/page.tsx
export default function BlogPost({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Blog Post {params.id}</h1>
      <p>This is blog post with ID: {params.id}</p>
    </div>
  );
}`,
        result: "Routes that adapt to different parameters",
        demo: DynamicRoutingDemo
      },
      { 
        id: "imperative-routing", 
        title: "Next.js - Programmatic Navigation", 
        theory: "Sometimes you need to navigate programmatically based on user actions, form submissions, or other events. Next.js provides the useRouter hook (in the App Router) or useRouter from next/router (in the Pages Router) to handle programmatic navigation. This is useful for redirecting users after login, navigating based on form validation, or creating custom navigation logic. The router object provides methods like push() to navigate to a new page, replace() to navigate without adding to history, and back() to go back in history. You can also pass query parameters and state when navigating programmatically.", 
        code: `"use client";
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate login
    const success = await loginUser();
    
    if (success) {
      // Navigate to dashboard after successful login
      router.push('/dashboard');
    } else {
      // Navigate to error page
      router.push('/login?error=invalid');
    }
  };
  
  const handleCancel = () => {
    // Go back to previous page
    router.back();
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button type="submit">Login</button>
      <button type="button" onClick={handleCancel}>Cancel</button>
    </form>
  );
}`,
        result: "Navigation controlled by JavaScript logic",
        demo: ImperativeRoutingDemo
      },
      { 
        id: "navigation-linking", 
        title: "Next.js - Link Component", 
        theory: "The Link component from next/link is the recommended way to handle navigation in Next.js. It provides client-side navigation, which means faster page transitions without full page reloads. Link automatically prefetches pages when they come into view, making navigation even faster. It also maintains the app's state and provides a better user experience. The Link component wraps your navigation elements and uses the href prop to specify the destination. You can style Link components just like regular anchor tags, and they work with both internal and external links. For external links, Link automatically adds the necessary attributes for security and performance.", 
        code: `import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li>
          <Link href="/" className="text-blue-600 hover:underline">
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className="text-blue-600 hover:underline">
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" className="text-blue-600 hover:underline">
            Contact
          </Link>
        </li>
        <li>
          <Link 
            href="/blog" 
            className="text-blue-600 hover:underline"
            prefetch={false} // Disable prefetching for this link
          >
            Blog
          </Link>
        </li>
      </ul>
    </nav>
  );
}`,
        result: "Fast client-side navigation with prefetching",
        demo: LinkDemo
      }
    ]
  },

// (moved configuration demo components above topics array)

  {
    id: "configuration",
    title: "Next.js Configuration",
    subTopics: [
      { 
        id: "typescript", 
        title: "Next.js - TypeScript", 
        theory: "Next.js has excellent TypeScript support built right in! When you create a new Next.js project, you can choose TypeScript as an option, and it will automatically set up everything you need. This includes a pre-configured tsconfig.json file with optimal settings for Next.js development. TypeScript provides static type checking, which helps catch errors before they reach production. It also provides better IntelliSense in your editor, making development faster and more reliable. Next.js automatically handles the compilation of TypeScript files, so you don't need to worry about build configuration. You can use .ts files for utilities and configuration, and .tsx files for React components. The framework also provides built-in types for many Next.js-specific features like page props, API routes, and more.", 
        code: `// tsconfig.json (auto-generated)
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  }
}

// Example TypeScript component
interface UserProps {
  name: string;
  age: number;
  email: string;
}

export default function UserCard({ name, age, email }: UserProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
}`,
        result: "Type-safe development with excellent tooling",
        demo: TypeScriptDemo
      },
      { 
        id: "env", 
        title: "Next.js - Environment Variables", 
        theory: "Environment variables are essential for managing different configurations across development, staging, and production environments. Next.js makes this easy with built-in support for environment variables. You can create .env.local files to store your variables, and Next.js will automatically load them. The key thing to understand is the difference between server-side and client-side variables. Variables without the NEXT_PUBLIC_ prefix are only available on the server side, keeping sensitive data secure. Variables with the NEXT_PUBLIC_ prefix are exposed to the browser, so they should never contain sensitive information like API keys or database credentials. Next.js also supports different environment files like .env.development, .env.production, and .env.local for different environments.", 
        code: `// .env.local
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=My Next.js App
SECRET_KEY=your-secret-key-here

// Server-side usage (API routes, server components)
export async function getServerSideProps() {
  const dbUrl = process.env.DATABASE_URL; // ✅ Available
  const apiUrl = process.env.NEXT_PUBLIC_API_URL; // ✅ Available
  
  return {
    props: {
      data: await fetchData(dbUrl)
    }
  };
}

// Client-side usage (browser components)
"use client";
export default function ClientComponent() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL; // ✅ Available
  const secretKey = process.env.SECRET_KEY; // ❌ Undefined (security!)
  
  return <div>API URL: {apiUrl}</div>;
}`,
        result: "Secure environment variable management",
        demo: EnvDemo
      },
      { 
        id: "file-conventions", 
        title: "Next.js - File Conventions", 
        theory: "Next.js uses a convention-based approach where specific file names have special meanings and behaviors. This makes your app structure predictable and allows Next.js to automatically handle routing, layouts, and error boundaries. The main conventions are: page.tsx creates routes, layout.tsx provides shared layouts, loading.tsx shows loading states, and error.tsx handles errors. These conventions work together to create a robust application structure. For example, if you have an error.tsx file in a route segment, it will automatically catch errors in that segment and its children. Similarly, loading.tsx files automatically show loading states while the page is being rendered. This convention-based approach reduces boilerplate code and makes your app more maintainable.", 
        code: `// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-layout">
      <nav>Dashboard Navigation</nav>
      <main>{children}</main>
    </div>
  );
}

// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );
}

// app/dashboard/error.tsx
"use client";
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="text-center p-8">
      <h2>Something went wrong!</h2>
      <button onClick={reset} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
        Try again
      </button>
    </div>
  );
}

// app/dashboard/page.tsx
export default function DashboardPage() {
  return <h1>Dashboard Content</h1>;
}`,
        result: "Automatic behavior based on file naming",
        demo: FileConventionsDemo
      },
      { 
        id: "eslint", 
        title: "Next.js - ESLint", 
        theory: "ESLint is a powerful tool for finding and fixing problems in your JavaScript/TypeScript code. Next.js comes with a built-in ESLint configuration that includes rules specifically designed for Next.js applications. This configuration includes React best practices, accessibility rules, and Next.js-specific optimizations. When you run `npm run lint`, ESLint will check your code for potential issues like unused variables, missing dependencies in useEffect, accessibility problems, and more. The Next.js ESLint config is opinionated and follows industry best practices, helping you write better, more maintainable code. You can extend or customize the configuration if needed, but the default setup is excellent for most projects.", 
        code: `// .eslintrc.json (auto-generated)
{
  "extends": ["next/core-web-vitals"]
}

// Common ESLint rules that help:
// - Prevent unused variables
// - Enforce React hooks rules
// - Check for accessibility issues
// - Optimize Next.js performance
// - Enforce consistent code style

// Example of ESLint catching issues:
function MyComponent() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    // ESLint will warn about missing dependency
    fetchData(count); // Should include 'count' in dependency array
  }, []); // ❌ Missing dependency
  
  return <div>{count}</div>;
}

// Fixed version:
function MyComponent() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    fetchData(count);
  }, [count]); //  Correct dependency array
  
  return <div>{count}</div>;
}`,
        result: "Automated code quality and best practices",
        demo: ESLintDemo
      }
    ]
  },
  {
    id: "api-backend",
    title: "Next.js API & Backend",
    subTopics: [
      { 
        id: "api-routes", 
        title: "Next.js - API Routes", 
        theory: "API Routes allow you to create backend functionality directly within your Next.js application. You can create API endpoints by adding files to the pages/api directory (Pages Router) or app/api directory (App Router). These routes handle HTTP requests and can return JSON, text, or other data formats. API Routes are perfect for handling form submissions, database operations, authentication, and integrating with external services. They run on the server side, so you can safely use environment variables, connect to databases, and perform server-side operations. Each API route file exports a default function that handles the request and response. You can access request data like query parameters, body data, and headers, and send back appropriate responses.", 
        code: `// pages/api/hello.js (Pages Router)
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json({ 
      message: 'Hello from API!',
      timestamp: new Date().toISOString(),
      method: req.method 
    });
  } else if (req.method === 'POST') {
    const { name } = req.body;
    res.status(201).json({ 
      message: \`Hello \${name}!\`,
      received: req.body 
    });
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(\`Method \${req.method} Not Allowed\`);
  }
}

// app/api/hello/route.ts (App Router)
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Hello from App Router API!',
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json({ 
    message: 'Data received!',
    data: body 
  }, { status: 201 });
}`,
        result: "Backend functionality integrated with your frontend",
        demo: APIRoutesDemo
      },
      { 
        id: "dynamic-api-routes", 
        title: "Next.js - Dynamic API Routes", 
        theory: "Dynamic API Routes allow you to create API endpoints that can handle variable parameters, just like dynamic pages. You use square brackets in your file names to create dynamic segments. This is incredibly useful for creating RESTful APIs where you need to handle different resources based on IDs or other parameters. For example, you might have /api/users/[id] to handle individual user operations, or /api/posts/[slug] to handle blog post operations. The dynamic parameters are available in your API route handler, allowing you to fetch the appropriate data and return it. This pattern is essential for building scalable APIs that can handle large amounts of data without creating individual files for each resource.", 
        code: `// pages/api/users/[id].js (Pages Router)
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  
  if (req.method === 'GET') {
    // Fetch user by ID
    const user = await fetchUserById(id as string);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } else if (req.method === 'PUT') {
    // Update user
    const updatedUser = await updateUser(id as string, req.body);
    res.status(200).json(updatedUser);
  } else if (req.method === 'DELETE') {
    // Delete user
    await deleteUser(id as string);
    res.status(204).end();
  }
}

// app/api/users/[id]/route.ts (App Router)
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await fetchUserById(params.id);
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found' }, 
      { status: 404 }
    );
  }
  
  return NextResponse.json(user);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const updatedUser = await updateUser(params.id, body);
  return NextResponse.json(updatedUser);
}`,
        result: "Flexible APIs that adapt to different parameters",
        demo: DynamicAPIDemo
      },
      { 
        id: "route-handlers", 
        title: "Next.js - Route Handlers (App Router)", 
        theory: "Route Handlers are the App Router's way of creating API endpoints. They provide a more modern and type-safe approach compared to the Pages Router API routes. Route Handlers are defined in route.ts files within the app/api directory structure. Instead of exporting a single default function, you export named functions for each HTTP method you want to handle (GET, POST, PUT, DELETE, etc.). This makes your API code more organized and easier to understand. Route Handlers use the Web APIs Request and Response objects, making them more standard and familiar to developers. They also provide better TypeScript support and integrate seamlessly with the App Router's other features like Server Components and Server Actions.", 
        code: `// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

// GET /api/users
export async function GET(request: NextRequest) {
  const users = await fetchAllUsers();
  return NextResponse.json(users);
}

// POST /api/users
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newUser = await createUser(body);
    
    return NextResponse.json(newUser, { 
      status: 201,
      headers: {
        'Location': \`/api/users/\${newUser.id}\`
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 400 }
    );
  }
}

// app/api/users/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await fetchUserById(params.id);
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(user);
}`,
        result: "Modern, type-safe API endpoints with better organization",
        demo: RouteHandlersDemo
      },
      { 
        id: "api-middlewares", 
        title: "Next.js - API Middleware", 
        theory: "Middleware in Next.js allows you to run code before a request is completed. This is perfect for implementing cross-cutting concerns like authentication, logging, rate limiting, and request validation. Middleware runs on the Edge Runtime, which means it's fast and can run close to your users. You can use middleware to modify the request or response, redirect users, or block requests entirely. Middleware is defined in a middleware.ts file at the root of your project and uses a matcher to determine which routes it should run on. This makes it easy to apply authentication to specific routes, log API calls, or implement custom business logic that needs to run before your API routes or pages.", 
        code: `// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Log all API requests
  console.log(\`\${request.method} \${request.nextUrl.pathname}\`);
  
  // Check for API key in headers
  const apiKey = request.headers.get('x-api-key');
  const validApiKey = process.env.API_KEY;
  
  if (request.nextUrl.pathname.startsWith('/api/protected')) {
    if (!apiKey || apiKey !== validApiKey) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
  }
  
  // Add custom header to all responses
  const response = NextResponse.next();
  response.headers.set('x-custom-header', 'my-value');
  
  return response;
}

// Configure which routes middleware runs on
export const config = {
  matcher: [
    '/api/:path*', // Run on all API routes
    '/((?!_next/static|_next/image|favicon.ico).*)', // Run on all routes except static files
  ],
};

// API route with middleware protection
// app/api/protected/data/route.ts
export async function GET() {
  // This route is protected by middleware
  return NextResponse.json({ 
    message: 'This is protected data!',
    timestamp: new Date().toISOString()
  });
}`,
        result: "Cross-cutting concerns handled before requests reach your routes",
        demo: MiddlewareDemo
      },
      { 
        id: "response-helpers", 
        title: "Next.js - Response Helpers", 
        theory: "Next.js provides several helper functions to make it easier to create proper HTTP responses. These helpers handle common response patterns and ensure your APIs return the correct status codes and headers. NextResponse.json() is the most common helper for returning JSON data with proper Content-Type headers. NextResponse.text() is useful for returning plain text responses. NextResponse.redirect() helps with redirecting users to different URLs. You can also set custom headers, cookies, and status codes using these helpers. This makes your API code more readable and ensures consistent response formatting across your application.", 
        code: `import { NextResponse } from 'next/server';

// JSON Response
export async function GET() {
  const data = { message: 'Hello World', timestamp: new Date() };
  return NextResponse.json(data, { 
    status: 200,
    headers: {
      'Cache-Control': 'public, max-age=3600'
    }
  });
}

// Text Response
export async function GET() {
  return NextResponse.text('Hello World', { 
    status: 200,
    headers: {
      'Content-Type': 'text/plain'
    }
  });
}

// Redirect Response
export async function GET() {
  return NextResponse.redirect(new URL('/dashboard', request.url), {
    status: 302
  });
}

// Response with Cookies
export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true });
  
  response.cookies.set('auth-token', 'abc123', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 // 24 hours
  });
  
  return response;
}

// Error Response
export async function GET() {
  return NextResponse.json(
    { error: 'Resource not found' },
    { status: 404 }
  );
}`,
        result: "Consistent and proper HTTP responses with helper functions",
        demo: ResponseHelpersDemo
      }
    ]
  },

  {
    id: "api-reference",
    title: "Next.js API Reference",
    subTopics: [
      { id: "cli-commands", title: "Next.js - CLI Commands", theory: "Common commands: next dev, next build, next start.", code: `npm run dev`, result: "Starts development server" },
      { id: "functions", title: "Next.js - Functions", theory: "Helpers such as cookies(), headers(), cache(), revalidatePath().", code: `// Example: cookies().get('token')`, result: "Read cookie value" },
      { id: "directives", title: "Next.js - Directives", theory: "Directives like 'use client' declare client components.", code: `"use client"`, result: "Runs component on client" },
      { id: "components", title: "Next.js - Components", theory: "Built-in components like Image, Link, Script, Head.", code: `<Link href="/">Home</Link>`, result: "Client navigation" },
      { id: "image-component", title: "Next.js - Image Component", theory: "Next Image optimizes images automatically.", code: `import Image from 'next/image';\nexport default function Page(){ return <Image src='/logo.png' alt='logo' width={200} height={200}/> }`, result: "Optimized image" },
      { id: "font-component", title: "Next.js - Font Component", theory: "Use next/font to load fonts (no layout shift).", code: `import { Inter } from 'next/font/google';\nconst inter = Inter({ subsets:['latin'] });`, result: "Font loaded" },
      { id: "head-component", title: "Next.js - Head Component", theory: "Set head tags in pages/layout or using metadata export.", code: `export const metadata = { title: 'My App' }`, result: "Page title set" },
      { id: "form-component", title: "Next.js - Form Component", theory: "Forms can use server actions to handle submission without API routes.", code: `<form action={handleAction}>...</form>`, result: "Form handled on server" },
      { id: "link-component", title: "Next.js - Link Component", theory: "Link enables client navigation without full page reload.", code: `<Link href='/about'>About</Link>`, result: "Navigate to About" },
      { id: "script-component", title: "Next.js - Script Component", theory: "Script component controls loading strategy for third-party scripts.", code: `<Script src='https://example.com/analytics.js' strategy='afterInteractive'/>`, result: "Script loaded efficiently" }
    ]
  },

  {
    id: "styling-seo",
    title: "Next.js Styling & SEO",
    subTopics: [
      { id: "css-support", title: "Next.js - CSS Support", theory: "Import CSS and CSS Modules directly into components.", code: `import styles from './page.module.css'`, result: "Scoped styles applied" },
      { id: "global-css-support", title: "Next.js - Global CSS Support", theory: "Global styles should be imported once in layout (globals.css).", code: `import './globals.css'`, result: "Global styles applied" },
      { id: "meta-data", title: "Next.js - Meta Data", theory: "Use metadata export in layout or page to set SEO tags.", code: `export const metadata = { title: 'My Page' }`, result: "Metadata applied" }
    ]
  },

  {
    id: "advanced",
    title: "Next.js Advanced Topics",
    subTopics: [
      { id: "error-handling", title: "Next.js - Error Handling", theory: "Use error.tsx to catch errors inside a route." , code: `// app/error.tsx\nexport default function Error(){ return <h1>Something went wrong</h1> }`, result: "Error page shown" },
      { id: "server-actions", title: "Next.js - Server Actions", theory: "Server actions let you run server code from client forms using 'use server'.", code: `\"use server\";\nexport async function action(formData: FormData){ /* server work */ }`, result: "Server action executed" },
      { id: "fast-refresh", title: "Next.js - Fast Refresh", theory: "During dev, changes hot-reload while preserving component state.", code: `npm run dev`, result: "Instant updates in dev" },
      { id: "internationalization", title: "Next.js - Internationalization", theory: "Built-in i18n routing via next.config.js", code: `i18n: { locales:['en','fr'], defaultLocale:'en' }`, result: "i18n routes enabled" },
      { id: "authentication", title: "Next.js - Authentication", theory: "Commonly implemented with libraries like NextAuth or custom sessions.", code: `// next-auth setup example`, result: "User authenticated" },
      { id: "session-management", title: "Next.js - Session Management", theory: "Manage session with cookies or tokens; use server to verify.", code: `// server reads cookie: req.cookies.get('token')`, result: "Session retrieved" },
      { id: "authorization", title: "Next.js - Authorization", theory: "Check user roles and block routes when unauthorized.", code: `if(!user || user.role !== 'admin') redirect('/login')`, result: "Protected route" },
      { id: "caching", title: "Next.js - Caching", theory: "Use cache strategies and revalidate to improve perf.", code: `fetch(url, { next: { revalidate: 60 }})`, result: "Cached fetch for 60s" },
      { id: "data-caching", title: "Next.js - Data Caching", theory: "Use revalidateTag and cache helpers to control data cache.", code: `revalidateTag('posts')`, result: "Tag-based cache invalidation" },
      { id: "router-caching", title: "Next.js - Router Caching", theory: "Router can keep cached pages in memory during navigation.", code: `router.refresh()`, result: "Router refresh triggers update" },
      { id: "full-route-caching", title: "Next.js - Full Route Caching", theory: "Cache entire route output using route-level revalidate options.", code: `fetch(..., { next:{ revalidate: 60 }})`, result: "Route cached for 60s" },
      { id: "request-memoization", title: "Next.js - Request Memoization", theory: "Avoid duplicate requests with memoization and cache()", code: `// using cache wrapper\nimport { cache } from 'react';`, result: "Requests memoized" }
    ]
  }
];


// import React from "react";

// export type SubTopic = {
//   id: string;
//   title: string;
//   theory: string;
//   code: string;
//   result: React.ReactNode | (() => React.ReactNode);
// };

// export type Topic = {
//   id: string;
//   title: string;
//   subTopics: SubTopic[];
// };

// // --------------------- Demo Components --------------------- //
// const CSRDemo = () => {
//   const [msg, setMsg] = React.useState("Loading...");
//   React.useEffect(() => setMsg("Hello from Client-Side Rendering!"), []);
//   return <h1>{msg}</h1>;
// };

// const SSRDemo = () => <h1>Hello SSR-like demo</h1>;

// const ISRDemo = () => <p>Time: {new Date().toLocaleTimeString()}</p>;

// const StaticFileDemo = () => <img src="/logo.png" alt="Logo" width={200} />;

// const ButtonDemo = () => <button onClick={() => alert("Button clicked!")}>Click Me</button>;

// const LinkDemo = () => <a href="/about">Go to About</a>;

// const FormDemo = () => {
//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     alert("Form submitted!");
//   };
//   return (
//     <form onSubmit={handleSubmit}>
//       <input placeholder="Enter something" />
//       <button type="submit">Submit</button>
//     </form>
//   );
// };

// const ErrorDemo = () => <h1>Something went wrong</h1>;

// // --------------------- Topics --------------------- //
// export const topics: Topic[] = [
//   {
//     id: "features",
//     title: "Next.js Features",
//     subTopics: [
//       { id: "pages", title: "Next.js - Pages", theory: "Pages are React components in the app directory. Each page file becomes a route.", code: `export default function Page() { return <h1>Hello from a Page</h1>; }`, result: <h1>Hello from a Page</h1> },
//       { id: "data-fetching", title: "Next.js - Data Fetching", theory: "Next.js supports server-side rendering (SSR), static generation (SSG), and client-side fetching.", code: `// Example getServerSideProps\nexport async function getServerProps() { return { props: { msg: 'Hello SSR' } } }`, result: <SSRDemo /> },
//       { id: "isr", title: "Next.js - ISR", theory: "Incremental Static Regeneration allows updating static pages after build using revalidation.", code: `// Static props with revalidate example`, result: <ISRDemo /> },
//       { id: "static-file-serving", title: "Next.js - Static File Serving", theory: "Files placed in /public are served at the root - e.g. /logo.png", code: `<img src="/logo.png" alt="Logo" width={200} />`, result: <StaticFileDemo /> },
//       { id: "pre-rendering", title: "Next.js - Pre-Rendering", theory: "Pages are pre-rendered either at build-time (SSG) or per request (SSR). Improves SEO.", code: `export default function Page(){ return <h1>Pre-rendered Page</h1> }`, result: <h1>Pre-rendered Page</h1> },
//       { id: "partial-pre-rendering", title: "Next.js - Partial Pre Rendering", theory: "Mix static and dynamic regions, e.g., streaming, or client components for dynamic parts.", code: `"use client"; export default function DynamicPart(){ return <span>client-updated</span> }`, result: <span>Some parts static, some dynamic</span> },
//       { id: "server-side-rendering", title: "Next.js - Server Side Rendering", theory: "SSR renders pages on every request on the server.", code: `export async function getServerSideProps(){ return { props: { now: new Date().toISOString() } } }`, result: <SSRDemo /> },
//       { id: "client-side-rendering", title: "Next.js - Client Side Rendering", theory: "CSR fetches data in the browser using effects (useEffect) and renders after JS loads.", code: `"use client"; import { useEffect, useState } from 'react';`, result: <CSRDemo /> }
//     ]
//   },
//   {
//     id: "routing",
//     title: "Next.js Routing",
//     subTopics: [
//       { id: "routing-basics", title: "Next.js - Routing", theory: "Next.js uses file-based routing. Files inside app/ map to routes.", code: `export default function About(){ return <h1>About</h1> }`, result: <h1>About Page</h1> },
//       { id: "nested-routing", title: "Next.js - Nested Routing", theory: "Nested folders create nested routes (eg /dashboard/settings).", code: `export default function Settings(){ return <h1>Dashboard → Settings</h1> }`, result: <h1>Dashboard → Settings</h1> },
//       { id: "dynamic-routing", title: "Next.js - Dynamic Routing", theory: "Use [param] in filenames to capture dynamic segments.", code: `export default function Blog({ params }: { params: { id: string } }){ return <h1>Blog ID: {params.id}</h1> }`, result: <h1>Blog ID: 5</h1> },
//       { id: "imperative-routing", title: "Next.js - Imperative Routing", theory: "Use the navigation router (next/navigation) to programmatically navigate.", code: `"use client"; import { useRouter } from 'next/navigation';`, result: <ButtonDemo /> },
//       { id: "navigation-linking", title: "Next.js - Navigation and Linking", theory: "Use <Link> from next/link for client-side navigation.", code: `import Link from 'next/link';`, result: <LinkDemo /> }
//     ]
//   },
//   {
//     id: "configuration",
//     title: "Next.js Configuration",
//     subTopics: [
//       { id: "typescript", title: "Next.js - TypeScript", theory: "Next.js supports TypeScript out of the box.", code: `// tsconfig.json`, result: <p>TypeScript enabled</p> },
//       { id: "env", title: "Next.js - Environment Variables", theory: "Store env vars in .env.local; prefix with NEXT_PUBLIC_ for client access.", code: `NEXT_PUBLIC_API_URL=http://localhost:3000`, result: <p>Env var available on client</p> },
//       { id: "eslint", title: "Next.js - ESLint", theory: "Next provides a recommended ESLint config — run npm run lint.", code: `npm run lint`, result: <ButtonDemo /> }
//     ]
//   },
//   {
//     id: "api-backend",
//     title: "Next.js API & Backend",
//     subTopics: [
//       { id: "api-routes", title: "Next.js - API Routes", theory: "Create API endpoints in the pages/api or app/api folders.", code: `export default function handler(req, res){ res.status(200).json({ message: 'Hello API' }); }`, result: <ButtonDemo /> },
//       { id: "dynamic-api-routes", title: "Next.js - Dynamic API Routes", theory: "Use [id] filenames inside api to make dynamic endpoints.", code: `export default function handler(req,res){ res.status(200).json({ id: req.query.id }) }`, result: <ButtonDemo /> },
//       { id: "route-handlers", title: "Next.js - Route Handlers", theory: "App Router route handlers live in app/api/.../route.ts", code: `export function GET(){ return NextResponse.json({ hello: 'world' }) }`, result: <p>GET API returns {"hello":"world"}</p> }
//     ]
//   },
//   {
//     id: "styling-seo",
//     title: "Next.js Styling & SEO",
//     subTopics: [
//       { id: "css-support", title: "Next.js - CSS Support", theory: "Import CSS and CSS Modules directly into components.", code: `import styles from './page.module.css'`, result: <p>Scoped styles applied</p> },
//       { id: "global-css-support", title: "Next.js - Global CSS Support", theory: "Global styles should be imported once in layout (globals.css).", code: `import './globals.css'`, result: <p>Global styles applied</p> },
//       { id: "meta-data", title: "Next.js - Meta Data", theory: "Use metadata export in layout or page to set SEO tags.", code: `export const metadata = { title: 'My Page' }`, result: <p>Metadata applied</p> }
//     ]
//   },
//   {
//     id: "advanced",
//     title: "Next.js Advanced Topics",
//     subTopics: [
//       { id: "error-handling", title: "Next.js - Error Handling", theory: "Use error.tsx to catch errors inside a route.", code: `export default function Error(){ return <h1>Something went wrong</h1> }`, result: <ErrorDemo /> },
//       { id: "server-actions", title: "Next.js - Server Actions", theory: "Server actions let you run server code from client forms.", code: `"use server"; export async function action(formData: FormData){ }`, result: <FormDemo /> },
//       { id: "fast-refresh", title: "Next.js - Fast Refresh", theory: "During dev, changes hot-reload while preserving component state.", code: `npm run dev`, result: <ButtonDemo /> }
//     ]
//   }
// ];
