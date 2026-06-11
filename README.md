# 🎨 AirSketch Arena

A real-time multiplayer drawing and guessing game inspired by Scribbl.io, featuring AI-powered hand gesture drawing using MediaPipe.

## 🚀 Features

### Multiplayer Gameplay

* Create and join private rooms
* Room invite codes
* Host-controlled game sessions
* Real-time player synchronization
* Automatic round rotation

### Drawing System

* Smooth canvas drawing
* Multiple brush colors
* Eraser tool
* Undo functionality
* Clear canvas option
* Real-time drawing synchronization

### AI Hand Tracking

* Webcam-based air drawing
* Pinch gesture to draw
* Open hand to stop drawing
* MediaPipe hand landmark tracking
* Gesture-controlled interaction

### Game Features

* Word guessing system
* Live chat
* Score tracking
* Round timers
* Leaderboard
* Winner announcements
* Rematch support

### User Experience

* Responsive design
* Animated UI using Framer Motion
* Mobile-friendly interface
* Modern gaming dashboard

---

## 🛠 Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Framer Motion
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO

### Database

* MongoDB Atlas

### Computer Vision

* Google MediaPipe Hands

### Deployment

* Vercel
* Render

---

## 📂 Project Structure

```text
client/
├── src/
├── components/
├── hooks/

server/
├── src/
├── socket/
├── game/
├── models/
```

---

## ⚡ Installation

```bash
git clone <repository-url>
cd AirSketch-Arena

npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## 🔧 Environment Variables

### Backend (.env)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
```

---

## 🧩 Challenges Solved

* WebSocket deployment issues
* MongoDB Atlas connection restrictions
* Real-time state synchronization bugs
* Username update flickering
* Room creation failures
* Hand-tracking latency optimization
* Production environment configuration
* Socket event mismatches

---

## 📚 Key Learnings

* Full Stack Development
* WebSocket Architecture
* Real-Time Systems
* Computer Vision Integration
* Cloud Deployment
* State Management
* Debugging Production Applications

---

## 📸 Preview

Add screenshots or a demo GIF here.

---

## 👨‍💻 Author

Keshav Dutt

B.Tech CSE-DS | Full Stack Developer | Data Science Enthusiast
