# Trinetra AI — Document Chat System

A production-grade web application for uploading PDF documents and having AI-powered conversations about their content. Built with Next.js 16, TypeScript, Tailwind CSS, Redux Toolkit, and react-pdf.

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Getting Started](#getting-started)
4. [Login Credentials](#login-credentials)
5. [How to Use the Application](#how-to-use-the-application)
6. [Application Architecture](#application-architecture)
7. [Folder Structure](#folder-structure)
8. [State Management](#state-management)
9. [Mock API Layer](#mock-api-layer)
10. [Session Lifecycle](#session-lifecycle)
11. [Performance Design](#performance-design)
12. [Tech Stack](#tech-stack)
13. [Environment & Scripts](#environment--scripts)
14. [Troubleshooting](#troubleshooting)

---

## Overview

Trinetra AI is a document intelligence platform where users can:
- Upload one or more PDF documents
- View the PDF with zoom and page navigation
- Ask natural language questions about the document
- Receive AI-generated responses in a real-time chat interface

Everything runs on a **mock backend** — no real server, no API keys, no external services required.

---

## Features

| Feature | Description |
|---|---|
| Secure Login | Username/password authentication with mock JWT tokens |
| Route Protection | Middleware guards `/dashboard` and `/viewer` routes |
| PDF Upload | Drag-and-drop or click-to-select PDF files |
| Multi-document | Upload and switch between multiple documents |
| PDF Viewer | Scrollable viewer with zoom in/out and page navigation |
| AI Chat | Send messages and receive mock AI responses |
| Session Persistence | Auth tokens saved to sessionStorage, cookie set for middleware |
| Redux State | Full global state with 6 slices |
| Responsive Layout | Side-by-side PDF viewer and chat panel |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

### Installation

```bash
# 1. Clone or open the project
cd assignment

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Production Build

```bash
npm run build
npm run start
```

---

## Login Credentials

The application uses a mock authentication system. No real database or server is needed.

| Username | Password |
|---|---|
| `admin` | `password` |
| `admin` | `12345` |

> Any other combination will show an "Invalid credentials" error.

---

## How to Use the Application

### Step 1 — Login

1. Open [http://localhost:3000](http://localhost:3000)
2. You are automatically redirected to `/login`
3. Enter `admin` as the username and `password` or `12345` as the password
4. Click **Sign In**
5. You are redirected to the **Dashboard**

---

### Step 2 — Upload a PDF

On the Dashboard you will see a dashed upload zone at the top.

**Option A — Click to select:**
- Click anywhere on the dashed box
- A file picker opens
- Select one or more `.pdf` files

**Option B — Drag and drop:**
- Drag a PDF file from your file explorer
- Drop it onto the dashed upload zone

Once uploaded:
- A tab appears below the upload zone with the file name
- The PDF viewer on the left loads the document
- An upload confirmation is processed via the mock API

> Files larger than 50 MB or files ending in `.corrupt` will be rejected with an error message.

---

### Step 3 — View the PDF

The left panel shows the PDF viewer with the following controls:

| Control | Action |
|---|---|
| **← Prev** | Go to the previous page |
| **Next →** | Go to the next page |
| **Page number input** | Type a page number and press Enter to jump directly |
| **− button** | Zoom out (minimum 25%) |
| **+ button** | Zoom in (maximum 300%) |
| **Percentage display** | Shows the current zoom level |

Scrolling in the left panel lets you browse all pages continuously.

---

### Step 4 — Chat with the AI

The right panel is the AI chat interface.

1. Type your question in the input box at the bottom (e.g. *"What is this document about?"*)
2. Press **Enter** or click **Send**
3. Your message appears on the right (blue bubble)
4. The AI response appears on the left (grey bubble)
5. The AI indicator shows **"Thinking…"** while processing

> The AI uses a mock response engine. Responses are simulated echoes of your input with a short delay. In a real integration, this would connect to an LLM API.

---

### Step 5 — Switch Documents

- Upload additional PDFs using the upload zone
- A tab appears for each document
- Click any tab to switch the active document
- The chat is cleared when switching documents

---

### Step 6 — Logout

Click **Logout** in the top-right corner of the header. You will be redirected back to `/login` and the session will be cleared.

---

## Application Architecture

```
Browser
  │
  ├── /                  → Redirects to /login or /dashboard
  ├── /login             → Auth page (mock login)
  ├── /dashboard         → Main app (PDF viewer + Chat)
  └── /viewer/[id]       → Standalone document viewer
         │
         ├── Redux Store (global state)
         │     ├── authSlice       (tokens, status)
         │     ├── documentSlice   (files, metadata, active doc)
         │     ├── viewerSlice     (page, zoom)
         │     ├── chatSlice       (messages, streaming)
         │     ├── sessionSlice    (rehydration flags)
         │     └── uiSlice         (modals, loaders, toasts)
         │
         ├── Services Layer
         │     ├── mockBackend.ts  (simulated API calls)
         │     ├── axiosInstance   (interceptors, token refresh)
         │     ├── authService     (login, logout, refresh)
         │     └── aiService       (send/stream messages)
         │
         └── Components
               ├── pdf/DocumentUpload       (file picker + drag-drop)
               ├── pdf/VirtualizedPdfViewer (react-pdf viewer)
               ├── chat/VirtualizedChatList (message list)
               ├── chat/ChatInput           (message input)
               ├── auth/AuthStatus          (user status + logout)
               ├── ui/Spinner               (loading indicator)
               ├── ui/ToastContainer        (notifications)
               └── providers/StoreProvider  (Redux Provider wrapper)
```

---

## Folder Structure

```
e:\assignment\
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout (fonts, metadata, Redux provider)
│   │   ├── page.tsx            # Root redirect (/ → /login or /dashboard)
│   │   ├── globals.css         # Global Tailwind styles
│   │   ├── login/page.tsx      # Login page
│   │   ├── dashboard/page.tsx  # Main dashboard
│   │   └── viewer/[documentId]/page.tsx  # Standalone viewer
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthStatus.tsx          # Shows auth status + logout button
│   │   ├── chat/
│   │   │   ├── VirtualizedChatList.tsx # Scrollable chat message list
│   │   │   └── ChatInput.tsx           # Message input box + send button
│   │   ├── pdf/
│   │   │   ├── DocumentUpload.tsx      # Upload zone (click + drag-drop)
│   │   │   └── VirtualizedPdfViewer.tsx # PDF viewer with zoom/page controls
│   │   ├── providers/
│   │   │   └── StoreProvider.tsx       # Client-side Redux Provider
│   │   └── ui/
│   │       ├── Spinner.tsx             # Loading spinner
│   │       └── ToastContainer.tsx      # Toast notifications
│   │
│   ├── store/
│   │   ├── index.ts            # Store configuration + AppDispatch export
│   │   ├── slices/
│   │   │   ├── authSlice.ts    # Auth tokens and status
│   │   │   ├── chatSlice.ts    # Chat messages and streaming state
│   │   │   ├── documentSlice.ts # Document files and metadata
│   │   │   ├── sessionSlice.ts # Session lifecycle flags
│   │   │   ├── uiSlice.ts      # Modals, loaders, toasts
│   │   │   └── viewerSlice.ts  # Page number, zoom, viewport
│   │   ├── selectors/
│   │   │   └── index.ts        # Reusable state selectors
│   │   └── middleware/
│   │       └── logger.ts       # Dev action logger
│   │
│   ├── services/
│   │   ├── api/
│   │   │   ├── axiosInstance.ts  # Axios with auth interceptors + 401 refresh
│   │   │   ├── mockBackend.ts    # All mock API functions
│   │   │   └── index.ts          # Re-exports
│   │   ├── auth/
│   │   │   └── index.ts          # login(), refreshAuth(), logoutUser()
│   │   └── ai/
│   │       └── index.ts          # sendChatMessage(), streamChatMessage()
│   │
│   ├── types/
│   │   ├── auth.ts             # AuthState, Tokens interfaces
│   │   ├── chat.ts             # ChatMessage, ChatState interfaces
│   │   ├── document.ts         # DocumentFile, DocumentMetadata interfaces
│   │   ├── session.ts          # SessionState interface
│   │   ├── ui.ts               # UIState interface
│   │   ├── viewer.ts           # ViewerState interface
│   │   └── index.ts            # Re-exports + RootState type
│   │
│   ├── utils/
│   │   ├── session/index.ts    # saveSession, loadSession, clearSession
│   │   └── performance/index.ts # debounce, throttle, measureAsync
│   │
│   └── workers/
│       └── pdfWorker.ts        # Web Worker for PDF metadata parsing
│
├── middleware.ts               # Next.js route protection middleware
├── next.config.ts              # Next.js + Turbopack configuration
├── tsconfig.json               # TypeScript strict config with @/ aliases
├── tailwind.config / postcss   # Tailwind CSS v4 configuration
└── package.json                # Dependencies and scripts
```

---

## State Management

Redux Toolkit manages all application state across 6 slices:

### `authSlice`
| Field | Type | Description |
|---|---|---|
| `accessToken` | `string \| null` | Current JWT access token |
| `refreshToken` | `string \| null` | Token used to get new access tokens |
| `status` | `idle \| authenticated \| refreshing` | Current auth state |
| `isRefreshing` | `boolean` | Whether a token refresh is in progress |
| `error` | `string \| null` | Last auth error message |

### `documentSlice`
| Field | Type | Description |
|---|---|---|
| `files` | `DocumentFile[]` | List of uploaded documents |
| `metadata` | `Record<id, DocumentMetadata>` | Pages, size, name, object URL per file |
| `activeDocument` | `string \| null` | Currently selected document ID |

### `viewerSlice`
| Field | Type | Description |
|---|---|---|
| `page` | `number` | Currently visible page (1-indexed) |
| `zoom` | `number` | Zoom multiplier (1.0 = 100%) |
| `viewport` | `{width, height}` | Viewer container dimensions |

### `chatSlice`
| Field | Type | Description |
|---|---|---|
| `messages` | `ChatMessage[]` | All chat messages (user + AI) |
| `streaming` | `boolean` | Whether AI is currently responding |
| `error` | `string \| null` | Last chat error message |

### `sessionSlice`
| Field | Type | Description |
|---|---|---|
| `rehydrated` | `boolean` | Whether state has been restored from storage |
| `flags` | `Record<string, boolean>` | General-purpose lifecycle flags |

### `uiSlice`
| Field | Type | Description |
|---|---|---|
| `modals` | `Record<string, boolean>` | Open/close state of modals by ID |
| `loaders` | `Record<string, boolean>` | Loading state of operations by ID |
| `toasts` | `string[]` | Queue of notification messages |

---

## Mock API Layer

All backend calls are simulated in `src/services/api/mockBackend.ts`. There is no real server.

| Function | Simulated Delay | Behavior |
|---|---|---|
| `mockLogin(username, password)` | 500ms | Returns tokens for `admin/password` or `admin/12345`, throws otherwise |
| `mockRefreshToken(refreshToken)` | 300ms | Returns new tokens if refresh token is valid |
| `mockLogout()` | 200ms | Always succeeds |
| `mockSendMessage(message)` | 400ms | Returns an AI echo response |
| `mockStreamMessage(message, onChunk)` | ~600ms | Calls `onChunk` 3 times with message fragments |
| `mockUploadDocument(file)` | 600ms | Returns `{id, name, size}`, rejects files >50MB or ending in `.corrupt` |
| `mockParseMetadata(file)` | 300ms | Returns `{name, size, pages}` with random page count |

**Axios interceptors** (in `axiosInstance.ts`) automatically:
- Attach the `Authorization: Bearer <token>` header to every request
- Detect `401` responses and attempt a silent token refresh
- Queue concurrent requests during a refresh and replay them after success
- Dispatch `logout()` if the refresh fails

---

## Session Lifecycle

```
1. User visits /
        │
        ├─ auth.status === 'authenticated' → redirect /dashboard
        └─ otherwise → redirect /login

2. User submits login form
        │
        ├─ mockLogin() called
        ├─ tokens dispatched to authSlice (Redux)
        ├─ tokens saved to sessionStorage (survives page refresh)
        ├─ accessToken written to cookie (used by Next.js middleware)
        └─ router.push('/dashboard')

3. User navigates to /dashboard or /viewer/*
        │
        └─ middleware.ts checks for accessToken cookie
              ├─ Cookie present → allow through
              └─ Cookie missing → redirect to /login

4. Token expiry (in real integration)
        │
        └─ axiosInstance interceptor catches 401
              ├─ Calls /api/auth/refresh with refreshToken
              ├─ On success → update Redux + sessionStorage, replay request
              └─ On failure → dispatch logout(), redirect to /login

5. User clicks Logout
        │
        ├─ logout() dispatched (Redux cleared)
        ├─ sessionStorage cleared
        └─ router.push('/login')
```

---

## Performance Design

| Technique | Where Applied |
|---|---|
| `React.memo` | `VirtualizedChatList`, `VirtualizedPdfViewer` — prevent re-renders if props unchanged |
| `useCallback` | `handlePageChange` in viewer — stable function reference across renders |
| `useRef` for scroll | Chat auto-scroll and PDF page jump use refs + `scrollIntoView` — no state updates |
| Turbopack | Development bundler for near-instant HMR |
| Code splitting | Next.js automatically splits each page route into separate JS bundles |
| sessionStorage | Lightweight token persistence, cleared on tab close |
| Redux batch updates | RTK uses Immer under the hood for efficient immutable updates |

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.1.6 | React framework with App Router + Turbopack |
| React | 19.2.3 | UI library |
| TypeScript | 5.x | Strict type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| Redux Toolkit | 2.x | State management |
| react-redux | 9.x | React bindings for Redux |
| react-pdf | 10.x | PDF rendering via pdf.js |
| pdfjs-dist | 5.x | PDF engine (worker served from unpkg CDN) |
| axios | 1.x | HTTP client with interceptor support |
| clsx | 2.x | Conditional class name utility |
| marked | 17.x | Markdown rendering (for future AI markdown output) |

---

## Environment & Scripts

```bash
npm run dev      # Start development server (Turbopack, HMR)
npm run build    # Create optimized production build
npm run start    # Serve the production build
npm run lint     # Run ESLint
```

No `.env` file is required. All configuration is self-contained.

---

## Troubleshooting

### App shows blank page or spinner
The root page (`/`) redirects based on Redux auth state. If it loops, clear your browser's cookies and sessionStorage for `localhost:3000`, then refresh.

### PDF does not load after upload
- Ensure the file is a valid `.pdf` (not password-protected or corrupted)
- The pdf.js worker is loaded from `unpkg.com` — ensure your network allows CDN access
- Very large PDFs (>50 MB) are rejected by the mock upload API

### Login fails with correct credentials
- Accepted credentials: `admin / password` or `admin / 12345`
- The username is case-sensitive (`admin` not `Admin`)

### Port 3000 already in use
Next.js will auto-select port 3001 (or higher). The terminal output shows the actual URL.

### "Cannot acquire lock" error on `npm run dev`
A previous dev server process is still running. Run:
```powershell
# Windows
Stop-Process -Name node -Force
npm run dev
```

### Changes not reflecting in browser
Turbopack HMR should update automatically. If not, do a hard refresh: `Ctrl + Shift + R`.

