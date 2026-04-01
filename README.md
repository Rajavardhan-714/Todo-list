# TaskFlow — Modern To-Do List Application

A sleek, modern To-Do List application built with vanilla JavaScript, featuring a beautiful glassmorphism design with animated background elements. Stay organized and productive with an intuitive interface for managing your daily tasks.

![TaskFlow](https://img.shields.io/badge/TaskFlow-Modern%20Todo%20App-7c5dfa)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- **Modern Glassmorphism UI** - Beautiful frosted glass effect with smooth animations
- **Animated Background** - Dynamic floating blob animations for visual appeal
- **Task Management** - Add, complete, and delete tasks with ease
- **Filter System** - View all tasks, only active tasks, or completed tasks
- **Local Storage** - Your tasks are automatically saved and persist across sessions
- **Task Counter** - Real-time display of active and total tasks
- **Clear Completed** - One-click removal of all completed tasks
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Smooth Animations** - Elegant slide-in/slide-out effects for task interactions
- **Accessibility** - ARIA labels for screen reader support

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No additional dependencies or build tools required!

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Rajavardhan-714/Todo-list.git
```

2. Navigate to the project directory:
```bash
cd Todo-list
```

3. Open the application:
   - Simply open `Todo list/index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000

     # Using Node.js (http-server)
     npx http-server
     ```
   - Then navigate to `http://localhost:8000/Todo%20list/` in your browser

## 📖 How to Use

1. **Add a Task**: Type your task in the input field and click the `+` button or press Enter
2. **Complete a Task**: Click the checkbox next to a task to mark it as completed
3. **Delete a Task**: Hover over a task and click the `×` button to remove it
4. **Filter Tasks**: Use the filter buttons to view:
   - **All** - Display all tasks
   - **Active** - Show only uncompleted tasks
   - **Completed** - Show only completed tasks
5. **Clear Completed**: Click "Clear completed" at the bottom to remove all finished tasks

## 🏗️ Project Structure

```
Todo-list/
├── Todo list/
│   ├── index.html      # Main HTML structure
│   ├── style.css       # Styles with glassmorphism design
│   └── script.js       # JavaScript logic and functionality
└── README.md           # Project documentation
```

## 🎨 Design Features

### Color Palette
- **Background Gradient**: Deep purple to dark blue (`#0f0c29` → `#302b63` → `#24243e`)
- **Accent Color**: Vibrant purple (`#7c5dfa`)
- **Glassmorphism**: Semi-transparent white overlays with backdrop blur
- **Animated Blobs**: Purple, pink, and cyan floating elements

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 400, 500, 600, 700

## 💻 Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with:
  - CSS Variables for theming
  - Flexbox for layouts
  - Keyframe animations
  - Glassmorphism effects
  - Backdrop filters
- **Vanilla JavaScript** - Pure JS with:
  - DOM manipulation
  - Event handling
  - LocalStorage API
  - ES6+ features

## 🔧 Technical Implementation

### Data Persistence
Tasks are stored in the browser's localStorage under the key `taskflow-tasks`, allowing data to persist across sessions.

### State Management
The application maintains a simple state object containing:
- `tasks`: Array of task objects with `id`, `text`, and `completed` properties
- `currentFilter`: Active filter state (`all`, `active`, or `completed`)

### Key Functions
- `addTask(text)` - Creates and adds a new task
- `toggleTask(id)` - Toggles task completion status
- `deleteTask(id, element)` - Removes a task with animation
- `clearCompleted()` - Removes all completed tasks
- `render()` - Updates the UI based on current state and filter
- `saveTasks()` - Persists tasks to localStorage

## 🌐 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

**Note**: The glassmorphism effect requires backdrop-filter support, which is available in all modern browsers.

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Rajavardhan-714**

- GitHub: [@Rajavardhan-714](https://github.com/Rajavardhan-714)

## 🙏 Acknowledgments

- Font: [Inter](https://fonts.google.com/specimen/Inter) by Google Fonts
- Inspired by modern glassmorphism design trends
- Icons: SVG graphics for clean, scalable UI elements

## 📸 Screenshots

### Main Interface
The application features a centered glassmorphic container with:
- Gradient title "TaskFlow"
- Task input field with add button
- Filter buttons (All/Active/Completed)
- Task list with checkboxes and delete buttons
- Footer with task count and clear completed button

### Empty State
When no tasks match the current filter, a friendly empty state is displayed with an icon and helpful message.

---

**Made with ❤️ by Rajavardhan-714**

*Stay organized. Stay productive.*
