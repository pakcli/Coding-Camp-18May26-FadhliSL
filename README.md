# ⚡ Quick Note Board — To-Do List Life Dashboard

A single-page web application for managing daily tasks and productivity. Built with vanilla HTML, CSS, and JavaScript in a greenboard/whiteboard style inspired by classroom chalkboards.

## 📋 Project Overview

This is a feature-rich to-do list dashboard designed for tracking daily tasks. It combines task management, a Pomodoro timer, and quick links in a nostalgic greenboard aesthetic with Comic Sans MS font.

## ✨ Features

### Core Features
- **Smart To-Do List** with multi-line batch input
- **Pomodoro Timer** (25-minute default with Start/Stop/Reset)
- **Quick Links Manager** for frequently visited sites
- **Time-based Greeting** that updates every second (displayed in navbar)
- **Personalized Experience** with custom user names
- **Fully Responsive** design (desktop, tablet, mobile)

### Advanced Features
- ✅ **Light/Dark Mode** toggle (Greenboard ↔ Whiteboard)
- ✅ **Custom Name** in greeting (editable via Settings)
- ✅ **Duplicate Prevention** with batch popup (Skip/Cancel)
- ✅ **6 Sort Options** (Latest/Oldest Added, A-Z/Z-A, Recently/Oldest Done)
- **Auto-expanding Textarea** for task input
- **Google Sheets Style Table** layout for tasks
- **Timestamp Tracking** for task creation and completion

## 🎨 Design Style — Greenboard/Whiteboard

