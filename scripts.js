/**
 * scripts.js
 * Cleaned up DOM access logic with English documentation.
 */

/**
 * Toggles the visibility of a collapsible section.
 * @param {string} boxId - ID of the content container.
 * @param {string} iconId - ID of the chevron/icon element.
 */
function toggleSection(boxId, iconId) {
  const box = document.getElementById(boxId);
  const icon = document.getElementById(iconId);

  if (box && icon) {
    const isOpen = box.classList.contains("open");

    if (isOpen) {
      box.classList.remove("open");
      icon.classList.remove("rotate-180");
    } else {
      box.classList.add("open");
      icon.classList.add("rotate-180");
    }
  }
}

/**
 * VIDEO SYSTEM - GLOBAL SCOPE
 * ย้ายออกมาจาก DOMContentLoaded เพื่อให้ปุ่ม HTML เรียกใช้งานได้
 */
const video = document.getElementById('main-video-player');
const embedPlayer = document.getElementById('embed-player');
const playIcon = document.getElementById('play-icon');
const progressBar = document.getElementById('video-progress');
const timeDisplay = document.getElementById('video-time');
const timelineTimestamp = document.getElementById('timeline-timestamp');
const timelineTrack = document.getElementById('timeline-track');
const renderIndicator = document.getElementById('render-indicator');
const videoControls = document.getElementById('video-controls');
const timelineSection = document.getElementById('timeline-section');

function formatTime(seconds) {
	if (isNaN(seconds) || seconds === Infinity) return "00:00";
	const mins = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateVideoUI() {
	if (!video || !progressBar || !timeDisplay || !timelineTimestamp) return;
	if (!video.duration || isNaN(video.duration)) {
		progressBar.style.width = "0%";
		timeDisplay.innerText = "00:00 / 00:00";
		timelineTimestamp.innerText = "00:00:00:00";
		return;
	}
	const percent = (video.currentTime / video.duration) * 100;
	progressBar.style.width = `${percent}%`;
	
	const current = formatTime(video.currentTime);
	const total = formatTime(video.duration);
	timeDisplay.innerText = `${current} / ${total}`;
	
	// Frame calculation simulation (30fps)
	const frames = Math.floor((video.currentTime % 1) * 30);
	timelineTimestamp.innerText = `00:${current}:${frames.toString().padStart(2, '0')}`;
}

if (video) {
	video.addEventListener('timeupdate', updateVideoUI);
	video.addEventListener('loadedmetadata', updateVideoUI);
	video.addEventListener('ended', stopVideo);
}

if (timelineTrack && video) {
	timelineTrack.addEventListener('click', (e) => {
		if (!video.duration || isNaN(video.duration)) return;
		const rect = timelineTrack.getBoundingClientRect();
		const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
		video.currentTime = ratio * video.duration;
		updateVideoUI();
	});
}

function setSource(src, type) {
	if (type === 'direct') {
		video.classList.remove('hidden');
		embedPlayer.classList.add('hidden');
		videoControls.classList.remove('hidden');
		timelineSection.style.opacity = '1';
		timelineSection.style.pointerEvents = 'auto';
		video.src = src;
		video.load();
		stopVideo();
	} else if (type === 'embed') {
		video.classList.add('hidden');
		embedPlayer.classList.remove('hidden');
		videoControls.classList.add('hidden');
		timelineSection.style.opacity = '0.3';
		timelineSection.style.pointerEvents = 'none';
		embedPlayer.src = src;
		timeDisplay.innerText = "LIVE / STREAM";
		timelineTimestamp.innerText = "EXTERNAL_SOURCE";
		renderIndicator.classList.remove('bg-blue-500/20');
		renderIndicator.classList.add('bg-red-500', 'animate-pulse');
	} 
}

function toggleVideoPlay() {
	if (video.paused) {
		video.play();
		playIcon.className = "fas fa-pause text-xs";
		renderIndicator.classList.remove('bg-blue-500/20');
		renderIndicator.classList.add('bg-blue-500', 'animate-pulse');
	} else {
		video.pause();
		playIcon.className = "fas fa-play text-xs";
		renderIndicator.classList.add('bg-blue-500/20');
		renderIndicator.classList.remove('bg-blue-500', 'animate-pulse');
	} 
}

function stopVideo() {
	video.pause();
	video.currentTime = 0;
	playIcon.className = "fas fa-play text-xs";
	renderIndicator.classList.add('bg-blue-500/20');
	renderIndicator.classList.remove('bg-blue-500', 'animate-pulse', 'bg-red-500');
	updateVideoUI();
}

function rewindVideo() {
	video.currentTime = Math.max(0, video.currentTime - 5);
}
		
/**
 * Handles sending messages in the simulated chat interface.
 */
function sendMessage() {
  const input = document.getElementById("chat-input");
  const container = document.getElementById("message-container");

  if (input && container && input.value.trim() !== "") {
    const msg = document.createElement("div");
    msg.className = "flex gap-3";

    const sender = document.createElement("span");
    sender.className = "text-green-500";
    sender.textContent = "YOU:";

    const body = document.createElement("span");
    body.className = "text-gray-300";
    body.textContent = input.value.trim();

    msg.appendChild(sender);
    msg.appendChild(body);
    container.appendChild(msg);
    input.value = "";
    container.scrollTop = container.scrollHeight;
  }
}


/**
 * SECURITY MODAL SYSTEM
 */
function openSecurityPrompt() {
  const modal = document.getElementById("security-modal");
  const main = document.getElementById("main-interface");
  if (modal && main) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    main.classList.add("blur-sm");
  }
}

