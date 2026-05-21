function App() {
  const [mode, setMode] = React.useState('work');
  const [timeLeft, setTimeLeft] = React.useState(25 * 60);
  const [isRunning, setIsRunning] = React.useState(false);
  const [completedPomodoros, setCompletedPomodoros] = React.useState(0);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getModeInfo = () => {
    switch (mode) {
      case 'work':
        return {
          label: '专注时间',
          color: '#ff6b6b',
          bgColor: 'rgba(255, 107, 107, 0.1)',
        };
      case 'shortBreak':
        return {
          label: '短暂休息',
          color: '#4ecdc4',
          bgColor: 'rgba(78, 205, 196, 0.1)',
        };
      case 'longBreak':
        return {
          label: '长休息',
          color: '#95e1d3',
          bgColor: 'rgba(149, 225, 211, 0.1)',
        };
      default:
        return {
          label: '专注时间',
          color: '#ff6b6b',
          bgColor: 'rgba(255, 107, 107, 0.1)',
        };
    }
  };

  const getTotalTime = () => {
    switch (mode) {
      case 'work':
        return 25 * 60;
      case 'shortBreak':
        return 5 * 60;
      case 'longBreak':
        return 15 * 60;
      default:
        return 25 * 60;
    }
  };

  const modeInfo = getModeInfo();
  const progress = (timeLeft / getTotalTime()) * 100;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // 使用纯 React 实现定时器逻辑
  React.useEffect(() => {
    let interval = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // 倒计时结束
      clearInterval(interval);
      setIsRunning(false);

      // 播放提示音
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(200);
      }

      // 自动切换到下一个模式
      if (mode === 'work') {
        const newCompletedPomodoros = completedPomodoros + 1;
        setCompletedPomodoros(newCompletedPomodoros);

        if (newCompletedPomodoros % 3 === 0) {
          setMode('longBreak');
          setTimeLeft(15 * 60);
        } else {
          setMode('shortBreak');
          setTimeLeft(5 * 60);
        }
      } else {
        setMode('work');
        setTimeLeft(25 * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, completedPomodoros]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(getTotalTime());
  };

  const handleSkip = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setMode('shortBreak');
      setTimeLeft(5 * 60);
    } else {
      setMode('work');
      setTimeLeft(25 * 60);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Pomodoro</h1>
        <p className="subtitle">保持专注，高效工作</p>
      </div>

      <div className="timer-container">
        <div className="mode-indicator" style={{ backgroundColor: modeInfo.bgColor, color: modeInfo.color }}>
          {modeInfo.label}
        </div>

        <div className="progress-ring">
          <svg width="280" height="280" className="ring-svg">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={modeInfo.color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={modeInfo.color} stopOpacity="1" />
              </linearGradient>
            </defs>
            <circle
              className="ring-background"
              cx="140"
              cy="140"
              r="120"
              strokeWidth="8"
              fill="none"
            />
            <circle
              className="ring-progress"
              cx="140"
              cy="140"
              r="120"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                stroke: 'url(#gradient)',
                transition: 'stroke-dashoffset 1s linear',
              }}
            />
          </svg>
          <div className="time-display" style={{ color: modeInfo.color }}>
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="controls">
          <button
            className="control-btn primary"
            onClick={handleStartPause}
            style={{ backgroundColor: modeInfo.color }}
          >
            {isRunning ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
            <span>{isRunning ? '暂停' : '开始'}</span>
          </button>

          <button className="control-btn secondary" onClick={handleReset}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>重置</span>
          </button>

          <button className="control-btn secondary" onClick={handleSkip}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
            <span>跳过</span>
          </button>
        </div>
      </div>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-value" style={{ color: modeInfo.color }}>
            {completedPomodoros}
          </div>
          <div className="stat-label">已完成番茄钟</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: modeInfo.color }}>
            {3 - (completedPomodoros % 3)}
          </div>
          <div className="stat-label">下个长休息</div>
        </div>
      </div>

      <div className="pomodoro-dots">
        {[1, 2, 3].map((dot) => (
          <div
            key={dot}
            className={`pomodoro-dot ${dot <= completedPomodoros % 3 || (completedPomodoros > 0 && completedPomodoros % 3 === 0) ? 'completed' : ''}`}
            style={{
              backgroundColor: dot <= completedPomodoros % 3 || (completedPomodoros > 0 && completedPomodoros % 3 === 0)
                ? modeInfo.color
                : '#e0e0e0',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
