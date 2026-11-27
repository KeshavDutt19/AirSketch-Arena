<<<<<<< HEAD
<img width="1857" height="958" alt="image" src="https://github.com/user-attachments/assets/68f7a80d-c672-49b8-b18a-eb12d6ce6fb5" />
<img width="1859" height="960" alt="image" src="https://github.com/user-attachments/assets/4f2e5511-8997-4c95-a9f8-203399390749" />
<img width="1843" height="963" alt="image" src="https://github.com/user-attachments/assets/bd12f5cf-8721-4fdf-a9ca-24696e1dd10a" />
<img width="1853" height="959" alt="image" src="https://github.com/user-attachments/assets/3842badc-4245-4a52-b0d0-3d1d7321c248" />
<img width="1855" height="958" alt="image" src="https://github.com/user-attachments/assets/3c7cd701-c749-4d9b-aeb2-18b716717043" />
<img width="1859" height="956" alt="image" src="https://github.com/user-attachments/assets/bc136b98-c34f-4fc0-bdfe-5dc32b7c45c9" />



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

