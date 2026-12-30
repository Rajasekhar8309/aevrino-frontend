"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { vehicleUrlSlug } from "../lib/vehicle-url";
import VehicleAgent from "./vehicle-agent";

function HeartIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.4 8.7c0 4.3-8.4 10-8.4 10s-8.4-5.7-8.4-10a4.6 4.6 0 0 1 8.4-2.5 4.6 4.6 0 0 1 8.4 2.5Z" /></svg>;
}
function UserIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3.5" /><path d="M5 20v-1.6a7 7 0 0 1 14 0V20Z" /></svg>;
}
type AccountUser = { id: number; name: string; email: string };
type SearchVehicle = { id: number; slug: string; year?: number; name: string; category?: { name?: string }; starting_msrp?: number | string | null; currency?: string; image_url?: string | null; image_alt?: string | null };
const popularSearches = ["Toyota Camry", "Tesla Model Y", "Honda CR-V", "Ford F-150", "Electric cars", "SUVs"];
const RECENT_SEARCHES_KEY = "aevrino_recent_vehicle_searches";
function formatSearchPrice(price?: number | string | null, currency = "USD") {
  if (price == null || price === "") return "Price on request";
  const amount = Number(price);
  if (!Number.isFinite(amount)) return "Price on request";
  try { return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount); }
  catch { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount); }
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<SearchVehicle[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((response) => response.json())
      .then((payload: { user?: AccountUser | null }) => { if (active) setUser(payload.user ?? null); })
      .catch(() => { if (active) setUser(null); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) ?? "[]");
      if (Array.isArray(saved)) setRecentSearches(saved.filter((item): item is string => typeof item === "string").slice(0, 8));
    } catch { setRecentSearches([]); }
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setSearchOpen(false); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [searchOpen]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (!searchOpen || query.length < 2) { setSearchResults([]); setSearchLoading(false); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSearchLoading(true);
      try {
        const response = await fetch(`/api/vehicles/search?q=${encodeURIComponent(query)}`, { signal: controller.signal, cache: "no-store" });
        const payload = await response.json() as { data?: SearchVehicle[] };
        if (!controller.signal.aborted) setSearchResults(payload.data ?? []);
      } catch { if (!controller.signal.aborted) setSearchResults([]); }
      finally { if (!controller.signal.aborted) setSearchLoading(false); }
    }, 180);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [searchOpen, searchQuery]);

  function saveRecentSearch(value: string) {
    const cleaned = value.trim();
    if (!cleaned) return;
    const next = [cleaned, ...recentSearches.filter((item) => item.toLowerCase() !== cleaned.toLowerCase())].slice(0, 8);
    setRecentSearches(next);
    try { localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next)); } catch { /* Recent searches remain available for this visit. */ }
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    saveRecentSearch(query);
    setSearchOpen(false);
    window.location.assign(`/vehicles?q=${encodeURIComponent(query)}`);
  }

  function removeRecentSearch(value: string) {
    const next = recentSearches.filter((item) => item !== value);
    setRecentSearches(next);
    try { localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next)); } catch { /* Ignore unavailable storage. */ }
  }

  function clearRecentSearches() {
    setRecentSearches([]);
    try { localStorage.removeItem(RECENT_SEARCHES_KEY); } catch { /* Ignore unavailable storage. */ }
  }

  function openRecentSearch(value: string) {
    setSearchQuery(value);
    saveRecentSearch(value);
  }

  function openVehicle(vehicle: SearchVehicle) {
    saveRecentSearch(searchQuery);
    setSearchOpen(false);
    const yearFromName = vehicle.name.match(/^(19|20)\d{2}\b/)?.[0];
    window.location.assign(`/us/cars/${encodeURIComponent(vehicleUrlSlug(vehicle.slug, vehicle.year ?? yearFromName))}`);
  }

  async function signOut() {
    try { await fetch("/api/auth/logout", { method: "POST" }); } catch { /* Clear the local view if the API is unavailable. */ }
    setUser(null);
    setAccountOpen(false);
    setMenuOpen(false);
  }

  return (
    <>
    <header className="site-header">
      <VehicleAgent />
      <a className="brand" href="/#top" aria-label="Aevrino home"><span className="brand-a">A</span><span>evrino</span></a>
      <nav className="main-nav" aria-label="Main navigation"><a className="active" href="/#top">Home</a></nav>
      <button className="header-search" type="button" aria-label="Open vehicle search" onClick={() => { setSearchQuery(""); setSearchOpen(true); }}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.3 4.3" /></svg>
        <span>Search vehicles</span>
      </button>
      <div className="header-actions">
        <a className="icon-link saved-link" href="/#saved" aria-label="Saved vehicles"><HeartIcon /></a>
        {user ? (
          <>
            <button className="account-link account-menu-trigger" type="button" aria-expanded={accountOpen} onClick={() => setAccountOpen((open) => !open)}><UserIcon /><span>My Account</span></button>
            {accountOpen ? <div className="account-popover"><strong>{user.name}</strong><span>{user.email}</span><button type="button" onClick={signOut}>Sign out</button></div> : null}
          </>
        ) : <a className="account-link" href="/login"><UserIcon /><span>Login / Sign Up</span></a>}
      </div>
      <button
        className="mobile-menu"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      ><span /><span /></button>
      {menuOpen ? (
        <nav className="mobile-menu-panel" id="mobile-navigation" aria-label="Mobile navigation">
          <a href="/#top" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/vehicles" onClick={() => setMenuOpen(false)}>Search vehicles</a>
          <a href="/#saved" onClick={() => setMenuOpen(false)}>Saved vehicles</a>
          {user ? (
            <div className="mobile-account-card">
              <strong>My Account</strong><span>{user.name}</span><small>{user.email}</small>
              <button type="button" onClick={signOut}>Sign out</button>
            </div>
          ) : <a href="/login" onClick={() => setMenuOpen(false)}>Login / Sign Up</a>}
        </nav>
      ) : null}
    </header>
    {searchOpen ? (
      <div className="vehicle-search-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
        <section className="vehicle-search-dialog" role="dialog" aria-modal="true" aria-label="Search vehicles">
          <form className="vehicle-search-dialog-form" role="search" onSubmit={submitSearch}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.3 4.3" /></svg>
            <input ref={searchInputRef} type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search vehicles" aria-label="Search vehicles" autoComplete="off" />
            {searchQuery ? <button type="button" className="vehicle-search-clear-query" onClick={() => { setSearchQuery(""); searchInputRef.current?.focus(); }}>Clear</button> : null}
            <button type="button" className="vehicle-search-close" onClick={() => setSearchOpen(false)} aria-label="Close search">×</button>
          </form>
          <div className="vehicle-search-dialog-body">
            {searchQuery.trim().length >= 2 ? (
              <>
                <div className="vehicle-search-section-heading"><span>{searchLoading ? "Searching…" : `Top results${searchResults.length ? ` (${searchResults.length})` : ""}`}</span></div>
                {!searchLoading && searchResults.length === 0 ? <p className="vehicle-search-empty">No vehicles found. Try another make or model.</p> : null}
                <div className="vehicle-search-results">
                  {searchResults.map((vehicle) => (
                    <button type="button" className="vehicle-search-result" key={vehicle.id} onClick={() => openVehicle(vehicle)}>
                      <span className="vehicle-search-result-image">{vehicle.image_url ? <img src={vehicle.image_url} alt={vehicle.image_alt ?? ""} /> : <span aria-hidden="true">🚘</span>}</span>
                      <span className="vehicle-search-result-copy"><strong>{vehicle.name}</strong><small>{vehicle.category?.name ?? "Vehicle"}</small><b>{formatSearchPrice(vehicle.starting_msrp, vehicle.currency)}</b></span>
                    </button>
                  ))}
                </div>
                {!searchLoading && searchResults.length ? <button className="vehicle-search-view-all" type="button" onClick={() => { saveRecentSearch(searchQuery); setSearchOpen(false); window.location.assign(`/vehicles?q=${encodeURIComponent(searchQuery.trim())}`); }}>View all vehicle results <span aria-hidden="true">→</span></button> : null}
              </>
            ) : (
              <>
                {recentSearches.length ? <section className="vehicle-search-recent"><div className="vehicle-search-section-heading"><span>Recent searches</span><button type="button" onClick={clearRecentSearches}>Clear all</button></div><ul>{recentSearches.map((item) => <li key={item}><button className="vehicle-search-recent-term" type="button" onClick={() => openRecentSearch(item)}>{item}</button><button className="vehicle-search-remove-recent" type="button" aria-label={`Remove ${item}`} onClick={() => removeRecentSearch(item)}>×</button></li>)}</ul></section> : null}
                <section className="vehicle-search-popular"><div className="vehicle-search-section-heading"><span>Popular searches</span></div><div className="vehicle-search-chips">{popularSearches.map((item) => <button type="button" key={item} onClick={() => openRecentSearch(item)}>{item}</button>)}</div></section>
              </>
            )}
          </div>
        </section>
      </div>
    ) : null}
    </>
  );
}
