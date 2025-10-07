# Design Guidelines: AI-Powered Appointment & Call Management System

## Design Approach
**System:** Productivity Design System (inspired by Linear, Calendly, and modern SaaS tools)
**Rationale:** This is a utility-focused business application requiring clarity, efficiency, and professional credibility. Design priorities: information hierarchy, quick task completion, and data visualization.

## Core Design Principles
1. **Clarity Over Decoration** - Information-first interface with purposeful visual elements
2. **Efficient Workflows** - Minimize clicks, maximize visibility of critical data
3. **Professional Trust** - Clean, modern aesthetic that builds confidence in AI automation

## Color Palette

### Light Mode
- **Background:** 0 0% 100% (pure white)
- **Surface:** 240 10% 98% (soft gray)
- **Border:** 240 6% 90%
- **Primary:** 250 80% 60% (professional purple-blue)
- **Success:** 142 71% 45% (confirmation green)
- **Warning:** 38 92% 50% (attention amber)
- **Text Primary:** 240 10% 10%
- **Text Secondary:** 240 5% 40%

### Dark Mode
- **Background:** 240 10% 8%
- **Surface:** 240 8% 12%
- **Border:** 240 6% 20%
- **Primary:** 250 75% 65%
- **Success:** 142 70% 50%
- **Warning:** 38 90% 55%
- **Text Primary:** 0 0% 98%
- **Text Secondary:** 240 5% 65%

## Typography
- **Headings:** Inter (600-700 weight) - sizes: 2.5rem, 2rem, 1.5rem, 1.25rem
- **Body:** Inter (400-500 weight) - 0.875rem to 1rem
- **Mono/Data:** JetBrains Mono - for phone numbers, timestamps, IDs

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, py-8, etc.)
- Tight spacing (2-4) for related items
- Medium spacing (6-8) for component separation
- Wide spacing (12-16) for major section breaks

## Component Library

### Navigation
- **Sidebar:** Fixed left nav (280px) with collapsible sections: Dashboard, Appointments, Calls, Contacts, Settings
- **Top Bar:** Search, notifications, user profile (48px height)
- **Mobile:** Bottom tab bar with 4-5 primary actions

### Dashboard Cards
- **Call Status Widget:** Real-time indicators (incoming, outbound, queued) with pulse animations
- **Appointment Overview:** Today's schedule with timeline visualization
- **Quick Actions:** Large touch-friendly buttons (min 44px) for "Schedule Call", "New Appointment"
- **Stats Cards:** Minimal design - number + label + subtle trend indicator

### Data Tables
- **Appointment List:** Compact rows with status badges, client name, time, action buttons
- **Call Logs:** Chronological with duration, outcome tags, playback controls
- **Hover State:** Subtle background change (increase lightness by 3%)
- **Selected Row:** Primary color at 10% opacity background

### Forms & Inputs
- **Input Fields:** 40px height, 1px border, rounded-md (6px), focus ring in primary color
- **Date/Time Pickers:** Inline calendar view, clear AM/PM indicators
- **Phone Input:** Country code dropdown + formatted number field with validation states
- **Dark Mode Forms:** Maintain border visibility with 240 6% 25% borders

### Call Interface
- **Active Call Panel:** Full-screen takeover with large controls (mute, hold, transfer, end)
- **Mini Call Bar:** Persistent bottom bar during active calls (80px height)
- **Visual Indicators:** Pulsing dot for recording, waveform for audio activity
- **Timer Display:** MM:SS format in mono font, prominent placement

### Modals & Overlays
- **Backdrop:** Semi-transparent dark overlay (0 0% 0% / 40%)
- **Modal Container:** max-w-2xl, rounded-lg, shadow-2xl
- **Confirmation Dialogs:** Destructive actions use warning colors, clear action hierarchy

### Status & Feedback
- **Toast Notifications:** Top-right corner, auto-dismiss in 4s, with action buttons
- **Loading States:** Skeleton screens for content, spinner for actions
- **Empty States:** Illustration + helpful text + primary CTA
- **Status Badges:** Pill-shaped, colored backgrounds: Confirmed (green), Pending (amber), Cancelled (gray)

## Animations
- **Micro-interactions Only:** Button hover (scale 1.02), focus rings (200ms ease)
- **Page Transitions:** Fade-in new content (150ms)
- **Loading:** Subtle skeleton pulse, spinner rotation
- **Call Alerts:** Gentle bounce animation for incoming calls

## Images
- **Hero Section:** Professional illustration of AI phone assistant (abstract phone + waveforms + calendar elements) - full-width, 60vh on desktop
- **Empty States:** Light, friendly illustrations for "No appointments", "No calls today"
- **User Avatars:** Circular, 32px-48px with fallback initials
- **No stock photos** - maintain clean, modern interface

## Key Screens Layout

### Dashboard
- Left sidebar navigation
- Main content: 3-column grid (lg:) for stats cards
- Center focus: Today's appointment timeline (full width)
- Right panel: Upcoming calls queue

### Appointment Scheduler
- Split view: Calendar (left 60%) + Details form (right 40%)
- Time slots as interactive buttons in grid
- Immediate visual feedback on selection

### Call Management
- List view with filters (All, Incoming, Outgoing, Missed)
- Search bar with real-time results
- Bulk action toolbar appears on selection

This design creates a professional, efficient workspace that prioritizes user tasks while maintaining visual polish and accessibility.