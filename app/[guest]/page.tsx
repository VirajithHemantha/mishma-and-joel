import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "../components/Invitation";
import { displayName } from "../guest";

export const metadata: Metadata = { robots: { index: false } };

type Props = {
  params: Promise<{ guest: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
};

export default async function GuestPage({ params, searchParams }: Props) {
  const { guest } = await params;
  const { p } = await searchParams;

  let name = "";
  try {
    name = decodeURIComponent(guest);
  } catch {
    notFound();
  }
  const display = displayName(typeof p === "string" ? p : "", name);
  if (!display) notFound();

  return <Invitation guest={display} />;
}
