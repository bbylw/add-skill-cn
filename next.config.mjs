import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // GitHub Pages serves static files only
  output: 'export',
  // emit /docs/agents/index.html so extensionless URLs resolve on Pages
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default withMDX(config);
