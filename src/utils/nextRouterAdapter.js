"use client";
import LinkNext from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

export const Link = ({ to, href, ...props }) => {
  const finalHref = href || to || "#";
  return <LinkNext href={finalHref} {...props} />;
};

export const useNavigate = () => {
  const router = useRouter();
  return (to) => router.push(to);
};

export const useLocation = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = `?${searchParams.toString()}`;
  return { pathname, search };
};

export const useParams = () => {
  // next/navigation only exposes dynamic segments in server components; for client, rely on URL
  // This adapter parses the path to emulate React Router params pattern used in code
  const pathname = usePathname();
  // We cannot generally derive named params without route context; pages that need params
  // should read from the URL segments directly using their known structure. For backward compat,
  // return an empty object to avoid crashes; components reading specific params already derive ids from URL strings.
  return {};
};

export const Outlet = () => null;
export const RouterProvider = ({ children }) => <>{children}</>;
export const createBrowserRouter = () => ({});

export default {
  Link,
  useNavigate,
  useLocation,
  useParams,
  Outlet,
  RouterProvider,
  createBrowserRouter,
};

