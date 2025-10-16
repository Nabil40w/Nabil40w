// src/App.jsx
import React, { useState, useEffect } from 'react';
import { open } from '@tauri-apps/api/dialog';
import { readDir } from '@tauri-apps/api/fs';
import './App.css';

export default function App() {
  const [showStart, setShowStart] = useState(false);
  const [time, setTime] = useState(new Date());
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const openFolder = async () => {
    const selected = await open({
      directory: true,
      multiple: false
    });

    if (selected) {
      const entries = await readDir(selected);
      setFiles(entries);
      alert(`تم فتح المجلد:\n${selected}\n\nعدد العناصر: ${entries.length}`);
    }
  };

  return (
    <div className="desktop">
      <div className="desktop-wallpaper"></div>

      <div className="desktop-icons">
        <div className="desktop-icon" onClick={openFolder}>
          <div className="icon">📁</div>
          <div className="label">مستكشف الملفات</div>
        </div>
        <div className="desktop-icon" onClick={() => alert('سيتم تنفيذ المفكرة لاحقًا')}>
          <div className="icon">📝</div>
          <div className="label">المفكرة</div>
        </div>
      </div>

      {showStart && (
        <div className="start-menu" onClick={() => setShowStart(false)}>
          <div className="start-menu-content" onClick={(e) => e.stopPropagation()}>
            <h3>قائمة ابدأ</h3>
            <p>مرحباً بك في تطبيق Windows 11 الحقيقي!</p>
          </div>
        </div>
      )}

      <div className="taskbar">
        <button className="start-button" onClick={() => setShowStart(!showStart)}>
          ابدأ
        </button>
        <div className="taskbar-right">
          {time.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}