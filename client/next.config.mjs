/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // .env.local na ho to localhost API use hogi
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  },
};

export default nextConfig;
