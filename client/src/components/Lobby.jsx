import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, LogIn, Plus, Wifi, WifiOff } from "lucide-react";
import { GlassPanel } from "./GlassPanel.jsx";
import { api } from "../api.js";

export function Lobby({ user, socket, socketStatus, initialCode = "", onRoom, onUserChange }) {
  const [username, setUsername] = useState(user?.username || "");
  const [code, setCode] = useState(initialCode);
  const [wordTheme, setWordTheme] = useState("all");
  const [difficulty, setDifficulty] = useState("medium");
  const [customWords, setCustomWords] = useState("");
  const [themes, setThemes] = useState([{ value: "all", label: "Random All" }]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("");

  useEffect(() => {
    setUsername(user?.username || "");
  }, [user?.username]);

  useEffect(() => {
    if (initialCode) setCode(initialCode);
  }, [initialCode]);

  useEffect(() => {
    let mounted = true;
    api("/api/ai/word-themes")
      .then((data) => {
        if (mounted && data.themes?.length) setThemes(data.themes);
      })
      .catch(() => {
        if (mounted) {
          setThemes([
            { value: "all", label: "Random All" },
            { value: "fruits", label: "Fruits" },
            { value: "animals", label: "Animals" },
            { value: "cars", label: "Car Brands" },
            { value: "car-logos", label: "Car Logos" },
            { value: "sports", label: "Sports" },
            { value: "movies", label: "Movies" },
            { value: "cartoons", label: "Cartoons and Anime" },
            { value: "brands", label: "Famous Brands" },
            { value: "food", label: "Food" },
            { value: "technology", label: "Technology" },
            { value: "games", label: "Games" },
            { value: "superheroes", label: "Superheroes" },
            { value: "nature", label: "Nature" },
            { value: "places", label: "Places" }
          ]);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  function saveName() {
    return onUserChange?.(username) || { ...user, username: username.trim() || "Guest" };
  }

  function activeProfile() {
    return saveName();
  }

  async function createRoom() {
    console.log("Create Room clicked");
    setError("");
    if (!socket?.connected) {
      setError("Socket is not connected yet. Wait for the status to turn connected, then try again.");
      return;
    }
    const profile = activeProfile();
    setLoading("create");
    console.log("Emitting room:create");
    socket.timeout(8000).emit("room:create", {
      settings: {
        wordPack: wordTheme === "custom" ? customWordPack() : [],
        wordTheme,
        difficulty
      },
      profile
    }, (err, res) => {
      setLoading("");
      if (err) {
        setError("Room creation timed out. Check the backend console for socket errors.");
        return;
      }
      if (res?.ok) {
        console.log("Room creation success:", res.room);
        console.log("Navigating to room:", res.room.code);
        onRoom(res.room);
      } else {
        setError(res?.error || "Could not create room.");
      }
    });
  }

  function joinRoom(spectator = false) {
    console.log("Join Room clicked:", code, spectator ? "spectator" : "player");
    setError("");
    if (!socket?.connected) {
      setError("Socket is not connected yet. Wait for the status to turn connected, then try again.");
      return;
    }
    if (!code.trim()) {
      setError("Enter a room code first.");
      return;
    }
    const profile = activeProfile();
    setLoading(spectator ? "spectate" : "join");
    console.log("Emitting room:join");
    socket.timeout(8000).emit("room:join", { code, spectator, profile }, (err, res) => {
      setLoading("");
      if (err) {
        setError("Join timed out. Check the room code and backend socket logs.");
        return;
      }
      if (res?.ok) {
        console.log("Room joined:", res.room);
        onRoom(res.room);
      } else {
        setError(res?.error || "Could not join room.");
      }
    });
  }

  function customWordPack() {
    return customWords
      .split(/[,\n]/)
      .map((word) => word.trim())
      .filter(Boolean)
      .slice(0, 80);
  }

  return (
    <main className="min-h-screen bg-slate-200 p-4 text-white md:p-8 ">
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-[1.1fr_.9fr]">
        <div className="md:col-span-2  border border-white/10 bg-transparent p-5 text-sm text-slate-300 backdrop-blur-xl ">
        <div className=" flex items-center justify-between border-b border-slate-300 pb-10 mb-6">
            <span className="font-bold text-gray-900 text-2xl uppercase">Game Lobby</span>
          <span className={`inline-flex items-center gap-2 capitalize ${socketStatus === "connected" ? "bg-emerald-50 text-emerald-700 rounded-full px-3 py-2 font-medium text-xs border-1 border-emerald-300" : "text-magenta"}`}>
            {socketStatus === "connected" ? <Wifi size={16} /> : <WifiOff size={16} />}
            {socketStatus}
          </span>
        </div>
          
          <div className=" mt-5">
            <label className="grid gap-2 text-sm text-slate-600 uppercase tracking-wide">
              Player Name
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pl-3.5 shadow-sm focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-900/10 ">
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onBlur={saveName}
                  placeholder="Your display name"
                  className="min-w-0 flex-1 bg-white p-3 text-black outline-none font-medium "
                />
                <button onClick={saveName} className="bg-gray-300 rounded-xl py-2 px-4 text-void transition hover:bg-slate-900 hover:text-white"><Check /></button>
              </div>
            </label>
        </div>
        </div>
        
        <GlassPanel className="p-6 rounded-2xl ">
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl text-black font-black uppercase">Create Lobby</motion.h2>
          <div className="mt-6 grid gap-4">
            
            <label className="grid gap-2 text-sm text-slate-600">
              Word theme
              <select value={wordTheme} onChange={(e) => setWordTheme(e.target.value)} className="bg-white p-3  text-black  outline-none ring-1 ring-white/10 focus:ring-blue-800">
                {themes.map((theme) => (
                  <option key={theme.value} className="bg-transparent text-black " value={theme.value}>{theme.label}</option>
                ))}
                <option className="bg-transparent" value="custom">AI Custom Theme</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm text-slate-600">
              Difficulty
              <div className="grid grid-cols-3 gap-2 bg-slate-200 px-2 py-2 rounded-xl ">
                {["easy", "medium", "hard"].map((level) => (
                  <button key={level} onClick={() => setDifficulty(level)} className={`p-3 font-bold capitalize ${difficulty === level ? "rounded-md bg-white shadow-sm shadow-slate-400 text-black" : "bg-white/5 text-slate-500 transition"}`}>
                    {level}
                  </button>
                ))}
              </div>
            </label>
            {wordTheme === "custom" && (
              <label className="grid gap-2 text-sm text-slate-300">
                Custom words
                <textarea
                  value={customWords}
                  onChange={(event) => setCustomWords(event.target.value)}
                  placeholder="Type words separated by commas or new lines"
                  className="min-h-24 bg-white/5 p-3 text-black outline-none ring-1 ring-white/10 focus:ring-blue-800"
                />
              </label>
            )}
            <button disabled={loading === "create"} onClick={createRoom} className="inline-flex items-center justify-center rounded-lg  gap-2 bg-gray-900 p-4 font-bold text-white disabled:opacity-60">
              <Plus /> {loading === "create" ? "Creating..." : "Create Room"}
            </button>
          </div>
        </GlassPanel>
        <GlassPanel className="p-6 rounded-2xl">
          <h2 className="text-3xl font-black text-black uppercase">Join Room</h2>
          <div className="mt-6 grid gap-4">
            <p className="text-gray-600 text-sm">Room Code</p>
            <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="ROOM CODE" className="bg-white/5 p-4 text-2xl font-black tracking-[.2em] text-black outline-none ring-1 ring-white/10 focus:ring-gray-500" />
            <button disabled={loading === "join"} onClick={() => joinRoom(false)} className="inline-flex items-center justify-center gap-2 bg-gray-900 p-4 font-bold text-white rounded-xl disabled:opacity-60"><LogIn /> {loading === "join" ? "Joining..." : "Join as Player"}</button>
            <button disabled={loading === "spectate"} onClick={() => joinRoom(true)} className="inline-flex items-center justify-center gap-2 border border-white/15 p-4 font-bold text-white disabled:opacity-60"><Copy /> {loading === "spectate" ? "Opening..." : "Spectate"}</button>
          </div>
          {error && <p className="mt-4 text-pink-600">{error}</p>}
        </GlassPanel>
      </div>
    </main>
  );
}