Inspired by classroom chalkboards and whiteboards:
- **Greenboard (Light Mode):** Dark green background (#2d5016) with white text
- **Whiteboard (Dark Mode):** Light gray background (#eeeeee) with dark text
- **Comic Sans MS** font for playful, handwritten feel
- **Grid pattern background** simulating lined paper
- **Solid borders** instead of 3D bevels (3px solid style)

### Color Palette

**Greenboard (Light Mode):**
- Background: #2d5016 (dark green)
- Panels: rgba(0,0,0,0.1) (semi-transparent)
- Text: #ffffff (white)
- Inputs: #1a3a1a (darker green)
- Accent: #ffeb3b (yellow)

**Whiteboard (Dark Mode):**
- Background: #eeeeee (light gray)
- Panels: rgba(255,255,255,0.5) (semi-transparent white)
- Text: #1a1a1a (dark gray)
- Inputs: rgba(255,255,255,0.9) (white)
- Accent: #f57c00 (orange)

## 📁 Folder Structure

```
project/
├── index.html
├── css/
│   └── style.css       ← only 1 CSS file allowed
└── js/
    └── app.js          ← only 1 JS file allowed
```

## 🛠️ Technical Constraints

- ✅ Vanilla HTML, CSS, JavaScript only
- ❌ No frameworks (React, Vue, etc.)
- ❌ No backend server
- ✅ All data stored in browser localStorage
- ✅ Works in Chrome, Firefox, Edge, Safari

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| **> 900px** | To-Do (left) + Pomodoro (right) side by side (CSS Grid 2 col)<br>Pomodoro max-width: 350px |
| **600–900px** | Pomodoro first, then To-Do (stacked 1 column) |
| **< 600px** | Mobile: Pomodoro first, then To-Do<br>Task rows use 2-row layout (name + timestamps stacked) |

## 🎯 Key Sections

### 1. Navbar
- Left: App title ⚡ Quick Note Board + Greeting (name + datetime)
- Right: [☀️/🌙 toggle] + [⚙️ settings]
- Greeting updates every second
- Mobile: Stacked layout with buttons in top-right corner

### 2. Greeting (in Navbar)
- Updates every second
- Shows current date and time: `Thursday, 21 May 2026 — 09:41`
- Time-based greeting with emoji:
  - 05:00–11:59: Good morning, [name]! 👷
  - 12:00–14:59: Good afternoon, [name]! 🔆
  - 15:00–17:59: Good evening, [name]! 🌇
  - 18:00–04:59: Good night, [name]! 🌙

### 3. First Visit Popup
- Shows only when `localStorage.userName` is empty
- Asks for user's name
- Cannot be empty (inline warning)
- Saves to localStorage and closes on submit

### 4. Settings Panel
- Triggered by ⚙️ in navbar
- Modal overlay with backdrop
- Features:
  - 👤 Edit Your Name (Save/Cancel)
  - 🗑️ Clear To-Do Data
  - 🔗 Clear Links Data
  - ⚠️ Reset Everything (clears all localStorage + reload)

### 5. To-Do List

#### Smart Auto-expand Textarea
- Uses `<textarea>` not `<input>`
- Auto-expands as user types (height fits content + 0.5 line extra)
- Submit: click [+] or press Ctrl+Enter

#### Multi-line Parsing
- Split by newline `\n`, trim each line, skip empty lines
- Each line = one task added simultaneously

#### Duplicate Detection Popup
- Shows if any line already exists (case-insensitive)
- Options:
  - **[Skip Duplicates]** — Add only NEW tasks, clear textarea
  - **[Cancel]** — Add nothing, keep textarea content

#### Task Row Layout (Google Sheets Style)

**Desktop (> 900px):**
```
Grid: 40px | 1fr | 280px | 80px
☐  Task name here...                    📅 21-May 09:00 | ✅ 21-May 10:30    ✏️  🗑️
```

**Tablet (600-900px):**
```
Grid: 35px | 1fr | 220px | 70px
☐  Task name...              📅 21-May 09:00 | ✅ 21-May 10:30   ✏️ 🗑️
```

**Mobile (< 600px):**
```
Grid: 40px | 1fr | 70px (2 rows per task)
☐  Task name here...                                    ✏️
   📅 21-May 09:00 | ✅ 21-May 10:30                     🗑️
```

#### Timestamp Format
- **Date:** DD-Mon (e.g., 21-May) — year removed for compactness
- **Time:** HH:MM (e.g., 09:00)
- **Format:** `📅 21-May 09:00` (added only)
- **Format (done):** `📅 21-May 09:00 | ✅ 21-May 10:30`
- **Single line only** with `white-space: nowrap` and `text-overflow: ellipsis`
- **Font size:** 13px (same as task name)

#### Sort Dropdown
- Latest Added ← default
- Oldest Added
- A - Z
- Z - A
- Recently Done
- Oldest Done

#### Toggle Filter
- **[Belum Only]** button — pill shape
- ON: show only undone tasks
- OFF: show all tasks

### 6. Pomodoro Timer
- Default: 25 minutes
- Display: MM:SS large monospace in sunken panel
- Panel has max-width: 350px
- Buttons: [▶ Start] [⏹ Stop] [↻ Reset]
- At 00:00: alert "Session done! Take a break."
- **Mobile:** Appears FIRST (before To-Do List)

### 7. Quick Links
- **Add:** Two inputs side by side + [Add] button
  - [Link name...] + [https://...]
- **Display:** Each link = pill button: [🔗 Name ×]
  - Click name → open in new tab
  - Click × → delete
- **Sort:** Dropdown with A-Z / Z-A / Latest Added

## 💾 localStorage Keys

| Key | Type | Content |
|-----|------|---------|
| `tasks` | Array | To-do items |
| `links` | Array | Quick link items |
| `pomoDuration` | Number | Timer duration in minutes |
| `theme` | String | "light" or "dark" |
| `userName` | String | User's display name |

### Data Structure Examples

**tasks:**
```json
[
  {
    "id": 1716261600000,
    "name": "Pasang keramik",
    "done": false,
    "addedAt": "2026-05-21T09:00:00",
    "doneAt": null
  },
  {
    "id": 1716254400000,
    "name": "Pasang tape",
    "done": true,
    "addedAt": "2026-05-20T08:00:00",
    "doneAt": "2026-05-20T10:30:00"
  }
]
```

**links:**
```json
[
  {
    "id": 1716261600000,
    "name": "Tokopedia",
    "url": "https://tokopedia.com",
    "addedAt": "2026-05-21T09:00:00"
  }
]
```

## 📝 Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| App title | "Comic Sans MS", cursive | 24px | 700 |
| Section headers | "Comic Sans MS", cursive | 18px | 700 |
| Body / labels | "Comic Sans MS", cursive | 14px | 400 |
| Task name | "Comic Sans MS", cursive | 13px | 400 |
| Timestamps | "Courier New", monospace | 13px | 400 |
| Timer display | "Courier New", monospace | 56px | 700 |
| Greeting text | "Comic Sans MS", cursive | 16px | 700 |
| Datetime text | "Comic Sans MS", cursive | 13px | 400 |

## 🎯 Design Rules

### ✅ Do:
- Use Comic Sans MS font for playful feel
- Use solid 3px borders (no 3D bevels)
- Use CSS variables for theming
- Make timestamps same font size as task name (13px)
- Use grid layout for task rows (Google Sheets style)
- Keep timestamps on single line with ellipsis
- Show greeting in navbar (not separate section)
- Mobile: Pomodoro first, then To-Do List

### ❌ Don't:
- No 3D bevel borders (use solid borders instead)
- No bloom/glow effects
- No complex animations
- No horizontal scroll on desktop

## 📋 Submission Checklist

### MVP
- [x] Greeting shows current time + date (updates every second)
- [x] Greeting changes based on time of day
- [x] Greeting shows custom user name from localStorage
- [x] Greeting displayed in navbar (not separate section)
- [x] Focus Timer 25 min default
- [x] Start / Stop / Reset buttons work
- [x] Alert on timer finish
- [x] Tasks: Add via textarea
- [x] Tasks: Multi-line input = multiple tasks
- [x] Tasks: Edit inline
- [x] Tasks: Mark done with timestamp
- [x] Tasks: Delete
- [x] Tasks saved in localStorage
- [x] Quick Links open in new tab
- [x] Links saved in localStorage
- [x] Only 1 CSS file inside css/
- [x] Only 1 JS file inside js/

### Timestamp Format
- [x] Date displayed as DD-Mon (e.g. 21-May)
- [x] Time displayed as HH:MM (e.g. 09:00)
- [x] Format: 📅 21-May 09:00 | ✅ 21-May 10:30
- [x] Undone task shows only added timestamp (no checkmark)
- [x] Single line only (no wrapping)
- [x] Font size 13px (same as task name)

### Responsive
- [x] Desktop: To-Do (left) + Pomodoro (right); Pomodoro max-width 350px
- [x] Tablet: Pomodoro first, then To-Do (stacked)
- [x] Mobile: Pomodoro first, then To-Do (stacked)
- [x] Mobile: Task rows use 2-row layout (name + timestamps)
- [x] No horizontal scroll on desktop

### Popups & Settings
- [x] First-visit popup asks for name
- [x] Blank name shows warning
- [x] Settings panel opens from ⚙️
- [x] Settings: edit name (Save / Cancel)
- [x] Settings: Clear Tasks works
- [x] Settings: Clear Links works
- [x] Settings: Reset App clears all + reloads

### Challenges (4 of 5)
- [x] Light / Dark mode toggle works ✅ challenge 1
- [x] Custom name updates greeting instantly ✅ challenge 2
- [x] Duplicate batch popup (Skip / Cancel) ✅ challenge 3
- [x] Sort dropdown 6 options works ✅ challenge 4

### Design
- [x] Greenboard/Whiteboard theme
- [x] Comic Sans MS font
- [x] Solid borders (no 3D bevels)
- [x] CSS variables for theming
- [x] Textarea auto-expands
- [x] Belum Only toggle works
- [x] Google Sheets style table layout
- [x] Timestamps same size as task name
- [x] ⚡ favicon

## 🚀 Getting Started

1. Clone or download this repository
2. Open `index.html` in your browser
3. Enter your name on first visit
4. Start managing your daily tasks!

## 🌐 Browser Compatibility

Tested and working on:
- ✅ Google Chrome
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari

## 📄 License

This project is open source and available for personal and educational use.

---

**Built with ⚡ for daily productivity**
