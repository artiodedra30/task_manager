# Task Manager Application

A task management application built with Next.js, TypeScript, Material-UI, and Firebase. Organize your projects and tasks efficiently with a beautiful, intuitive interface.

## ✨ Features

### Authentication
- 🔐 Secure user registration and login with Firebase Authentication
- 🔄 Persistent authentication state using Zustand with localStorage
- 🛡️ Protected routes with automatic redirects
- 🚪 Session management and logout functionality

### Project Management
- 📁 Create, read, update, and delete projects
- 📝 Add project names and descriptions
- 📊 View project statistics and task counts
- 🗂️ Organize tasks within projects

### Task Management
- ✅ Create, edit, and delete tasks
- 🎯 Three status levels: Todo, In Progress, Done
- 📅 Optional due dates for tasks

### User Experience
- 🎨 Modern, clean Material-UI design
- 📱 Fully responsive (mobile, tablet, desktop)

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **UI Library:** Material-UI (MUI) v5
- **State Management:** Zustand with persist middleware
- **Forms:** React Hook Form
- **Styling:** Material-UI styled components

### Backend
- **Database:** Firebase Firestore
- **Authentication:** Firebase Auth
- **API Routes:** Next.js API Routes


## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <https://github.com/artiodedra30/TaskManager>
cd task-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000] in your browser.
