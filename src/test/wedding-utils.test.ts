import { describe, expect, it } from "vitest";
import { wedding } from "@/lib/wedding-config";
import { calendarLink, getCountdown, whatsappLink } from "@/lib/wedding-utils";

describe("Confirmed wedding details", () => {
  it("uses Naja & Hainulla everywhere that links are generated", () => {
    expect(wedding.names).toBe("Naja & Hainulla");
    const link = new URL(whatsappLink(wedding.names, wedding.dateLabel, "https://invitation.example/"));
    expect(link.searchParams.get("text")).toContain("Naja & Hainulla");
    expect(link.searchParams.get("text")).not.toContain("Fathah");
  });
  it("counts down to 30 December 2026 midnight in India, not UTC", () => {
    expect(wedding.timeZone).toBe("Asia/Kolkata");
    expect(new Date(wedding.target).toISOString()).toBe("2026-12-29T18:30:00.000Z");
    expect(getCountdown(wedding.target, Date.parse("2026-12-28T17:29:59Z"))).toEqual({ days: 1, hours: 1, minutes: 0, seconds: 1 });
  });
  it("never displays a negative countdown after the wedding", () => {
    expect(getCountdown(wedding.target, Date.parse("2026-12-31T00:00:00Z"))).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
  it("preserves the exact official Google Maps link", () => {
    expect(wedding.mapsUrl).toBe("https://share.google/OX9edmcU6oG5tkXN5");
  });
  it("creates an all-day calendar event for 30 December in India time", () => {
    const url = new URL(calendarLink(wedding.names, wedding.date, wedding.venue, wedding.mapsUrl));
    expect(url.searchParams.get("dates")).toBe("20261230/20261231");
    expect(url.searchParams.get("ctz")).toBe("Asia/Kolkata");
    expect(url.searchParams.get("location")).toContain("https://share.google/OX9edmcU6oG5tkXN5");
  });
  it("shares the confirmed date and current invitation URL on WhatsApp", () => {
    const url = new URL(whatsappLink(wedding.names, wedding.dateLabel, "https://wedding.example/"));
    expect(url.host).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain("30 December 2026");
    expect(url.searchParams.get("text")).toContain("https://wedding.example/");
  });
});