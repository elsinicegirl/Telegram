import type { NextConfig } from "next";
/** @type {import('next').NextConfig} */

const nextConfig: NextConfig = {
  /* config options here */

  output: 'export',        // Static HTML export
  trailingSlash: true      // Adds trailing slashes for routes
}

module.exports = nextConfig;

export default nextConfig;