function closeSecurityModal() {
  const modal = document.getElementById("security-modal");
  const main = document.getElementById("main-interface");
  if (modal && main) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    main.classList.remove("blur-sm");
  }
}

function revealHiddenContent() {
  closeSecurityModal();
  const contentModal = document.getElementById("hidden-links-modal");
  const main = document.getElementById("main-interface");
  if (contentModal && main) {
    contentModal.classList.remove("hidden");
    contentModal.classList.add("flex");
    main.classList.add("blur-md");
  }
}

function closeHiddenContent() {
  const contentModal = document.getElementById("hidden-links-modal");
  const main = document.getElementById("main-interface");
  if (contentModal && main) {
    contentModal.classList.add("hidden");
    contentModal.classList.remove("flex");
    main.classList.remove("blur-md");
  }
}

// Support Enter key for the chat input outside DOMContentLoaded to ensure availability
const chatInput = document.getElementById("chat-input");
if (chatInput) {
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

// --- INITIALIZE ON DOM LOAD ---
document.addEventListener("DOMContentLoaded", () => {
  // --- SELECT DOM ELEMENTS ---
  const bootScreen = document.getElementById("boot-screen");
  const mainInterface = document.getElementById("main-interface");
  const btnInitialize = document.getElementById("btn-initialize");
  const btnDisconnect = document.getElementById("btn-disconnect");
  const bootLogs = document.getElementById("boot-logs");
  const navLinks = document.querySelectorAll(".nav-link[data-target]");
  const sections = document.querySelectorAll(".content-section");
  const viewTitle = document.getElementById("view-title");
  const input = document.getElementById("command-input");
  const outputLog = document.getElementById("output-log");
  const screen = document.getElementById("terminal-screen");
  const homeSection = document.getElementById("home-section");

  // --- CONFIGURATION ---
  const VALID_SECTIONS = Array.from(navLinks).map((l) => l.getAttribute("data-target"));
  const commandHistory = [];
  let historyIndex = -1;
  let isBootTransitioning = false;

  const logSequences = [
    "LOADER: [OK] System image found",
    "KERNEL: Loading drivers...",
    "NETWORK: Handshake with 127.0.0.1",
    "SECURITY: RSA 4096-bit verified",
    "UI: Pre-rendering glass panels...",
    "READY: Waiting for user signal",
    'INFO: PRESS "INITIALIZE SESSION" OR HIT [ENTER]',
  ];

  const COMMANDS = {
    help: "Available commands: [about, cd <section>, clear, contact, ls, mcu, projects, skills, status]\nTip: Use Up/Down arrows for command history.",
    ls: `Sections: ${VALID_SECTIONS.join(", ")}`,
    about: "Identity: Amateur Developer / Editor / DIY Maker\nFocus: Building practical tools, ESP32/MCU gadgets & creative DIY projects.\nLocation: TH, South East Asia",
    mcu: "Hardware & DIY Lab:\n> Platform: ESP32 & Microcontrollers (MCU)\n> Interests: IoT, Sensors, Custom Gadgets & Practical DIY Prototyping",
    projects: "Executing search...\n> 01 / VideoToolPro (Video Downloader & Merger)\n> 02 / Disk-Activity-Monitor (Windows Disk & Threat Monitor)\n> 03 / Freelance_tools (Full-Stack Finance, Docs & Tax System)\n> 04 / ELECTRONICS-CALCULATOR-SYSTEM (Python Electronics Calculator)\n> 05 / m4rtkl-os (Cyber-Terminal Portfolio OS)",
    skills: "Coding: JavaScript, Python, C++, Rust, HTML, CSS\nEditing: Premiere Pro, After Effects, CapCut, DaVinci Resolve\nHardware/DIY: ESP32, MCU, Sensors & DIY Prototyping",
    contact: "Email: m4rtkl2000@proton.me\nGitHub: github.com/m4rtkl2000-art\nX: x.com/M4RTK_",
    status: "System: Operational\nUptime: 10,432 hours\nLatency: 24ms",
  };

  // --- GLOBAL EVENT PREVENTION ---
  // Prevents dragging of non-input elements to maintain UI aesthetics
  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
    }
  }, false);

  // --- CORE FUNCTIONS ---

  /**
   * Simulates a system boot sequence by printing logs sequentially.
   */
  function startBootAnimation() {
    if (!bootLogs) return;
    bootLogs.innerHTML = "";
    let i = 0;
    const interval = setInterval(() => {
      if (i >= logSequences.length) {
        clearInterval(interval);
        return;
      }
      const log = document.createElement("div");
      log.innerText = `> ${logSequences[i]}`;
      bootLogs.appendChild(log);
      i++;
    }, 400);
  }

  /**
   * Switches the active content section and optionally syncs the URL hash.
   * @param {string} target - Section name (e.g. 'home', 'repository').
   * @param {boolean} updateHash - Whether to update window.location.hash.
   */
  function switchSection(target, updateHash = true) {
    if (!VALID_SECTIONS.includes(target)) return false;

    navLinks.forEach((l) => {
      l.classList.toggle("active", l.getAttribute("data-target") === target);
    });

    sections.forEach((s) => s.classList.remove("active"));
    const targetSection = document.getElementById(`${target}-section`);
    if (targetSection) targetSection.classList.add("active");

    if (viewTitle) viewTitle.innerText = `PATH: //M4RTKL_OS/${target.toUpperCase()}`;

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    return true;
  }

  /**
   * Processes terminal commands and displays results.
   * @param {string} rawCmd - The command entered by the user.
   */
  function execute(rawCmd) {
    if (!outputLog) return;
    const cmd = rawCmd.trim().toLowerCase();

    const echo = document.createElement("div");
    const promptSpan = document.createElement("span");
    promptSpan.className = "terminal-text font-bold";
    promptSpan.textContent = "root@m4rtkl:~# ";
    echo.appendChild(promptSpan);
    echo.appendChild(document.createTextNode(rawCmd));
    outputLog.appendChild(echo);

    const response = document.createElement("div");
    response.className = "mb-3 pl-4 border-l border-white/10 text-gray-400 italic";

    if (cmd === "clear") {
      outputLog.innerHTML = "";
    } else if (cmd.startsWith("cd ") || cmd.startsWith("open ")) {
      const target = cmd.split(/\s+/)[1];
      if (switchSection(target)) {
        response.textContent = `Navigating to //M4RTKL_OS/${target.toUpperCase()}...`;
      } else {
        const err = document.createElement("span");
        err.className = "text-red-500";
        err.textContent = `Section not found: ${target || ""} (try 'ls')`;
        response.appendChild(err);
      }
      outputLog.appendChild(response);
    } else if (COMMANDS[cmd]) {
      response.innerText = COMMANDS[cmd];
      outputLog.appendChild(response);
    } else if (cmd !== "") {
      const err = document.createElement("span");
      err.className = "text-red-500";
      err.textContent = `Unknown command: ${cmd}`;
      response.appendChild(err);
      outputLog.appendChild(response);
    }

    // Auto-scroll to the bottom of the terminal screen
    const container = screen ? screen.parentElement : null;
    if (container) container.scrollTop = container.scrollHeight;
  }

  /**
   * Updates system statistics (CPU/Memory) with simulated values.
   */
  function updateStats() {
    const cpuText = document.getElementById("cpu-text");
    const cpuBar = document.getElementById("cpu-bar");
    const memText = document.getElementById("mem-text");
    const memBar = document.getElementById("mem-bar");

    if (cpuText && cpuBar) {
      const cpuVal = Math.floor(Math.random() * (65 - 12) + 12);
      cpuText.innerText = `${cpuVal}%`;
      cpuBar.style.width = `${cpuVal}%`;
      cpuBar.className = cpuVal > 60
        ? "bg-red-500 h-full transition-all duration-500"
        : "bg-green-500 h-full transition-all duration-500";
    }

    if (memText && memBar) {
      const baseMem = 4.2;
      const fluctuation = Math.random() * 14;
      const memUsed = (baseMem + fluctuation).toFixed(1);
      const memPercent = Math.min(100, (parseFloat(memUsed) / 64) * 100).toFixed(0);
      memText.innerText = `${memUsed}GB / 64GB`;
      memBar.style.width = `${memPercent}%`;
    }
  }

  // --- INTERFACE EVENT LISTENERS ---

  function initializeSession() {
    if (!bootScreen || !mainInterface || isBootTransitioning) return;
    isBootTransitioning = true;
    bootScreen.classList.add("glitch-active");
    setTimeout(() => {
      bootScreen.style.opacity = "0";
      bootScreen.style.transform = "scale(1.1)";
      setTimeout(() => {
        bootScreen.style.display = "none";
        bootScreen.classList.remove("glitch-active");
        mainInterface.style.display = "block";
        setTimeout(() => (mainInterface.style.opacity = "1"), 50);
        isBootTransitioning = false;
        if (homeSection && homeSection.classList.contains("active") && input) {
          input.focus();
        }
      }, 800);
    }, 600);
  }

  if (btnInitialize) {
    btnInitialize.addEventListener("click", initializeSession);
  }

  // Allow pressing Enter on the boot screen to initialize session
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Enter" &&
      bootScreen &&
      bootScreen.style.display !== "none" &&
      !isBootTransitioning
    ) {
      initializeSession();
    }
  });

  if (btnDisconnect) {
    btnDisconnect.addEventListener("click", () => {
      document.body.classList.add("glitch-active");
      mainInterface.style.opacity = "0";
      setTimeout(() => {
        document.body.classList.remove("glitch-active");
        mainInterface.style.display = "none";
        bootScreen.style.display = "flex";
        bootScreen.style.opacity = "1";
        bootScreen.style.transform = "scale(1)";
        startBootAnimation();
      }, 800);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const target = link.getAttribute("data-target");
      switchSection(target);
    });
  });

  // Sync section when URL hash changes (e.g. browser back/forward)
  window.addEventListener("hashchange", () => {
    const hashTarget = window.location.hash.replace("#", "").toLowerCase();
    if (VALID_SECTIONS.includes(hashTarget)) {
      switchSection(hashTarget, false);
    }
  });

  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const val = input.value.trim();
        if (val !== "") {
          commandHistory.push(val);
          historyIndex = commandHistory.length;
        }
        execute(val);
        input.value = "";
      } else if (e.key === "ArrowUp") {
        if (commandHistory.length > 0 && historyIndex > 0) {
          e.preventDefault();
          historyIndex--;
          input.value = commandHistory[historyIndex];
        }
      } else if (e.key === "ArrowDown") {
        if (commandHistory.length > 0) {
          e.preventDefault();
          if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
          } else {
            historyIndex = commandHistory.length;
            input.value = "";
          }
        }
      }
    });
  }

  // Focus terminal input only when clicking inside the Home terminal area
  if (homeSection && input) {
    homeSection.addEventListener("click", (e) => {
      const tag = e.target.tagName;
      if (tag !== "A" && tag !== "BUTTON" && tag !== "INPUT" && tag !== "TEXTAREA") {
        input.focus();
      }
    });
  }

  // --- STARTUP PROCESSES ---
  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  if (VALID_SECTIONS.includes(initialHash)) {
    switchSection(initialHash, false);
  }
  startBootAnimation();
  updateStats();
  setInterval(updateStats, 2000);
});