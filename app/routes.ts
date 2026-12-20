import { index, layout, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  // / sends the reader to /<lang>/
  index('routes/redirect.tsx'),
  route(':lang', 'routes/lang.tsx', [
    layout('routes/home-layout.tsx', [
      index('routes/home.tsx'),
      route('blog', 'routes/blog.tsx'),
      route('blog/:slug', 'routes/blog-post.tsx'),
    ]),
    route('docs/*', 'routes/docs.tsx'),
  ]),
  // static search index, written to build/client/api/search
  route('api/search', 'routes/search.ts'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
