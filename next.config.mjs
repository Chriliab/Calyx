import createNextIntlPlugin from "next-intl/plugin";

/** Connects next-intl to the build. It reads i18n/request.ts to find each request's language and texts. */
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withNextIntl(nextConfig);