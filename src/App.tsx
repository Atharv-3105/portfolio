import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router";
import { site } from "./content/site.ts";
import Home from "./pages/Home.tsx";
import Work from "./pages/Work.tsx";
import ProjectPage from "./pages/ProjectPage.tsx";
import Writing from "./pages/Writing.tsx";
import PostPage from "./pages/PostPage.tsx";
import About from "./pages/About.tsx";
import NotFound from "./pages/NotFound.tsx";

type Theme = "light" | "dark";

function ThemeKnob() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked. The theme still applies for this visit.
    }
  }, [theme]);

  return (
    <button
      className="knob"
      type="button"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <i aria-hidden="true" />
    </button>
  );
}

/** Start each page at the top, unless the link points at a heading. */
function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** Posts used to live under /blog. Keep those links working. */
function OldBlogRedirect() {
  const { section, slug } = useParams();
  return <Navigate replace to={section && slug ? `/writing/${section}/${slug}` : "/writing"} />;
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollTop />
      <div className="wrap">
        <nav className="nav" aria-label="Main">
          <Link className="mark" to="/" aria-label={`${site.name}, home`}>
            <span className="mark-glyph" aria-hidden="true">
              अ
            </span>
            <span className="mark-name">{site.name}</span>
          </Link>
          <NavLink className="nav-link" to="/work">
            Work
          </NavLink>
          <NavLink className="nav-link" to="/writing">
            Journal
          </NavLink>
          <NavLink className="nav-link" to="/about">
            About
          </NavLink>
          <ThemeKnob />
        </nav>

        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<ProjectPage />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/writing/:section/:slug" element={<PostPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<OldBlogRedirect />} />
            <Route path="/blog/:section" element={<Navigate replace to="/writing" />} />
            <Route path="/blog/:section/:slug" element={<OldBlogRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer className="foot">
          <span className="spacer">
            {site.name}, {site.location}
          </span>
          <a className="text-link" href={`mailto:${site.email}`}>
            Email
          </a>
          {site.links.map((l) => (
            <a className="text-link" key={l.href} href={l.href} rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
          <a className="text-link" href="/rss.xml">
            RSS
          </a>
        </footer>
      </div>
    </>
  );
}
