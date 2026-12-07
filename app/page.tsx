"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";

type View = "discover" | "likes" | "matches" | "messages";
type City = "Pune" | "Nashik";
type Filter = "For you" | "Nearby" | "New here";

function subscribeToAgeConfirmation(onChange: () => void) {
  window.addEventListener("datebrew:age-confirmed", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("datebrew:age-confirmed", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getAgeConfirmationSnapshot() {
  try {
    return window.localStorage.getItem("datebrew:adult-confirmed") === "yes";
  } catch {
    return false;
  }
}

type Profile = {
  id: string;
  name: string;
  age: number;
  city: City;
  role: string;
  distance: string;
  bio: string;
  image: string;
  tags: string[];
  verified?: boolean;
  online?: boolean;
  wouldMatch?: boolean;
};

const profiles: Profile[] = [
  {
    id: "aanya",
    name: "Aanya",
    age: 24,
    city: "Pune",
    role: "Architect · plant parent",
    distance: "2 km away",
    bio: "Designing spaces by day, hunting for the best tiramisu by night. Big on slow Sundays, tiny bookstores and spontaneous drives.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=85",
    tags: ["Architecture", "Coffee dates", "Live music"],
    verified: true,
    online: true,
    wouldMatch: true
  },
  {
    id: "sana",
    name: "Sana",
    age: 25,
    city: "Pune",
    role: "Product designer",
    distance: "4 km away",
    bio: "A little bit artsy, a little bit outdoorsy. I will absolutely judge a café by its playlist and order dessert for the table.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&auto=format&fit=crop&q=85",
    tags: ["Art galleries", "Hiking", "Dessert"],
    verified: true,
    online: false
  },
  {
    id: "meera",
    name: "Meera",
    age: 23,
    city: "Pune",
    role: "Doctor · amateur photographer",
    distance: "5 km away",
    bio: "Collecting sunsets and stories. Looking for someone who can laugh at terrible puns and recommend a genuinely good playlist.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1000&auto=format&fit=crop&q=85",
    tags: ["Photography", "Road trips", "Dogs"],
    online: true
  },
  {
    id: "riya",
    name: "Riya",
    age: 26,
    city: "Nashik",
    role: "Founder · weekend trekker",
    distance: "3 km away",
    bio: "Building a small business and a very large list of places to visit. Here for thoughtful conversations and mountain air.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&auto=format&fit=crop&q=85",
    tags: ["Startups", "Trekking", "Books"],
    verified: true,
    wouldMatch: true
  },
  {
    id: "tara",
    name: "Tara",
    age: 24,
    city: "Nashik",
    role: "Illustrator · chai enthusiast",
    distance: "6 km away",
    bio: "Usually drawing, occasionally getting lost on purpose. Tell me your favourite comfort movie and I will tell you mine.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&auto=format&fit=crop&q=85",
    tags: ["Illustration", "Movies", "Chai"],
    online: true
  },
  {
    id: "kiara",
    name: "Kiara",
    age: 27,
    city: "Pune",
    role: "Marketing lead · foodie",
    distance: "7 km away",
    bio: "My camera roll is 70% food and 30% places I want to go back to. Looking for a co-pilot for the next adventure.",
    image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1000&auto=format&fit=crop&q=85",
    tags: ["Food trails", "Travel", "Podcasts"],
    verified: true
  }
];

const navItems: { id: View; label: string; icon: IconName }[] = [
  { id: "discover", label: "Discover", icon: "compass" },
  { id: "likes", label: "Your likes", icon: "heart" },
  { id: "matches", label: "Matches", icon: "users" },
  { id: "messages", label: "Messages", icon: "message" }
];

type IconName =
  | "compass" | "heart" | "users" | "message" | "search" | "sparkles"
  | "pin" | "chevron" | "close" | "send" | "coffee" | "check"
  | "verified" | "clock" | "arrow" | "sliders" | "smile" | "shield"
  | "flame" | "plus" | "back" | "star" | "undo";

function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, string> = {
    compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm3.8-13.8-2.5 6.1-6.1 2.5 2.5-6.1 6.1-2.5Z",
    heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z",
    users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.9m-1-12.1a4 4 0 0 1 0 7.8",
    message: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z",
    search: "m21 21-4.3-4.3M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z",
    sparkles: "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 2l.7 1.3L7 4l-1.3.7L5 6l-.7-1.3L3 4l1.3-.7L5 2Z",
    pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    chevron: "m6 9 6 6 6-6",
    close: "M18 6 6 18M6 6l12 12",
    send: "m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13",
    coffee: "M10 2v2m4-2v2m-7 5h12l-1 10a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3L7 7Zm12 2h1a2 2 0 0 1 0 4h-2",
    check: "m5 12 4 4L19 6",
    verified: "m12 2 2.1 2.1 3-.1.9 2.9 2.5 1.6-1 2.8 1 2.8-2.5 1.6-.9 2.9-3-.1L12 22l-2.1-2.1-3 .1-.9-2.9-2.5-1.6 1-2.8-1-2.8 2.5-1.6.9-2.9 3 .1L12 2Zm-4 10 2.5 2.5L16 9",
    clock: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    arrow: "M7 17 17 7M7 7h10v10",
    sliders: "M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4",
    smile: "M8 14s1.5 2 4 2 4-2 4-2m-7-5h.01M15 9h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
    shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4",
    flame: "M8.5 14.5A4.5 4.5 0 0 0 13 19a4 4 0 0 0 4-4c0-2-1-3.5-2.5-5.5-.5 2-1.5 2.5-2 3C12 8 9 5 9 5c.5 4-4 6-4 10a7 7 0 0 0 7 7",
    plus: "M12 5v14m-7-7h14",
    back: "m15 18-6-6 6-6M9 12h12",
    star: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z",
    undo: "M3 7v6h6M3.5 13A9 9 0 1 0 6 6.5L3 13"
  };

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Brand() {
  return (
    <div className="brand-lockup" aria-label="DateBrew home">
      <span className="brand-mark"><Icon name="coffee" size={20} /></span>
      <span className="brand-word">date<span>brew</span></span>
    </div>
  );
}

function ProfileCard({
  profile,
  onOpen,
  onLike,
  onPass,
  liked
}: {
  profile: Profile;
  onOpen: () => void;
  onLike: (event: MouseEvent<HTMLButtonElement>) => void;
  onPass: (event: MouseEvent<HTMLButtonElement>) => void;
  liked: boolean;
}) {
  return (
    <article className="profile-card">
      <button className="profile-photo" onClick={onOpen} aria-label={`View ${profile.name}'s profile`}>
        <span
          className="photo-image"
          style={{ backgroundImage: `url("${profile.image}")` }}
          role="img"
          aria-label={`${profile.name}, ${profile.age}`}
        />
        <span className="photo-shade" />
        <span className="photo-topline">
          {profile.verified && <span className="verified-pill"><Icon name="verified" size={13} /> Verified</span>}
          {profile.online && <span className="online-dot" aria-label="Online now" />}
        </span>
        <span className="photo-copy">
          <span className="profile-name">{profile.name}, {profile.age}</span>
          <span className="profile-role">{profile.role}</span>
          <span className="profile-distance"><Icon name="pin" size={13} /> {profile.distance}</span>
        </span>
      </button>
      <div className="profile-card-bottom">
        <div className="tag-row">
          {profile.tags.slice(0, 2).map((tag) => <span className="interest-tag" key={tag}>{tag}</span>)}
        </div>
        <div className="card-actions">
          <button className="round-action pass-action" onClick={onPass} aria-label={`Pass on ${profile.name}`} title="Pass">
            <Icon name="close" size={18} />
          </button>
          <button className={`round-action like-action ${liked ? "is-liked" : ""}`} onClick={onLike} aria-label={`Like ${profile.name}`} title="Like">
            <Icon name="heart" size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ icon, title, copy, action, onAction }: {
  icon: IconName; title: string; copy: string; action?: string; onAction?: () => void;
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon name={icon} size={27} /></div>
      <h3>{title}</h3>
      <p>{copy}</p>
      {action && onAction && <button className="primary-button compact" onClick={onAction}>{action}</button>}
    </div>
  );
}

export default function HomePage() {
  const [activeView, setActiveView] = useState<View>("discover");
  const [city, setCity] = useState<City>("Pune");
  const [filter, setFilter] = useState<Filter>("For you");
  const [query, setQuery] = useState("");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [notice, setNotice] = useState("");
  const noticeTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [chatMessages, setChatMessages] = useState<Record<string, string[]>>({});
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [swipeIndex, setSwipeIndex] = useState(0);
  const [lastSwipeIndex, setLastSwipeIndex] = useState<number | null>(null);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (event.key === "Escape") setSelectedProfile(null);
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => () => {
    if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
  }, []);


  const ageConfirmed = useSyncExternalStore(
    subscribeToAgeConfirmation,
    getAgeConfirmationSnapshot,
    () => false
  );
  const [birthDate, setBirthDate] = useState("");
  const [ageError, setAgeError] = useState("");

  function confirmAdultStatus() {
    if (!birthDate) {
      setAgeError("Enter your date of birth to continue.");
      return;
    }
    const date = new Date(`${birthDate}T00:00:00`);
    if (Number.isNaN(date.getTime()) || date > new Date()) {
      setAgeError("Enter a valid date of birth.");
      return;
    }
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const monthDifference = today.getMonth() - date.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < date.getDate())) age -= 1;
    if (age < 18) {
      setAgeError("DateBrew is currently available to adults aged 18 and over.");
      return;
    }
    try {
      window.localStorage.setItem("datebrew:adult-confirmed", "yes");
    } catch {
      setAgeError("We could not save your age confirmation on this device. Please enable site storage.");
      return;
    }
    window.dispatchEvent(new Event("datebrew:age-confirmed"));
    setAgeError("");
  }

  function blockPreviewProfile(profile: Profile) {
    setBlockedIds((current) => current.includes(profile.id) ? current : [...current, profile.id]);
    setLikedIds((current) => current.filter((id) => id !== profile.id));
    setMatchedIds((current) => current.filter((id) => id !== profile.id));
    setSelectedProfile(null);
    showNotice(`${profile.name} has been hidden in this preview on this device.`);
  }

  const visibleProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      const cityMatch = profile.city === city && !blockedIds.includes(profile.id);
      const searchText = `${profile.name} ${profile.role} ${profile.tags.join(" ")}`.toLowerCase();
      const searchMatch = searchText.includes(query.toLowerCase().trim());
      const distanceKm = Number.parseFloat(profile.distance);
      const filterMatch = filter === "Nearby"
        ? Number.isFinite(distanceKm) && distanceKm <= 5
        : filter === "New here"
          ? ["aanya", "riya", "tara"].includes(profile.id)
          : true;
      return cityMatch && searchMatch && filterMatch;
    });
  }, [blockedIds, city, filter, query]);

  const likedProfiles = profiles.filter((profile) => likedIds.includes(profile.id));
  const matchedProfiles = profiles.filter((profile) => matchedIds.includes(profile.id));
  const activeChat = matchedProfiles.find((profile) => profile.id === selectedChatId) ?? null;

  function showNotice(message: string) {
    if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
    setNotice(message);
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice("");
      noticeTimerRef.current = null;
    }, 3200);
  }

  function resetDiscoveryPosition() {\n    setSwipeIndex(0);\n    setLastSwipeIndex(null);\n  }\n\n  function advanceSwipe() {
    setLastSwipeIndex(swipeIndex);
    setSwipeIndex((current) => current + 1);
  }

  function undoSwipe() {
    if (lastSwipeIndex === null) return;
    setSwipeIndex(lastSwipeIndex);
    setLastSwipeIndex(null);
  }

  function likeProfile(profile: Profile, superLike = false) {
    setLikedIds((current) => current.includes(profile.id) ? current : [...current, profile.id]);
    setSelectedProfile(null);
    if (activeView === "discover") advanceSwipe();
    if (profile.wouldMatch) {
      setMatchedIds((current) => current.includes(profile.id) ? current : [...current, profile.id]);
      showNotice(`It's a match with ${profile.name}! Say hello ✨`);
    } else {
      showNotice(superLike ? `Super like sent to ${profile.name}` : `${profile.name} added to your likes`);
    }
  }

  function sendMessage() {
    if (!selectedChatId || !draft.trim()) return;
    setChatMessages((current) => ({
      ...current,
      [selectedChatId]: [...(current[selectedChatId] ?? ["Hey! Glad we matched 👋"]), draft.trim()]
    }));
    setDraft("");
  }

  const headings: Record<View, { eyebrow: string; title: string; copy: string }> = {
    discover: { eyebrow: "A little closer to a good thing", title: "Find your kind of chemistry.", copy: "Good people, good conversations, and a little serendipity. Start with a hello." },
    likes: { eyebrow: "Your little corner of possibilities", title: "People you liked.", copy: "The profiles that caught your eye, all in one place." },
    matches: { eyebrow: "Well, hello there", title: "Look at that chemistry.", copy: "When the interest is mutual, the conversation can begin." },
    messages: { eyebrow: "The best part starts here", title: "Your conversations.", copy: "No pressure, no scripts. Just two people getting to know each other." }
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Brand />
        <div className="sidebar-caption">YOUR SPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeView === item.id ? "active" : ""}`}
              onClick={() => setActiveView(item.id)}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.id === "likes" && likedIds.length > 0 && <span className="nav-count">{likedIds.length}</span>}
              {item.id === "matches" && matchedIds.length > 0 && <span className="nav-count">{matchedIds.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-note">
          <div className="note-icon"><Icon name="sparkles" size={17} /></div>
          <p className="note-title">Less swiping. More feeling.</p>
          <p>Take your time. The right connection is worth a real conversation.</p>
        </div>
        <div className="sidebar-profile">
          <div className="your-avatar">N</div>
          <div><strong>Your profile</strong><span>Preview account</span></div>
          <span className="profile-menu-dot">···</span>
        </div>
        <div className="sidebar-foot"><Icon name="shield" size={14} /> A kinder way to connect</div>
      </aside>

      <section className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><Brand /></div>
          <div className="location-picker">
            <span className="location-icon"><Icon name="pin" size={16} /></span>
            <span className="location-label">Discovering in</span>
            <select aria-label="Choose city" value={city} onChange={(event) => { setCity(event.target.value as City); resetDiscoveryPosition(); }}>
              <option value="Pune">Pune</option>
              <option value="Nashik">Nashik</option>
            </select>
            <Icon name="chevron" size={14} />
          </div>
          <div className="topbar-right">
            <span className="safe-chip"><span /> Adults 18+</span>
            <button className="top-icon-button" onClick={() => showNotice("You're all caught up. Enjoy your day!") } aria-label="Notifications">
              <Icon name="sparkles" size={18} />
            </button>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> {headings[activeView].eyebrow}</div>
              <h1>{headings[activeView].title}</h1>
              <p className="welcome-copy">{headings[activeView].copy}</p>
            </div>
            <div className="daily-prompt">
              <div className="prompt-icon"><Icon name="coffee" size={17} /></div>
              <div><span>YOUR DAILY BREW</span><strong>What makes a first date memorable?</strong></div>
              <Icon name="arrow" size={16} />
            </div>
          </div>

          {activeView === "discover" && (
            <>
              <div className="discover-toolbar">
                <div className="filter-tabs" role="tablist" aria-label="Profile filters">
                  {(["For you", "Nearby", "New here"] as Filter[]).map((item) => (
                    <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? "selected" : ""} onClick={() => { setFilter(item); resetDiscoveryPosition(); }}>
                      {item === "For you" && <Icon name="sparkles" size={14} />}
                      {item === "Nearby" && <Icon name="pin" size={14} />}
                      {item === "New here" && <Icon name="flame" size={14} />}
                      {item}
                    </button>
                  ))}
                </div>
                <label className="search-box">
                  <Icon name="search" size={17} />
                  <input ref={searchInputRef} value={query} onChange={(event) => { setQuery(event.target.value); resetDiscoveryPosition(); }} placeholder="Search interests..." aria-label="Search profiles" />
                  <span className="search-shortcut">⌘ K</span>
                </label>
              </div>
              <div className="results-line">
                <span><strong>{visibleProfiles.length}</strong> preview profiles in {city}</span>
                <button onClick={() => { setQuery(""); setFilter("For you"); resetDiscoveryPosition(); }} className="reset-filters"><Icon name="sliders" size={14} /> Reset filters</button>
              </div>
              <div className="demo-disclaimer">
                <Icon name="shield" size={13} />
                <span>Preview build: these are sample profiles, not real DateBrew members.</span>
              </div>
              {visibleProfiles.length > 0 ? (
                <div className="swipe-discovery">
                  <div className="swipe-card-count"><span>YOUR DAILY DISCOVERY</span><strong>{Math.min(swipeIndex + 1, visibleProfiles.length)} <i>/</i> {visibleProfiles.length}</strong></div>
                  <div className="swipe-card-stack">
                    {visibleProfiles.length > 1 && <div className="swipe-card-back" /> }
                    {(() => {
                      const profile = visibleProfiles[swipeIndex % visibleProfiles.length];
                      return (
                        <article className="swipe-profile-card" key={profile.id}>
                          <button className="swipe-photo" onClick={() => setSelectedProfile(profile)} aria-label={"Open " + profile.name + "'s profile"}>
                            <span className="swipe-photo-image" style={{ backgroundImage: "url(" + profile.image + ")" }} />
                            <span className="swipe-photo-gradient" />
                            <span className="swipe-top-pills"><span className="swipe-brand-pill"><Icon name="coffee" size={12}/> DATEBREW</span>{profile.verified && <span className="verified-pill"><Icon name="verified" size={12}/> Verified</span>}</span>
                            <span className="swipe-online">{profile.online ? "● Online now" : "♡ Open to meeting"}</span>
                            <span className="swipe-profile-copy"><strong>{profile.name}, {profile.age}</strong><span>{profile.role}</span><small><Icon name="pin" size={13}/> {profile.distance} · {profile.city}</small></span>
                            <span className="swipe-open-hint">Tap to view profile <Icon name="arrow" size={12}/></span>
                          </button>
                          <div className="swipe-card-footer"><div className="swipe-interests">{profile.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><p>{profile.bio}</p></div>
                        </article>
                      );
                    })()}
                  </div>
                  <div className="swipe-actions">
                    <button className="swipe-action undo" onClick={undoSwipe} disabled={lastSwipeIndex === null} aria-label="Undo last swipe"><Icon name="undo" size={19}/></button>
                    <button className="swipe-action pass" onClick={() => { advanceSwipe(); showNotice("Passed. Someone new is up next."); }} aria-label="Pass"><Icon name="close" size={23}/></button>
                    <button className="swipe-action super" onClick={() => likeProfile(visibleProfiles[swipeIndex % visibleProfiles.length], true)} aria-label="Super like"><Icon name="star" size={20}/></button>
                    <button className="swipe-action like" onClick={() => likeProfile(visibleProfiles[swipeIndex % visibleProfiles.length])} aria-label="Like"><Icon name="heart" size={23}/></button>
                  </div>
                  <p className="swipe-caption">A thoughtful hello can be the start of something lovely.</p>
                </div>
              ) : (
                <EmptyState icon="search" title="No profiles found" copy={`Try changing your search or switching to ${city === "Pune" ? "Nashik" : "Pune"}.`} action="Clear search" onAction={() => setQuery("")} />
              )}
            </>
          )}

          {activeView === "likes" && (
            likedProfiles.length > 0 ? (
              <div className="profiles-grid">
                {likedProfiles.map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} onOpen={() => setSelectedProfile(profile)} onLike={(event) => { event.stopPropagation(); setSelectedProfile(profile); }} onPass={(event) => { event.stopPropagation(); setLikedIds((current) => current.filter((id) => id !== profile.id)); showNotice("Removed from your likes."); }} liked />
                ))}
              </div>
            ) : (
              <EmptyState icon="heart" title="Your likes will live here" copy="See someone who makes you smile? Tap the heart on their profile and keep the spark going." action="Discover people" onAction={() => setActiveView("discover")} />
            )
          )}

          {activeView === "matches" && (
            matchedProfiles.length > 0 ? (
              <div className="matches-grid">
                {matchedProfiles.map((profile) => (
                  <button className="match-card" key={profile.id} onClick={() => { setSelectedChatId(profile.id); setActiveView("messages"); }}>
                    <span className="match-photo" style={{ backgroundImage: `url("${profile.image}")` }} />
                    <span className="match-info"><strong>{profile.name}, {profile.age}</strong><small>You both liked each other</small></span>
                    <span className="match-heart"><Icon name="heart" size={17} /></span>
                  </button>
                ))}
              </div>
            ) : (
              <EmptyState icon="users" title="Your next match is out there" copy="When someone you like likes you back, you'll find your connection right here. No rush." action="Explore profiles" onAction={() => setActiveView("discover")} />
            )
          )}

          {activeView === "messages" && (
            matchedProfiles.length > 0 ? (
              <div className="chat-layout">
                <div className="chat-list">
                  <div className="chat-list-heading">YOUR MATCHES <span>{matchedProfiles.length}</span></div>
                  {matchedProfiles.map((profile) => (
                    <button className={`chat-person ${selectedChatId === profile.id ? "active" : ""}`} key={profile.id} onClick={() => setSelectedChatId(profile.id)}>
                      <span className="chat-avatar" style={{ backgroundImage: `url("${profile.image}")` }} />
                      <span className="chat-person-copy"><strong>{profile.name}</strong><small>{(chatMessages[profile.id] ?? [`You matched with ${profile.name}!`]).slice(-1)[0]}</small></span>
                      <span className="chat-time">now</span>
                    </button>
                  ))}
                </div>
                <div className="chat-window">
                  {activeChat ? (
                    <>
                      <div className="chat-header">
                        <span className="chat-avatar large" style={{ backgroundImage: `url("${activeChat.image}")` }} />
                        <div><strong>{activeChat.name}, {activeChat.age}</strong><span><span className="online-dot" /> Your new connection</span></div>
                      </div>
                      <div className="chat-body">
                        <div className="match-date"><span /> YOU MATCHED WITH {activeChat.name.toUpperCase()} <span /></div>
                        <div className="chat-welcome">A good connection starts with a good question. Skip the usual “hey” and be curious.</div>
                        {(chatMessages[activeChat.id] ?? []).map((message, index) => <div className="message-bubble mine" key={`${activeChat.id}-${index}`}>{message}</div>)}
                      </div>
                      <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
                        <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write something thoughtful..." aria-label="Write a message" />
                        <button className="send-button" type="submit" disabled={!draft.trim()} aria-label="Send message"><Icon name="send" size={17} /></button>
                      </form>
                    </>
                  ) : (
                    <EmptyState icon="message" title="Choose a conversation" copy="Pick one of your matches to say hello." />
                  )}
                </div>
              </div>
            ) : (
              <EmptyState icon="message" title="A great chat starts with a match" copy="Like someone in Discover. When the feeling is mutual, you can start a conversation here." action="Find a connection" onAction={() => setActiveView("discover")} />
            )
          )}

          <footer className="page-footer">
            <span>Made with a little extra ☕ in India</span>
            <div className="footer-links">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/community-guidelines">Safety &amp; guidelines</a>
            </div>
          </footer>
        </div>
      </section>

      {selectedProfile && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProfile(null)}>
          <section className="profile-modal" role="dialog" aria-modal="true" aria-label={`${selectedProfile.name}'s profile`} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProfile(null)} aria-label="Close profile"><Icon name="close" size={19} /></button>
            <div className="modal-photo" style={{ backgroundImage: `url("${selectedProfile.image}")` }}>
              <div className="modal-photo-shade" />
              <div className="modal-person"><h2>{selectedProfile.name}, {selectedProfile.age}</h2><p>{selectedProfile.role}</p></div>
            </div>
            <div className="modal-content">
              <div className="modal-distance"><Icon name="pin" size={14} /> {selectedProfile.city} · {selectedProfile.distance}</div>
              <p className="modal-bio">{selectedProfile.bio}</p>
              <div className="modal-tags">{selectedProfile.tags.map((tag) => <span className="interest-tag" key={tag}>{tag}</span>)}</div>
              <div className="modal-actions">
                <button className="secondary-button" onClick={() => blockPreviewProfile(selectedProfile)}><Icon name="shield" size={15} /> Hide profile</button>
                <button className="primary-button" onClick={() => likeProfile(selectedProfile)}><Icon name="heart" size={17} /> Send a like</button>
              </div>
              <p className="preview-safety-note">This preview action only hides sample data on this device. Real-user reporting and blocking must be connected before public dating use.</p>
            </div>
          </section>
        </div>
      )}

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`mobile-nav-item ${activeView === item.id ? "active" : ""}`}
            onClick={() => setActiveView(item.id)}
            aria-current={activeView === item.id ? "page" : undefined}
          >
            <span className="mobile-nav-icon"><Icon name={item.icon} size={19} /></span>
            <span>{item.id === "likes" ? "Likes" : item.label}</span>
            {item.id === "likes" && likedIds.length > 0 && <i className="mobile-nav-count">{likedIds.length}</i>}
          </button>
        ))}
      </nav>

      {!ageConfirmed && (
        <div className="age-gate-backdrop">
          <section className="age-gate-card" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
            <div className="age-gate-mark"><Icon name="coffee" size={25} /></div>
            <span className="age-gate-eyebrow">A SPACE FOR ADULT CONNECTIONS</span>
            <h2 id="age-gate-title">Before we brew something good…</h2>
            <p>DateBrew is intended for adults aged 18 and over. Enter your date of birth to continue. Your birth date is checked on this device and is not saved by this preview.</p>
            <label className="birthdate-label" htmlFor="datebrew-birthdate">DATE OF BIRTH</label>
            <input
              id="datebrew-birthdate"
              className="birthdate-input"
              type="date"
              value={birthDate}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(event) => { setBirthDate(event.target.value); setAgeError(""); }}
            />
            {ageError && <p className="age-error" role="alert">{ageError}</p>}
            <button className="primary-button age-continue" onClick={confirmAdultStatus}>Continue as an adult <Icon name="arrow" size={16} /></button>
            <span className="age-gate-foot"><Icon name="shield" size={13} /> Adults only · Be kind · Stay safe</span>
          </section>
        </div>
      )}

      {notice && <div className="toast" role="status"><span className="toast-icon"><Icon name="check" size={16} /></span>{notice}</div>}
    </main>
  );
}
