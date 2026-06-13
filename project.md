# Portfolio Workspace & Project Documentation

This document describes the organization of the Portfolio workspace for **Awaiz Ali Khan** and provides detailed specifications of the projects showcased in the web portfolio.

## Workspace Directory Structure
- `index.html`: The main visual container of the web application. Employs semantic elements, sticky glassmorphic navigation, section anchors, and dynamic overlay structures.
- `style.css`: The styling system. Built using Vanilla CSS, establishing root styling tokens (color palettes, font sets, custom scrolls) alongside glowing spheres, glass card grids, responsive timelines, and overlay animation keyframes.
- `script.js`: Interactive features (custom character-by-character role typing loop, dynamic project details popups, scrolling IntersectionObserver layout navigation highlighter, project categorization filters, contact form state handler).
- `profile.png`: The user's portrait picture featured in the hero section.
- `Awaiz_Ali_CV (2).docx`: Original CV doc used to populate the experience and skill sets.
- `project.md`: (This file) Complete technical summary and workspace documentation.

---

## Featured Projects Technical Summary

### 1. AutoTestAI (Final Year Project)
- **Primary Tech Stack:** Python, Playwright, FastAPI, LangChain, Streamlit.
- **Architectural Scope:** 
  An autonomous testing engine built to explore applications and discover bugs under black-box constraints. Rather than simple URL scraping, AutoTestAI handles complex React/Next.js dynamic views by executing interactive checks and modeling application behaviors into a directed interaction graph.
- **Core Phases:**
  1. *Initialization & Setup:* Managed via Streamlit dashboard configuration. Handles cookie-based auth session reuse.
  2. *BFS Crawling:* Systematically navigates pages with dynamic timeouts. Uses state deduplication driven by URL routes and structural HTML checksums.
  3. *Action-Verify-Back (AVB):* Identifies dynamic client-side transitions (tabs, accordions, modals) and updates the flow diagram without path reloads.
  4. *Multimodal Input detection:* Employs hybrid parsing combining DOM element analyzers with Computer Vision checks on page snapshots as a fallback.
  5. *Wizard Forms Flow:* Automatically processes step-by-step forms using constraint-aware data fields.
  6. *JSON & GraphML Export:* Outputs complete interaction records for testing reports and structural visualization.

### 2. Shopify Automation - Buzzbit
- **Tech Stack:** Next.js, Node.js, PostgreSQL, Docker, REST APIs.
- **Goal:** Built end-to-end automations for active Shopify workflows.
- **Impact:** Eradicated manual synchronization work entirely by introducing continuous stock/feed synchronization workers and automated shipment integrations.

### 3. Rahgeer Ride Sharing App
- **Tech Stack:** React Native, Node.js, Express.js, Mapbox, WebSockets, MongoDB.
- **Goal:** Developed a real-time ridesharing mobile app (InDrive alternative).
- **Core Assets:** Location tracking via Mapbox SDK, socket-driven bidding processes, and secure token-based user verification.

### 4. AI Chess Game
- **Tech Stack:** C++, Heuristics, Search Algorithms.
- **Goal:** Built a terminal-based chess application with smart AI player.
- **Core Assets:** Min-Max algorithm with Alpha-Beta pruning, optimized matrix states, and compliance with all chess standards (castling, en-passant).

### 5. Service Provider Desktop Application
- **Tech Stack:** Java, JavaFX, SQL Server, MVC design patterns.
- **Goal:** Operations management desktop client.
- **Core Assets:** Strictly structured MVC pattern separation, JavaFX window components, and transaction queries via SQL Server.
