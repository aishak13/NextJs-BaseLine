"use client";
import React from "react";

export const PagesDemo = () => (
  <div className="p-4 bg-blue-50 rounded-lg">
    <h1 className="text-2xl font-bold text-blue-800">Hello from a Page!</h1>
    <p className="text-blue-600 mt-2">This is a live example of a Next.js page component.</p>
  </div>
);

export const DataFetchingDemo = () => {
  const [data, setData] = React.useState("Loading...");
  React.useEffect(() => {
    const t = setTimeout(() => setData("Hello from Server-Side Rendering!"), 1000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="p-4 bg-green-50 rounded-lg">
      <h2 className="text-xl font-bold text-green-800">Data Fetching Demo</h2>
      <p className="text-green-600 mt-2">{data}</p>
      <div className="mt-2 text-sm text-gray-600">
        <p>• SSR: Renders on server with fresh data</p>
        <p>• SSG: Pre-renders at build time</p>
        <p>• CSR: Fetches data in browser</p>
      </div>
    </div>
  );
};

export const ISRDemo = () => {
  const [time, setTime] = React.useState(new Date().toLocaleTimeString());
  React.useEffect(() => {
    const interval = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-purple-50 rounded-lg">
      <h2 className="text-xl font-bold text-purple-800">ISR Demo</h2>
      <p className="text-purple-600 mt-2">Current Time: {time}</p>
      <div className="mt-2 text-sm text-gray-600">
        <p>• Static at build time</p>
        <p>• Regenerates periodically</p>
      </div>
    </div>
  );
};

export const StaticFileDemo = () => (
  <div className="p-4 bg-yellow-50 rounded-lg">
    <h2 className="text-xl font-bold text-yellow-800">Static File Serving</h2>
    <div className="mt-2 flex items-center space-x-4">
      <img src="/next.svg" alt="Next.js Logo" width={100} height={100} className="border rounded" />
      <div>
        <p className="text-yellow-600">Files in /public are served at root</p>
        <p className="text-sm text-gray-600">/next.svg → accessible at /next.svg</p>
      </div>
    </div>
  </div>
);

export const PreRenderingDemo = () => (
  <div className="p-4 bg-indigo-50 rounded-lg">
    <h2 className="text-xl font-bold text-indigo-800">Pre-Rendering Benefits</h2>
    <div className="mt-2 text-indigo-600">
      <p>✅ Better SEO</p>
      <p>✅ Faster initial load</p>
    </div>
  </div>
);

export const PartialPreRenderingDemo = () => {
  const [count, setCount] = React.useState(0);
  return (
    <div className="p-4 bg-pink-50 rounded-lg">
      <h2 className="text-xl font-bold text-pink-800">Partial Pre-Rendering</h2>
      <p className="text-pink-600">Static part: This text is pre-rendered</p>
      <div className="mt-2 p-2 bg-white rounded border">
        <p className="text-sm text-gray-600">Dynamic part:</p>
        <button onClick={() => setCount(count + 1)} className="px-3 py-1 bg-pink-200 rounded hover:bg-pink-300">Count: {count}</button>
      </div>
    </div>
  );
};

export const SSRDemo = () => {
  const [serverTime, setServerTime] = React.useState("Loading...");
  React.useEffect(() => setServerTime(new Date().toLocaleString()), []);
  return (
    <div className="p-4 bg-red-50 rounded-lg">
      <h2 className="text-xl font-bold text-red-800">Server-Side Rendering</h2>
      <p className="text-red-600 mt-2">Server Time: {serverTime}</p>
    </div>
  );
};

export const CSRDemo = () => {
  const [message, setMessage] = React.useState("Loading...");
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => { setMessage("Hello from Client-Side Rendering!"); setLoaded(true); }, 1500);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="p-4 bg-orange-50 rounded-lg">
      <h2 className="text-xl font-bold text-orange-800">Client-Side Rendering</h2>
      <p className="text-orange-600 mt-2">{message}</p>
      <p className="text-sm text-gray-600">Initial: {loaded ? "Content loaded!" : "Loading..."}</p>
    </div>
  );
};

export const RoutingDemo = () => (
  <div className="p-4 bg-blue-50 rounded-lg">
    <h2 className="text-xl font-bold text-blue-800">File-Based Routing</h2>
    <div className="mt-2 text-blue-600">
      <p>📁 app/about/page.tsx → /about</p>
      <p>📁 app/contact/page.tsx → /contact</p>
      <p>📁 app/blog/page.tsx → /blog</p>
    </div>
  </div>
);

export const NestedRoutingDemo = () => (
  <div className="p-4 bg-green-50 rounded-lg">
    <h2 className="text-xl font-bold text-green-800">Nested Routes</h2>
    <div className="mt-2 text-green-600">
      <p>📁 app/dashboard/page.tsx → /dashboard</p>
      <p>📁 app/dashboard/settings/page.tsx → /dashboard/settings</p>
      <p>📁 app/dashboard/profile/page.tsx → /dashboard/profile</p>
    </div>
  </div>
);

export const DynamicRoutingDemo = () => {
  const [currentId, setCurrentId] = React.useState("123");
  return (
    <div className="p-4 bg-purple-50 rounded-lg">
      <h2 className="text-xl font-bold text-purple-800">Dynamic Routes</h2>
      <div className="mt-2 p-2 bg-white rounded border">
        <p className="text-sm text-gray-600">Current ID: {currentId}</p>
        <div className="mt-2 space-x-2">
          {['123','456','789'].map(id => (
            <button key={id} onClick={() => setCurrentId(id)} className="px-2 py-1 bg-purple-200 rounded text-sm hover:bg-purple-300">ID: {id}</button>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-2">URL: /blog/{currentId}</p>
      </div>
    </div>
  );
};

export const ImperativeRoutingDemo = () => {
  const [currentPath, setCurrentPath] = React.useState("/home");
  return (
    <div className="p-4 bg-orange-50 rounded-lg">
      <h2 className="text-xl font-bold text-orange-800">Programmatic Navigation</h2>
      <p className="text-orange-600">Current Path: {currentPath}</p>
      <div className="mt-2 space-x-2">
        {['/about','/contact','/dashboard'].map(p => (
          <button key={p} onClick={() => setCurrentPath(p)} className="px-3 py-1 bg-orange-200 rounded hover:bg-orange-300">Go to {p}</button>
        ))}
      </div>
    </div>
  );
};

export const LinkDemo = () => (
  <div className="p-4 bg-indigo-50 rounded-lg">
    <h2 className="text-xl font-bold text-indigo-800">Client-Side Navigation</h2>
    <div className="mt-2 p-2 bg-white rounded border">
      <code className="text-xs bg-gray-100 p-1 rounded">{"<Link href=\"/about\">About Us</Link>"}</code>
    </div>
  </div>
);

export const TypeScriptDemo = () => (
  <div className="p-4 bg-blue-50 rounded-lg">
    <h2 className="text-xl font-bold text-blue-800">TypeScript Support</h2>
  </div>
);

export const EnvDemo = () => (
  <div className="p-4 bg-green-50 rounded-lg">
    <h2 className="text-xl font-bold text-green-800">Environment Variables</h2>
  </div>
);

export const FileConventionsDemo = () => (
  <div className="p-4 bg-purple-50 rounded-lg">
    <h2 className="text-xl font-bold text-purple-800">File Conventions</h2>
  </div>
);

export const ESLintDemo = () => (
  <div className="p-4 bg-orange-50 rounded-lg">
    <h2 className="text-xl font-bold text-orange-800">ESLint Integration</h2>
  </div>
);

export const APIRoutesDemo = () => {
  const [response, setResponse] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(false);
  const testAPI = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hello');
      const data = await res.json();
      setResponse(data);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="p-4 bg-blue-50 rounded-lg">
      <h2 className="text-xl font-bold text-blue-800">API Routes Demo</h2>
      <button onClick={testAPI} disabled={loading} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">{loading ? 'Testing...' : 'Test API'}</button>
      {response && <pre className="mt-2 text-xs bg-gray-100 p-2 rounded">{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

export const DynamicAPIDemo = () => {
  const [id, setId] = React.useState("123");
  const [response, setResponse] = React.useState<any>(null);
  const test = async () => {
    const res = await fetch(`/api/users/${id}`);
    setResponse(await res.json());
  };
  return (
    <div className="p-4 bg-green-50 rounded-lg">
      <h2 className="text-xl font-bold text-green-800">Dynamic API Routes</h2>
      <div className="mt-2 flex items-center space-x-2">
        <input value={id} onChange={(e) => setId(e.target.value)} className="px-2 py-1 border rounded text-sm" />
        <button onClick={test} className="px-3 py-1 bg-green-600 text-white rounded text-sm">Test</button>
      </div>
      {response && <pre className="mt-2 text-xs bg-gray-100 p-2 rounded">{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
};

export const RouteHandlersDemo = () => (
  <div className="p-4 bg-purple-50 rounded-lg">
    <h2 className="text-xl font-bold text-purple-800">App Router Route Handlers</h2>
  </div>
);

export const MiddlewareDemo = () => (
  <div className="p-4 bg-orange-50 rounded-lg">
    <h2 className="text-xl font-bold text-orange-800">API Middleware</h2>
  </div>
);

export const ResponseHelpersDemo = () => (
  <div className="p-4 bg-indigo-50 rounded-lg">
    <h2 className="text-xl font-bold text-indigo-800">Response Helpers</h2>
  </div>
);

// ---------- API Reference Demos ---------- //
export const CLICommandsDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">CLI Commands</h3>
    <pre className="mt-2 text-xs bg-gray-100 p-2 rounded">npm run dev\nnpm run build\nnpm start</pre>
  </div>
);

export const FunctionsDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Built-in Functions</h3>
    <ul className="text-sm list-disc pl-5 mt-2">
      <li>cookies(), headers()</li>
      <li>revalidatePath(), revalidateTag()</li>
      <li>cache() for memoization</li>
    </ul>
  </div>
);

export const DirectivesDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Directives</h3>
    <code className="text-xs bg-gray-100 p-1 rounded">"use client"</code>
  </div>
);

export const ComponentsDemo = LinkDemo;

export const ImageComponentDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Image Component</h3>
    <img src="/next.svg" alt="Next logo" width={120} className="mt-2" />
  </div>
);

export const FontComponentDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Font Component</h3>
    <p className="text-sm mt-1">Loads Google Fonts without layout shift.</p>
  </div>
);

export const HeadComponentDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Head / Metadata</h3>
    <p className="text-sm mt-1">Set title, description, and meta tags.</p>
  </div>
);

export const FormComponentDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Form Demo</h3>
    <form onSubmit={(e) => { e.preventDefault(); alert('Submitted'); }} className="mt-2 flex gap-2">
      <input className="border rounded px-2 py-1 text-sm" placeholder="Your name" />
      <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Submit</button>
    </form>
  </div>
);

export const ScriptComponentDemo = () => (
  <div className="p-4 bg-gray-50 rounded-lg border">
    <h3 className="font-semibold">Script Component</h3>
    <p className="text-sm mt-1">Control loading strategy for third-party scripts.</p>
  </div>
);

// ---------- Styling & SEO Demos ---------- //
export const CSSSupportDemo = () => (
  <div className="p-4 bg-teal-50 rounded-lg border">
    <h3 className="font-semibold">CSS Support</h3>
    <p className="mt-1 text-sm">Global CSS, CSS Modules, and Tailwind work out of the box.</p>
  </div>
);

export const GlobalCSSDemo = () => (
  <div className="p-4 bg-teal-50 rounded-lg border">
    <h3 className="font-semibold">Global CSS</h3>
    <p className="mt-1 text-sm">Imported once in layout to apply to the whole app.</p>
  </div>
);

export const MetaDataDemo = () => (
  <div className="p-4 bg-teal-50 rounded-lg border">
    <h3 className="font-semibold">Metadata</h3>
    <p className="mt-1 text-sm">SEO-friendly titles and descriptions.</p>
  </div>
);

// ---------- Advanced Demos (Info Boxes) ---------- //
const InfoBox = ({ title, text }: { title: string; text: string }) => (
  <div className="p-4 bg-amber-50 rounded-lg border">
    <h3 className="font-semibold">{title}</h3>
    <p className="mt-1 text-sm">{text}</p>
  </div>
);

export const ErrorHandlingDemo = () => (
  <InfoBox title="Error Handling" text="Use error.tsx to catch and display route errors." />
);
export const ServerActionsDemoInfo = () => (
  <InfoBox title="Server Actions" text="Run server code directly from forms using 'use server'." />
);
export const FastRefreshDemoInfo = () => (
  <InfoBox title="Fast Refresh" text="Preserves component state during edits in development." />
);
export const I18nDemoInfo = () => (
  <InfoBox title="Internationalization" text="Configure locales and default locale in next.config.js." />
);
export const AuthDemoInfo = () => (
  <InfoBox title="Authentication" text="Use NextAuth or custom sessions for login flows." />
);
export const SessionDemoInfo = () => (
  <InfoBox title="Session Management" text="Store session in cookies and validate on the server." />
);
export const AuthorizationDemoInfo = () => (
  <InfoBox title="Authorization" text="Protect routes based on user roles and permissions." />
);
export const CachingDemoInfo = () => (
  <InfoBox title="Caching" text="Use fetch cache options and revalidate to boost performance." />
);
export const DataCachingDemoInfo = () => (
  <InfoBox title="Data Caching" text="Use revalidateTag and cache() to control data freshness." />
);
export const RouterCachingDemoInfo = () => (
  <InfoBox title="Router Caching" text="Router keeps recent pages for faster back/forward navigation." />
);
export const FullRouteCachingDemoInfo = () => (
  <InfoBox title="Full Route Caching" text="Cache entire routes with revalidate at the route level." />
);
export const RequestMemoizationDemoInfo = () => (
  <InfoBox title="Request Memoization" text="Use React cache() to deduplicate identical requests." />
);



