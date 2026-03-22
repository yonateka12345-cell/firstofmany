# Task Management App - SPEC.md

## Concept & Vision
A sleek, productivity-focused task management application with a dark theme aesthetic. The app feels fast, responsive, and satisfying to use with smooth animations and intuitive interactions. Tasks flow naturally through status columns, and completion feels rewarding.

## Design Language

### Aesthetic Direction
Dark mode productivity tool inspired by Linear/Notion — minimal chrome, high contrast content areas, subtle depth through shadows and borders.

### Color Palette
- Background: `#0a0a0b`
- Surface: `#141416`
- Surface Elevated: `#1c1c1f`
- Border: `#2a2a2e`
- Primary: `#6366f1` (indigo)
- Primary Hover: `#818cf8`
- Success: `#22c55e`
- Warning: `#f59e0b`
- Danger: `#ef4444`
- Text Primary: `#fafafa`
- Text Secondary: `#a1a1aa`
- Text Muted: `#71717a`

### Typography
- Font: Inter (Google Fonts)
- Headings: 600 weight
- Body: 400 weight
- Monospace accents: JetBrains Mono

### Motion Philosophy
- Micro-interactions: 150ms ease-out
- Layout shifts: 200ms ease-in-out
- Modal/Dropdown: 250ms cubic-bezier(0.16, 1, 0.3, 1)
- Staggered list items: 50ms delay between items

## Layout & Structure

### Page Structure
- Sidebar navigation (collapsible) with task categories
- Main content area with task board/list view
- Task detail panel (slide-in from right)

### Responsive Strategy
- Desktop: Full sidebar + main content
- Tablet: Collapsed sidebar icon-only
- Mobile: Bottom navigation, full-screen views

## Features & Interactions

### Core Features
1. **Task CRUD**
   - Create task with title, description, priority, due date
   - Edit inline or in detail panel
   - Delete with confirmation
   - Mark complete/incomplete

2. **Task Organization**
   - Filter by status: All, Pending, In Progress, Completed
   - Filter by priority: Low, Medium, High
   - Sort by due date, priority, creation date

3. **Categories/Projects**
   - Create named projects/categories
   - Assign tasks to categories
   - Filter by category

### Interactions
- Checkbox: Scale down on click, checkmark animates in
- Delete: Swipe left or click icon, confirm modal slides up
- Priority badge: Color-coded pill
- Due date: Red text if overdue, orange if due today

## Component Inventory

### TaskCard
- States: default, hover (elevated shadow), completed (strikethrough, muted), dragging
- Contains: checkbox, title, priority badge, due date, category tag

### TaskForm (Modal)
- Fields: title (required), description (textarea), priority (select), due date (date picker), category (select)
- States: empty, filled, submitting, error

### Sidebar
- Logo/app name
- Navigation items with icons
- Active state: primary background tint
- Collapse button

### EmptyState
- Illustration/icon
- Friendly message
- CTA button

## Technical Approach

### Stack
- Next.js 14 (App Router)
- MongoDB with Mongoose ODM
- Tailwind CSS for styling
- React hooks for state management

### API Design
```
GET    /api/tasks          - List all tasks (with filters)
POST   /api/tasks          - Create task
GET    /api/tasks/[id]     - Get single task
PUT    /api/tasks/[id]     - Update task
DELETE /api/tasks/[id]     - Delete task

GET    /api/categories     - List categories
POST   /api/categories     - Create category
DELETE /api/categories/[id] - Delete category
```

### Data Model
```
Task {
  title: string (required)
  description: string
  status: enum ['pending', 'in-progress', 'completed']
  priority: enum ['low', 'medium', 'high']
  dueDate: Date
  category: ObjectId (ref Category)
  createdAt: Date
  updatedAt: Date
}

Category {
  name: string (required, unique)
  color: string (hex)
  createdAt: Date
}
```

### Environment Variables
```
MONGODB_URI=mongodb://localhost:27017/taskmanager
```
