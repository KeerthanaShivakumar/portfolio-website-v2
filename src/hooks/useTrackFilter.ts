import { useCallback, useEffect, useState } from "react";
import type { FilterTrackId } from "../types/portfolio";

const VALID_TRACKS: ReadonlySet<string> = new Set(["swe", "ai", "platform"]);

function readTrackFromUrl(): FilterTrackId {
  if (typeof window === "undefined") {
    return "all";
  }
  const param = new URLSearchParams(window.location.search)
    .get("track")
    ?.toLowerCase();
  if (param && VALID_TRACKS.has(param)) {
    return param as FilterTrackId;
  }
  return "all";
}

export function useTrackFilter() {
  const [activeTrack, setActiveTrackState] =
    useState<FilterTrackId>(readTrackFromUrl);

  useEffect(() => {
    const handlePopState = () => {
      setActiveTrackState(readTrackFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const setActiveTrack = useCallback((next: FilterTrackId) => {
    setActiveTrackState(next);
    if (typeof window === "undefined") {
      return;
    }
    const url = new URL(window.location.href);
    if (next === "all") {
      url.searchParams.delete("track");
    } else {
      url.searchParams.set("track", next);
    }
    window.history.replaceState(
      {},
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, []);

  return { activeTrack, setActiveTrack };
}
