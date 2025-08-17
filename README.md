# ✨ Advanced Todo App

A beautiful, modern, and feature-rich Todo application built with React, TypeScript, and Framer Motion.

## 🚀 Features

### Core Functionality
- ✅ **Add, Edit, Delete, and Complete** todos
- 🏷️ **Categories/Tags** for todos (Personal, Work, Urgent, Shopping, Health)
- 💾 **Persistent Storage** with localStorage
- 🔍 **Search Functionality** to filter todos
- 📊 **Progress Tracker** showing completion status
- 🎨 **Beautiful Animations** with Framer Motion

### UI/Design
- 🎨 **Clean White Background** with modern design
- 🔵 **Blue (#2563eb)** and **Black (#111)** accent colors
- 🔄 **Rounded Corners** and soft shadows
- ✨ **Smooth Animations** for all interactions
- 📱 **Responsive Design** for all devices

### Social Integration
- 🔗 **LinkedIn** and **GitHub** buttons with hover animations
- 🎯 **Professional styling** with icons from react-icons

## 🛠️ Tech Stack

- **React 19.1.1** - Latest React with hooks
- **TypeScript 5.8.3** - Type safety and better development experience
- **Vite 7.1.2** - Fast build tool and dev server
- **Framer Motion** - Smooth animations and transitions
- **React Icons** - Beautiful icon library
- **CSS3** - Modern styling with gradients and shadows

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.17.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
todo-app/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # App title and social buttons
│   │   ├── TodoInput.tsx       # Add new todos with categories
│   │   ├── TodoList.tsx        # Search and display todos
│   │   ├── TodoItem.tsx        # Individual todo with actions
│   │   └── Footer.tsx          # Progress tracker
│   ├── App.tsx                 # Main app component
│   ├── main.tsx               # React entry point
│   ├── App.css                # Component styles
│   └── index.css              # Global styles
├── public/                    # Static assets
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## 🎯 How to Use

### Adding Todos
1. Type your todo in the input field
2. Select a category from the dropdown
3. Click the "+" button or press Enter

### Managing Todos
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the edit icon, modify text, press Enter or click save
- **Delete**: Click the trash icon to remove
- **Search**: Use the search bar to filter todos

### Categories
- **Personal** - Personal tasks and goals
- **Work** - Professional and work-related tasks
- **Urgent** - High-priority items
- **Shopping** - Shopping lists and errands
- **Health** - Health and wellness tasks

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: #2563eb
- **Dark Text**: #111
- **Background**: Clean white with subtle gradients
- **Category Colors**: Each category has its own color badge

### Animations
- **Fade-in** animations for all components
- **Hover effects** on buttons and cards
- **Smooth transitions** for state changes
- **Scale animations** for interactive elements
- **Progress bar** animations

### Responsive Design
- **Mobile-first** approach
- **Flexible layout** that adapts to screen size
- **Touch-friendly** buttons and interactions
- **Optimized** for all devices

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🌟 Key Features Explained

### Persistent Storage
Todos are automatically saved to localStorage and restored when you reload the page.

### Search Functionality
Real-time search that filters todos as you type, matching against todo text.

### Progress Tracking
Visual progress bar and percentage showing completion status of all todos.

### Category System
Color-coded categories help organize and prioritize your tasks effectively.

### Smooth Animations
Framer Motion provides buttery-smooth animations for all interactions, making the app feel modern and responsive.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Framer Motion** for amazing animations
- **React Icons** for beautiful icons
- **Vite** for fast development experience
- **TypeScript** for type safety

---

**Built with ❤️ using React, TypeScript, and Framer Motion**
