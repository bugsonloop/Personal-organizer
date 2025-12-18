import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee } from 'lucide-react';
import Card from '../Common/Card';
import './Focus.css';

export default function Focus() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [completedSessions, setCompletedSessions] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer complete
            setIsRunning(false);
            if (mode === 'work') {
              setCompletedSessions(prev => prev + 1);
            }
            // Auto-switch modes
            if (mode === 'work') {
              setMode('break');
              setMinutes(5);
            } else {
              setMode('work');
              setMinutes(25);
            }
          } else {
            setMinutes(prev => prev - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(prev => prev - 1);
        }
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, minutes, seconds, mode]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setMinutes(25);
    } else {
      setMinutes(5);
    }
    setSeconds(0);
  };

  const switchMode = (newMode: 'work' | 'break') => {
    setMode(newMode);
    setIsRunning(false);
    setMinutes(newMode === 'work' ? 25 : 5);
    setSeconds(0);
  };

  const formatTime = () => {
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'work'
    ? ((25 * 60 - (minutes * 60 + seconds)) / (25 * 60)) * 100
    : ((5 * 60 - (minutes * 60 + seconds)) / (5 * 60)) * 100;

  return (
    <div className="focus-container">
      <div className="focus-header">
        <h2>Focus & Productivity</h2>
      </div>

      <Card className="pomodoro-card">
        <div className="mode-selector">
          <button
            className={`mode-button ${mode === 'work' ? 'active' : ''}`}
            onClick={() => switchMode('work')}
          >
            <Coffee size={20} />
            Work
          </button>
          <button
            className={`mode-button ${mode === 'break' ? 'active' : ''}`}
            onClick={() => switchMode('break')}
          >
            <Coffee size={20} />
            Break
          </button>
        </div>

        <div className="timer-circle" style={{ '--progress': progress } as any}>
          <div className="timer-display">
            <div className="timer-time">{formatTime()}</div>
            <div className="timer-mode">{mode === 'work' ? 'Focus Time' : 'Break Time'}</div>
          </div>
        </div>

        <div className="timer-controls">
          <button className="control-button reset" onClick={resetTimer}>
            <RotateCcw size={24} />
          </button>
          <button className="control-button play" onClick={toggleTimer}>
            {isRunning ? <Pause size={32} /> : <Play size={32} />}
          </button>
          <div className="control-button-spacer" />
        </div>

        <div className="sessions-count">
          <div className="sessions-label">Completed Sessions</div>
          <div className="sessions-number">{completedSessions}</div>
        </div>
      </Card>

      <div className="focus-tips">
        <Card>
          <h3>Pomodoro Technique</h3>
          <ol className="tips-list">
            <li>Work for 25 minutes with full focus</li>
            <li>Take a 5-minute break</li>
            <li>Repeat 4 times</li>
            <li>Take a longer 15-30 minute break</li>
          </ol>
        </Card>

        <Card>
          <h3>Focus Tips</h3>
          <ul className="tips-list">
            <li>Eliminate distractions before starting</li>
            <li>Keep a notepad for random thoughts</li>
            <li>Stay hydrated during breaks</li>
            <li>Stretch and move during breaks</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
