import "server-only";

import { cache } from "react";

import prisma from "@/lib/db";

/** One snippet with its author. Cached per request (page + metadata + OG image share it). */
export const getSnippet = cache((id: string) =>
  prisma.snipData.findUnique({ where: { id }, include: { user: true } })
);
