# Specification

## Summary
**Goal:** Build a responsive personal website with Home, Downloads, Wallpapers, and About pages, powered by a simple Motoko backend for downloads and wallpaper metadata, using a coherent non-blue/purple theme and generated visual assets.

**Planned changes:**
- Add a top navigation header and routes/pages for Home, Downloads, Wallpapers, and About, with all user-facing text in English.
- Implement Downloads page to fetch and display a list of download items (title, description, URL, optional version) with a button that opens the URL in a new tab, plus an empty state when no items exist.
- Implement Wallpapers page as a responsive gallery grid that fetches wallpaper metadata, shows thumbnails, and opens a detail view (modal or page) with larger preview and an image download button, plus an empty state when no wallpapers exist.
- Create an About page with content sections: “About This Website”, “Downloads”, and “Wallpapers”.
- Add a single Motoko actor data model and query methods to list downloads and list wallpapers (including metadata like title/description/url/createdAt) and connect the frontend to these endpoints.
- Apply one consistent visual theme across the site (not blue/purple as the primary colors).
- Add generated static assets under `frontend/public/assets/generated` and use them for the header logo, Home hero/banner, and initial sample wallpapers in the gallery.

**User-visible outcome:** Users can navigate a themed personal site, view downloads with open/download buttons, browse a wallpaper gallery with previews and download actions, and read an About page; the lists are loaded from backend query endpoints and include sample generated images by default.
