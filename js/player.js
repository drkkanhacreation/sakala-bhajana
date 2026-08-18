(() => {
  "use strict";

  /* ============================================================
     DOM REFS
     ============================================================ */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const musicSystem = $("#music-system");
  const lcdContent = $("#lcd-content");
  const tunerNeedle = $("#tuner-needle");
  const reelLeft = $("#reel-left");
  const reelRight = $("#reel-right");
  const audioTrack = $("#audio-track");

  const btnPower = $("#btn-power");
  const btnTvPower = $("#btn-tv-power");
  const retroTvContainer = $("#retro-tv-container");
  const btnEject = $("#btn-eject");
  const btnPlay = $("#btn-play");
  const btnRew = $("#btn-rew");
  const btnFf = $("#btn-ff");
  const btnRepeat = $("#btn-repeat");
  const btnMute = $("#btn-mute");

  const repeatLabel = $("#repeat-label");
  const volumeSlider = $("#volume-slider");
  const volPercentage = $("#vol-percentage");
  const volDialNeedle = $("#vol-dial-needle");
  const progressSlider = $("#progress-slider");

  const aboutModal = $("#about-modal");
  const btnModalClose = $("#btn-modal-close");

  const playlistModal = $("#playlist-modal");
  const btnPlaylistClose = $("#btn-playlist-close");
  const logbookSearchInput = $("#logbook-search-input");
  const logbookSearchClear = $("#logbook-search-clear");
  const logbookCategoryPills = $("#logbook-category-pills");
  const logbookSongList = $("#logbook-song-list");
  const logbookTotalTracks = $("#logbook-total-tracks");

  const btnMakeTape = $("#btn-make-tape");
  const mixtapeModal = $("#mixtape-modal");
  const btnMixtapeClose = $("#btn-mixtape-close");

  const cassetteCategories = $("#cassette-categories");
  const cassetteList = $("#cassette-list");

  // Top Nav selectors
  const navPlaylist = $("#nav-playlist");
  const navAmbience = $("#nav-ambience");
  const navRain = $("#nav-rain");
  const navFx = $("#nav-fx");
  const navFullscreen = $("#nav-fullscreen");
  const navKeyboard = $("#nav-keyboard");
  const navAbout = $("#nav-about");
  const audioRain = $("#audio-rain");

  /* ============================================================
     STATE
     ============================================================ */
  const state = {
    power: false,
    tvPower: true,
    isPlaying: false,
    currentFreq: "104.7",
    currentGlobalIndex: 60,
    volume: 75,
    isMuted: false,
    repeat: "off",
    tapeCounter: 42,
    isDrawerOpen: false,
    activeDrawerTab: "104.7",
    asmrOn: false,
    rainOn: false,
    fxOn: true,
    isSeeking: false,
    seekDirection: 0,
  };

  let ytPlayer = null;
  let playbackTimer = null;
  let skipTimeout = null;
  let lastEndedTime = 0;

  function initYTPlayer() {
    if (window.ytPlayer) return;
    const initialVid = (SONGS && SONGS.length > 0) ? (SONGS[0].videoId || SONGS[0].youtubeId) : 'fgDIQvQW7XE';
    ytPlayer = new YT.Player('yt-player', {
      height: '100%',
      width: '100%',
      videoId: initialVid,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        enablejsapi: 1,
        origin: window.location.origin,
        playsinline: 1
      },
      events: {
        'onReady': () => {
          if (ytPlayer && typeof ytPlayer.setVolume === "function") {
            ytPlayer.setVolume(state.volume);
          }
        },
        'onError': (e) => {
          console.error("YouTube Player Error Code:", e.data);
          // 2: invalid parameter, 5: html5 player error, 100: video not found/deleted, 101/150: embedding restricted, 153: referer missing
          if (e.data === 101 || e.data === 150 || e.data === 153 || e.data === 2 || e.data === 5 || e.data === 100) {
            updateLcdDisplay(`
              <div class="lcd-line lcd-title font-retro" style="color: #ff3b30; text-align:center; animation: textFlicker 0.1s infinite alternate;">UNAVAILABLE TRACK</div>
              <div class="lcd-line lcd-artist" style="font-size:9px; color:#ffaaaa;">Auto-skipping to next song...</div>
            `);
            if (skipTimeout) clearTimeout(skipTimeout);
            skipTimeout = setTimeout(() => {
              nextTrack();
            }, 1200);
          }
        },
        'onStateChange': (e) => {
          if (!state.power) return;
          if (e.data === YT.PlayerState.PLAYING) {
            setPlaying(true);
            updateAsmrVolumes();
            updateLcdDisplay();
          } else if (e.data === YT.PlayerState.PAUSED) {
            setPlaying(false);
          } else if (e.data === YT.PlayerState.ENDED) {
            const now = Date.now();
            if (now - lastEndedTime < 1500) return;
            lastEndedTime = now;
            if (state.repeat === "one") {
              ytPlayer.seekTo(0);
              ytPlayer.playVideo();
            } else {
              nextTrack();
            }
          } else if (e.data === YT.PlayerState.BUFFERING) {
            updateLcdDisplay();
          }
        }
      }
    });
    window.ytPlayer = ytPlayer;
  }

  let ytRainPlayer = null;
  let rainFadeInterval = null;
  const TARGET_RAIN_VOLUME = 12;

  function initYTRainPlayer() {
    if (ytRainPlayer) return;

    ytRainPlayer = new YT.Player("yt-rain-player", {
      height: "1",
      width: "1",
      videoId: "q76bMs-NwRk",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        playlist: "q76bMs-NwRk",
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        'onReady': (e) => {
          if (ytRainPlayer && typeof ytRainPlayer.setVolume === "function") {
            ytRainPlayer.setVolume(0);
          }
          if (state.rainOn) {
            if (ytRainPlayer && typeof ytRainPlayer.playVideo === "function") {
              ytRainPlayer.playVideo();
              fadeRainIn();
            }
          }
        },
        'onStateChange': (e) => {
          if (e.data === YT.PlayerState.ENDED) {
            if (ytRainPlayer && typeof ytRainPlayer.seekTo === "function") {
              ytRainPlayer.seekTo(0);
              ytRainPlayer.playVideo();
            }
          }
        }
      }
    });
    window.ytRainPlayer = ytRainPlayer;
  }

  function fadeRainIn() {
    if (rainFadeInterval) clearInterval(rainFadeInterval);
    if (!ytRainPlayer || typeof ytRainPlayer.setVolume !== "function") return;

    let curVol = 0;
    ytRainPlayer.setVolume(curVol);

    rainFadeInterval = setInterval(() => {
      curVol += 1;
      if (curVol >= TARGET_RAIN_VOLUME) {
        curVol = TARGET_RAIN_VOLUME;
        clearInterval(rainFadeInterval);
        rainFadeInterval = null;
      }
      if (ytRainPlayer && typeof ytRainPlayer.setVolume === "function") {
        ytRainPlayer.setVolume(curVol);
      }
    }, 100);
  }

  function fadeRainOut() {
    if (rainFadeInterval) clearInterval(rainFadeInterval);
    if (!ytRainPlayer || typeof ytRainPlayer.setVolume !== "function") return;

    let curVol = typeof ytRainPlayer.getVolume === "function" ? ytRainPlayer.getVolume() : TARGET_RAIN_VOLUME;

    rainFadeInterval = setInterval(() => {
      curVol -= 1;
      if (curVol <= 0) {
        curVol = 0;
        clearInterval(rainFadeInterval);
        rainFadeInterval = null;
        if (ytRainPlayer && typeof ytRainPlayer.pauseVideo === "function") {
          ytRainPlayer.pauseVideo();
        }
      } else if (ytRainPlayer && typeof ytRainPlayer.setVolume === "function") {
        ytRainPlayer.setVolume(curVol);
      }
    }, 100);
  }

  let ytAsmrPlayer = null;
  let asmrFadeInterval = null;
  const TARGET_ASMR_VOLUME = 10;

  function initYTAsmrPlayer() {
    if (ytAsmrPlayer) return;

    ytAsmrPlayer = new YT.Player("yt-asmr-player", {
      height: "200",
      width: "200",
      videoId: "NOiO9WTr9xE",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        playlist: "NOiO9WTr9xE",
        start: 1095,
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        'onReady': (e) => {
          if (ytAsmrPlayer && typeof ytAsmrPlayer.setVolume === "function") {
            ytAsmrPlayer.setVolume(0);
          }
          if (state.asmrOn) {
            if (ytAsmrPlayer && typeof ytAsmrPlayer.playVideo === "function") {
              ytAsmrPlayer.playVideo();
              fadeAsmrIn();
            }
          }
        },
        'onStateChange': (e) => {
          if (e.data === YT.PlayerState.ENDED) {
            if (ytAsmrPlayer && typeof ytAsmrPlayer.seekTo === "function") {
              ytAsmrPlayer.seekTo(1095);
              ytAsmrPlayer.playVideo();
            }
          }
        }
      }
    });
    window.ytAsmrPlayer = ytAsmrPlayer;
  }

  function fadeAsmrIn() {
    if (asmrFadeInterval) clearInterval(asmrFadeInterval);
    if (!ytAsmrPlayer || typeof ytAsmrPlayer.setVolume !== "function") return;

    let curVol = 0;
    ytAsmrPlayer.setVolume(curVol);

    asmrFadeInterval = setInterval(() => {
      curVol += 1;
      if (curVol >= TARGET_ASMR_VOLUME) {
        curVol = TARGET_ASMR_VOLUME;
        clearInterval(asmrFadeInterval);
        asmrFadeInterval = null;
      }
      if (ytAsmrPlayer && typeof ytAsmrPlayer.setVolume === "function") {
        ytAsmrPlayer.setVolume(curVol);
      }
    }, 100);
  }

  function fadeAsmrOut() {
    if (asmrFadeInterval) clearInterval(asmrFadeInterval);
    if (!ytAsmrPlayer || typeof ytAsmrPlayer.setVolume !== "function") return;

    let curVol = typeof ytAsmrPlayer.getVolume === "function" ? ytAsmrPlayer.getVolume() : TARGET_ASMR_VOLUME;

    asmrFadeInterval = setInterval(() => {
      curVol -= 1;
      if (curVol <= 0) {
        curVol = 0;
        clearInterval(asmrFadeInterval);
        asmrFadeInterval = null;
        if (ytAsmrPlayer && typeof ytAsmrPlayer.pauseVideo === "function") {
          ytAsmrPlayer.pauseVideo();
        }
      } else if (ytAsmrPlayer && typeof ytAsmrPlayer.setVolume === "function") {
        ytAsmrPlayer.setVolume(curVol);
      }
    }, 100);
  }

  window.state = state;
  window.initYTPlayer = initYTPlayer;
  window.initYTRainPlayer = initYTRainPlayer;
  window.initYTAsmrPlayer = initYTAsmrPlayer;
  window.playSong = playSong;
  window.toggleDrawer = toggleDrawer;
  window.toggleTvPower = toggleTvPower;

  window.onYouTubeIframeAPIReady = function() {
    initYTPlayer();
    initYTRainPlayer();
    initYTAsmrPlayer();
  };

  if (window.YT && window.YT.Player) {
    initYTPlayer();
    initYTRainPlayer();
    initYTAsmrPlayer();
  }

  function startPlaybackTimer() {
    if (playbackTimer) clearInterval(playbackTimer);
    playbackTimer = setInterval(() => {
      if (!state.power || !state.isPlaying) {
        stopPlaybackTimer();
        return;
      }
      if (ytPlayer && typeof ytPlayer.getCurrentTime === "function" && typeof ytPlayer.getDuration === "function") {
        const current = ytPlayer.getCurrentTime() || 0;
        const duration = ytPlayer.getDuration() || 1;
        const ratio = duration > 0 ? (current / duration) : 0;
        progressSlider.value = ratio * 100;
        
        state.tapeCounter = Math.floor(current / 3) + (state.currentSongIndex * 85);
        updateLcdDisplay();
      }
    }, 1000);
  }

  function stopPlaybackTimer() {
    if (playbackTimer) {
      clearInterval(playbackTimer);
      playbackTimer = null;
    }
  }

  /* ============================================================
     WEB AUDIO API SYNTHESIZER
     ============================================================ */
  let audioCtx = null;
  let fanHumOsc = null;
  let fanSwooshGain = null;
  let fanMasterGain = null;
  let bellGain = null;
  let tapeHissGain = null;
  let asmrTimer = null;
  let noiseBuffer = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const CtxClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new CtxClass();
      
      // Initialize the noise buffer directly within user gesture flow
      const bufferSize = 2 * audioCtx.sampleRate;
      noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playMechanicalSound(type) {
    try {
      ensureAudioContext();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "power") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(80, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (type === "button") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
        osc.frequency.setValueAtTime(600, audioCtx.currentTime + 0.01);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.05);
      } else if (type === "eject") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.26);
      }
    } catch (e) {}
  }

  function playTuningStatic(durationMs) {
    try {
      ensureAudioContext();
      if (!noiseBuffer) return;
      
      const source = audioCtx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 4.0; // Resonant peak for hollow tuning whistle

      const now = audioCtx.currentTime;
      const dur = durationMs / 1000;

      // Sweep filter frequency slowly to sound like a tuning dial
      filter.frequency.setValueAtTime(350, now);
      filter.frequency.exponentialRampToValueAtTime(1800, now + dur * 0.85);
      filter.frequency.exponentialRampToValueAtTime(1000, now + dur);

      const gain = audioCtx.createGain();
      const peakVol = state.fxOn ? 0.28 : 0;
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(peakVol, now + 0.15); // Fade in static
      gain.gain.setValueAtTime(peakVol, now + dur - 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur); // Fade out static

      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      source.start();
      source.stop(now + dur);
    } catch (e) {}
  }

  function startAsmrNodes() {
    try {
      ensureAudioContext();

      // 1. Continuous Tape Hiss
      if (!tapeHissGain) {
        const hissSource = audioCtx.createBufferSource();
        hissSource.buffer = noiseBuffer;
        hissSource.loop = true;

        const hissFilter = audioCtx.createBiquadFilter();
        hissFilter.type = "highpass";
        hissFilter.frequency.value = 2500;

        tapeHissGain = audioCtx.createGain();
        tapeHissGain.gain.value = state.asmrOn && state.power ? 0.015 : 0;

        hissSource.connect(hissFilter);
        hissFilter.connect(tapeHissGain);
        tapeHissGain.connect(audioCtx.destination);
        hissSource.start();
      }

      // 2. Ceiling Fan Hum & Whir
      if (!fanHumOsc) {
        fanMasterGain = audioCtx.createGain();
        fanMasterGain.gain.value = state.asmrOn ? 0.05 : 0;
        fanMasterGain.connect(audioCtx.destination);

        fanHumOsc = audioCtx.createOscillator();
        fanHumOsc.type = "sine";
        fanHumOsc.frequency.value = 50;

        const humGain = audioCtx.createGain();
        humGain.gain.value = 0.65;
        fanHumOsc.connect(humGain).connect(fanMasterGain);
        fanHumOsc.start();

        const fanNoise = audioCtx.createBufferSource();
        fanNoise.buffer = noiseBuffer;
        fanNoise.loop = true;

        const fanFilter = audioCtx.createBiquadFilter();
        fanFilter.type = "lowpass";
        fanFilter.frequency.value = 180;

        fanSwooshGain = audioCtx.createGain();
        
        const lfo = audioCtx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.value = 1.4;

        const lfoGain = audioCtx.createGain();
        lfoGain.gain.value = 0.25;

        lfo.connect(lfoGain);
        lfoGain.connect(fanSwooshGain.gain);
        
        fanSwooshGain.gain.value = 0.35;

        fanNoise.connect(fanFilter).connect(fanSwooshGain).connect(fanMasterGain);
        lfo.start();
        fanNoise.start();
      }

      // 3. Bells scheduler
      if (!bellGain) {
        bellGain = audioCtx.createGain();
        bellGain.gain.value = state.asmrOn ? 0.12 : 0;
        bellGain.connect(audioCtx.destination);
      }

      triggerRandomBell();
    } catch (e) {}
  }

  function triggerRandomBell() {
    if (asmrTimer) clearTimeout(asmrTimer);
    const delay = 25000 + Math.random() * 20000;
    asmrTimer = setTimeout(() => {
      if (state.asmrOn) {
        playBellChime();
      }
      triggerRandomBell();
    }, delay);
  }

  function playBellChime() {
    try {
      if (!audioCtx || !bellGain) return;
      const now = audioCtx.currentTime;
      const frequencies = [880, 1100, 1320, 1540]; 
      
      frequencies.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const partialGain = audioCtx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        
        const baseVol = 0.2 / (idx + 1);
        partialGain.gain.setValueAtTime(0.001, now);
        partialGain.gain.linearRampToValueAtTime(baseVol, now + 0.01);
        partialGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5 - (idx * 0.2));
        
        osc.connect(partialGain).connect(bellGain);
        osc.start(now);
        osc.stop(now + 3);
      });
    } catch (e) {}
  }

  function updateAsmrVolumes() {
    if (fanMasterGain) fanMasterGain.gain.value = 0; // Permanently 0 - No wind sound!
    if (bellGain) bellGain.gain.value = 0;
    if (tapeHissGain) tapeHissGain.gain.value = 0;
  }
  /* ============================================================
     SMOKE CANVAS ANIMATION
     ============================================================ */
  const canvas = $("#smoke-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  function initSmoke() {
    if (!canvas || !ctx) return;
    tickSmoke();
  }

  function tickSmoke() {
    if (!canvas || !ctx) return;
    requestAnimationFrame(tickSmoke);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const now = Date.now() * 0.0012; // slow motion speed

    // 3 delicate streams of smoke rising exactly from the white burning ash tips of the 3 incense sticks in the photo
    const streams = [
      { startX: 20, startY: canvas.height - 72, speed: 0.85, phase: 0.0, amp: 0.11 }, // Left stick (white tip)
      { startX: 78, startY: canvas.height - 95, speed: 1.05, phase: 1.8, amp: 0.14 }, // Middle stick (white tip)
      { startX: 86, startY: canvas.height - 78, speed: 0.90, phase: 3.4, amp: 0.09 }  // Right stick (white tip)
    ];

    streams.forEach((stream) => {
      ctx.beginPath();
      
      const step = 4;
      let first = true;

      for (let y = stream.startY; y >= 10; y -= step) {
        const dist = stream.startY - y; // distance from burning tip
        
        // Wave equation for organic sway
        const t = now * stream.speed;
        const wave1 = Math.sin(t - dist * 0.016 + stream.phase) * stream.amp;
        const wave2 = Math.sin(t * 2.2 - dist * 0.038 + stream.phase * 1.6) * (stream.amp * 0.35);
        
        // Horizontal coordinate sways, starting at 0 at the stick tip and expanding upward
        const x = stream.startX + (wave1 + wave2) * dist;

        if (first) {
          ctx.moveTo(x, y);
          first = false;
        } else {
          ctx.lineTo(x, y);
        }
      }

      // Draw segment by segment to vary width and opacity
      const grad = ctx.createLinearGradient(0, stream.startY, 0, 10);
      grad.addColorStop(0, "rgba(240, 240, 240, 0.0)"); // completely transparent at stick tip
      grad.addColorStop(0.04, "rgba(235, 235, 235, 0.75)"); // thin and highly visible just above tip
      grad.addColorStop(0.3, "rgba(225, 225, 225, 0.55)"); // soft and visible in middle
      grad.addColorStop(0.65, "rgba(215, 215, 215, 0.28)");  // fading out
      grad.addColorStop(1, "rgba(215, 215, 215, 0.0)");    // completely gone at top

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    });
  }

  /* ============================================================
     PLAYBACK SYSTEM & DATA BINDS
     ============================================================ */
  function playSong(song, autoplay = true) {
    if (!song) return;

    console.log("Selected:", song.title);
    console.log("YouTube Video ID:", song.youtubeId || song.videoId);

    if (skipTimeout) {
      clearTimeout(skipTimeout);
      skipTimeout = null;
    }

    const index = SONGS.findIndex((s) => s.id === song.id);
    if (index !== -1) {
      state.currentGlobalIndex = index;
    }
    state.currentFreq = song.frequency;

    const needlePositions = { "91.9": 22, "94.3": 40, "98.7": 60, "102.5": 80, "104.7": 92 };
    if (tunerNeedle) tunerNeedle.style.left = `${needlePositions[song.frequency] || 10}%`;

    $$(".dial-ticks .dial-tick-val").forEach((el) => {
      el.classList.toggle("active-station", el.dataset.freq === song.frequency);
    });

    state.tapeCounter = 20 + state.currentGlobalIndex * 15;
    progressSlider.value = 0;

    updateLcdDisplay();
    renderDrawer();
    if (playlistModal && !playlistModal.hidden) renderLogbookSongs();

    const targetVid = song.youtubeId || song.videoId;

    if (state.power && ytPlayer) {
      if (autoplay && typeof ytPlayer.loadVideoById === "function") {
        ytPlayer.loadVideoById(targetVid);
        setPlaying(true);
      } else if (typeof ytPlayer.cueVideoById === "function") {
        ytPlayer.cueVideoById(targetVid);
        setPlaying(false);
      }
    } else {
      setPlaying(false);
    }
  }

  function loadStationPlaylist(freq, forcePlay = false) {
    state.currentFreq = freq;
    state.activeDrawerTab = freq;
    const stationSongs = SONGS.filter((s) => s.frequency === freq);
    const targetSong = stationSongs[0] || SONGS[0];
    playSong(targetSong, forcePlay);
  }

  function loadCurrentTrack(autoplay = false) {
    const currentSong = SONGS[state.currentGlobalIndex] || SONGS[0];
    playSong(currentSong, autoplay);
  }

  function setPlaying(playing) {
    state.isPlaying = playing;
    if (playing) {
      btnPlay.classList.add("active-state");
      btnPlay.querySelector(".btn-text").textContent = "PAUSE";
      btnPlay.querySelector(".btn-icon").textContent = "❚❚";
      
      reelLeft.classList.add("spinning");
      reelRight.classList.add("spinning");
      reelLeft.classList.remove("spinning-fast", "spinning-fast-reverse");
      reelRight.classList.remove("spinning-fast", "spinning-fast-reverse");
      
      startPlaybackTimer();
    } else {
      btnPlay.classList.remove("active-state");
      btnPlay.querySelector(".btn-text").textContent = "PLAY";
      btnPlay.querySelector(".btn-icon").textContent = "▶";
      
      reelLeft.classList.remove("spinning", "spinning-fast", "spinning-fast-reverse");
      reelRight.classList.remove("spinning", "spinning-fast", "spinning-fast-reverse");
      
      stopPlaybackTimer();
    }
    updateLcdDisplay();
  }

  function togglePlay() {
    if (!state.power) return;
    playMechanicalSound("button");
    if (state.isPlaying) {
      if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
        ytPlayer.pauseVideo();
      }
      setPlaying(false);
    } else {
      ensureAudioContext();
      if (ytPlayer && typeof ytPlayer.playVideo === "function") {
        ytPlayer.playVideo();
        setPlaying(true);
      }
    }
  }

  function stopTrack() {
    if (!state.power) return;
    playMechanicalSound("button");
    if (ytPlayer && typeof ytPlayer.stopVideo === "function") {
      ytPlayer.stopVideo();
    }
    audioTrack.pause();
    audioTrack.currentTime = 0;
    setPlaying(false);
  }

  function nextTrack() {
    if (!state.power || SONGS.length === 0) return;
    state.currentGlobalIndex = (state.currentGlobalIndex + 1) % SONGS.length;
    const nextSong = SONGS[state.currentGlobalIndex];
    playSong(nextSong, state.isPlaying);
  }

  function prevTrack() {
    if (!state.power || SONGS.length === 0) return;
    state.currentGlobalIndex = (state.currentGlobalIndex - 1 + SONGS.length) % SONGS.length;
    const prevSong = SONGS[state.currentGlobalIndex];
    playSong(prevSong, state.isPlaying);
  }

  function startSeeking(dir) {
    if (!state.power) return;
    playMechanicalSound("button");
    state.isSeeking = true;
    state.seekDirection = dir;

    if (dir === 1) {
      reelLeft.classList.add("spinning-fast");
      reelRight.classList.add("spinning-fast");
    } else {
      reelLeft.classList.add("spinning-fast-reverse");
      reelRight.classList.add("spinning-fast-reverse");
    }

    seekIntervalTick();
  }

  function stopSeeking() {
    if (!state.isSeeking) return;
    state.isSeeking = false;
    if (state.isPlaying) {
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  }

  function seekIntervalTick() {
    if (!state.isSeeking) return;
    if (ytPlayer && typeof ytPlayer.getCurrentTime === "function" && typeof ytPlayer.seekTo === "function") {
      const current = ytPlayer.getCurrentTime();
      const dur = ytPlayer.getDuration() || 0;
      const target = Math.max(0, Math.min(dur, current + (state.seekDirection * 5)));
      ytPlayer.seekTo(target, true);
    }
    setTimeout(seekIntervalTick, 100);
  }

  /* ============================================================
     UI RENDERERS & LCD UPDATER
     ============================================================ */
  function pad(n) { return n.toString().padStart(2, "0"); }
  
  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${pad(m)}:${pad(s)}`;
  }

  function updateLcdDisplay(loadingMessage) {
    if (!state.power) {
      lcdContent.innerHTML = `
        <div class="lcd-line lcd-title font-oriya">SYSTEM OFF</div>
        <div class="lcd-line lcd-artist">Press POWER to play</div>
      `;
      progressSlider.disabled = true;
      return;
    }

    progressSlider.disabled = false;

    if (loadingMessage) {
      lcdContent.innerHTML = loadingMessage;
      return;
    }

    const song = SONGS[state.currentGlobalIndex] || SONGS[0];
    
    let displayTitle = song ? song.title : "FM RADIO";
    let displayArtist = song ? song.artist : "Sweeping Station";
    let displayYear = song ? song.year : "1990s";
    
    let timeCur = "00:00";
    let timeTot = "00:00";

    if (ytPlayer && typeof ytPlayer.getCurrentTime === "function") {
      timeCur = formatTime(ytPlayer.getCurrentTime());
      timeTot = formatTime(ytPlayer.getDuration() || 0);
    }

    if (displayTitle.length > 28) {
      displayTitle = displayTitle.substring(0, 25) + "...";
    }

    lcdContent.innerHTML = `
      <div class="lcd-line lcd-title font-oriya">♪ ${displayTitle}</div>
      <div class="lcd-line lcd-artist" style="display:flex; justify-content:space-between; font-size:10px;">
        <span>${displayArtist} • ${displayYear}</span>
        <span style="font-family:var(--font-retro); font-size:9px;">${pad(state.currentGlobalIndex + 1)}/${pad(SONGS.length)}  [${timeCur}/${timeTot}]</span>
      </div>
    `;
  }

  /* ============================================================
     INTERACTION HANDLERS (Power, Knobs, Eject)
     ============================================================ */
  function updateTvDisplay() {
    if (!retroTvContainer) return;
    const isTvVisible = state.power && state.tvPower;
    if (isTvVisible) {
      retroTvContainer.classList.remove("tv--off");
    } else {
      retroTvContainer.classList.add("tv--off");
    }

    if (btnTvPower) {
      btnTvPower.classList.toggle("tv-power--off", !state.tvPower);
      btnTvPower.title = state.tvPower
        ? "TV Video Display: ON (Click to switch video OFF)"
        : "TV Video Display: OFF (Click to switch video ON)";
    }
  }

  function toggleTvPower() {
    playMechanicalSound("button");
    state.tvPower = !state.tvPower;
    updateTvDisplay();
  }

  function togglePower() {
    playMechanicalSound("power");
    state.power = !state.power;

    if (state.power) {
      musicSystem.classList.add("system--on");
      musicSystem.classList.remove("system--off");
      btnPower.classList.add("active-state");
      updateTvDisplay();
      
      ensureAudioContext();
      startAsmrNodes();
      updateAsmrVolumes();

      updateLcdDisplay(`
        <div class="lcd-line lcd-title font-oriya" style="animation: textFlicker 0.12s infinite alternate;">ସକାଳର ଧୂପ</div>
        <div class="lcd-line lcd-artist">WELCOME...</div>
      `);

      setTimeout(() => {
        if (!state.power) return;
        updateLcdDisplay(`
          <div class="lcd-line font-oriya" style="color:#ffc553; font-weight:bold;">ଜୟ ଜଗନ୍ନାଥ 🙏</div>
          <div class="lcd-line lcd-artist" style="font-size:9px;">JAI JAGANNATH</div>
        `);
      }, 900);

      setTimeout(() => {
        if (!state.power) return;
        loadStationPlaylist(state.currentFreq, false);
      }, 2100);

    } else {
      musicSystem.classList.remove("system--on");
      musicSystem.classList.add("system--off");
      btnPower.classList.remove("active-state");
      updateTvDisplay();
      if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
        ytPlayer.pauseVideo();
      }
      audioTrack.pause();
      setPlaying(false);
      updateAsmrVolumes();
      updateLcdDisplay();
      if (state.isDrawerOpen) toggleDrawer(false);
    }
  }

  function toggleDrawer(force) {
    if (!state.power) return;
    playMechanicalSound("eject");
    
    state.isDrawerOpen = force !== undefined ? force : !state.isDrawerOpen;
    
    if (state.isDrawerOpen) {
      musicSystem.classList.add("drawer-open");
      btnEject.classList.add("active-state");
      renderDrawer();
    } else {
      musicSystem.classList.remove("drawer-open");
      btnEject.classList.remove("active-state");
    }
  }

  function renderDrawer() {
    cassetteCategories.innerHTML = "";
    STATIONS.forEach((st) => {
      const btn = document.createElement("button");
      btn.className = `drawer-tab ${state.activeDrawerTab === st.frequency ? "active-tab" : ""}`;
      btn.textContent = st.englishLabel;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        playMechanicalSound("button");
        state.activeDrawerTab = st.frequency;
        renderDrawer();
      });
      cassetteCategories.appendChild(btn);
    });

    cassetteList.innerHTML = "";
    const listSongs = SONGS.filter((s) => s.frequency === state.activeDrawerTab);
    const currentPlayingSong = SONGS[state.currentGlobalIndex];

    listSongs.forEach((song, i) => {
      const li = document.createElement("li");
      const isCurrentPlaying = state.isPlaying && currentPlayingSong && currentPlayingSong.id === song.id;

      if (isCurrentPlaying) li.className = "playing";

      li.innerHTML = `
        <div class="song-meta-left">
          <strong>${pad(i + 1)}.</strong>
          <span>${song.title}</span>
        </div>
        <div class="song-meta-right">${song.artist} (${song.year})</div>
      `;

      li.addEventListener("click", () => {
        playMechanicalSound("eject");
        toggleDrawer(false);
        playSong(song, true);
      });

      cassetteList.appendChild(li);
    });
  }

  /* ============================================================
     FULL VINTAGE CASSETTE LOGBOOK PLAYLIST LIBRARY MODAL
     ============================================================ */
  let activeLogbookFilter = "ALL";
  let logbookSearchQuery = "";

  function renderLogbookPills() {
    if (!logbookCategoryPills) return;

    let pillsHtml = `
      <button class="logbook-pill ${activeLogbookFilter === 'ALL' ? 'logbook-pill--active' : ''}" data-freq="ALL">ALL</button>
    `;

    STATIONS.forEach((st) => {
      const isActive = activeLogbookFilter === st.frequency;
      const label = st.englishLabel || st.label;
      pillsHtml += `
        <button class="logbook-pill ${isActive ? 'logbook-pill--active' : ''}" data-freq="${st.frequency}">${label}</button>
      `;
    });

    logbookCategoryPills.innerHTML = pillsHtml;

    $$(".logbook-pill", logbookCategoryPills).forEach((pill) => {
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        playMechanicalSound("button");
        activeLogbookFilter = pill.dataset.freq;
        renderLogbookPills();
        renderLogbookSongs();
      });
    });
  }

  function renderLogbookSongs() {
    if (!logbookSongList) return;

    const query = logbookSearchQuery.trim().toLowerCase();

    const filteredSongs = SONGS.filter((song) => {
      const matchesCategory = activeLogbookFilter === "ALL" || song.frequency === activeLogbookFilter;
      if (!matchesCategory) return false;

      if (!query) return true;

      const stationObj = STATIONS.find((s) => s.frequency === song.frequency);
      const catName = stationObj ? (stationObj.englishLabel + " " + stationObj.label).toLowerCase() : "";

      const titleMatch = song.title.toLowerCase().includes(query);
      const artistMatch = song.artist.toLowerCase().includes(query);
      const catMatch = catName.includes(query);

      return titleMatch || artistMatch || catMatch;
    });

    if (logbookTotalTracks) {
      logbookTotalTracks.textContent = `TOTAL: ${filteredSongs.length} TRACKS`;
    }

    if (filteredSongs.length === 0) {
      logbookSongList.innerHTML = `<li class="logbook-empty-msg">No songs found matching "${logbookSearchQuery}"</li>`;
      return;
    }

    const currentSong = SONGS[state.currentGlobalIndex];

    let listHtml = "";
    filteredSongs.forEach((song, idx) => {
      const isCurrent = currentSong && currentSong.id === song.id;
      const trackNum = pad(idx + 1);

      const stationObj = STATIONS.find((s) => s.frequency === song.frequency);
      const catBadge = stationObj ? stationObj.englishLabel : "Devotional";

      listHtml += `
        <li class="logbook-song-item ${isCurrent ? 'active-playing' : ''}" data-id="${song.id}">
          <div class="song-left-group">
            <span class="song-track-num">${trackNum}</span>
            <div class="song-details">
              <div class="song-title-row">
                <span class="song-title-text font-oriya">${song.title}</span>
                <span class="song-cat-badge">${catBadge}</span>
              </div>
              <span class="song-meta-text">${song.artist} • ${catBadge}</span>
            </div>
          </div>
          <div class="song-right-group">
            <span class="song-year-text">${song.year || '1997'}</span>
            <span class="song-play-icon">${isCurrent && state.isPlaying ? '▶' : '▷'}</span>
          </div>
        </li>
      `;
    });

    logbookSongList.innerHTML = listHtml;

    $$(".logbook-song-item", logbookSongList).forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const targetId = el.dataset.id;
        const targetSong = SONGS.find((s) => s.id === targetId);
        if (targetSong) {
          playSong(targetSong, true);
          renderLogbookSongs();
        }
      });
    });
  }

  function openPlaylistModal() {
    playMechanicalSound("button");
    if (playlistModal) {
      playlistModal.hidden = false;
      renderLogbookPills();
      renderLogbookSongs();

      setTimeout(() => {
        const activeItem = $(".logbook-song-item.active-playing", logbookSongList);
        if (activeItem) {
          activeItem.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 120);
    }
  }

  function closePlaylistModal() {
    playMechanicalSound("button");
    if (playlistModal) {
      playlistModal.hidden = true;
    }
  }

  function tuneToStation(freq, callback) {
    if (!state.power) return;
    
    playTuningStatic(800);
    setPlaying(false);

    updateLcdDisplay(`
      <div class="lcd-line lcd-title font-retro" style="color: #ffaa33; text-align:center; animation: textFlicker 0.1s infinite alternate;">TUNING...</div>
      <div class="lcd-line lcd-artist" style="font-size:9px; color:#9cbda6;">Sweeping to ${freq} MHz</div>
    `);

    const needlePositions = { "91.9": 22, "94.3": 40, "98.7": 60, "102.5": 80, "104.7": 92 };
    if (tunerNeedle) tunerNeedle.style.left = `${needlePositions[freq] || 10}%`;

    $$(".dial-ticks .dial-tick-val").forEach((el) => {
      el.classList.toggle("active-station", el.dataset.freq === freq);
    });

    state.activeDrawerTab = freq;

    setTimeout(() => {
      const stationSongs = SONGS.filter((s) => s.frequency === freq);
      const targetSong = stationSongs[0] || SONGS[0];
      playSong(targetSong, true);
      if (callback) callback();
    }, 850);
  }

  /* ============================================================
     EVENT BINDINGS
     ============================================================ */
  function initEventBindings() {
    btnPower.addEventListener("click", togglePower);
    if (btnTvPower) btnTvPower.addEventListener("click", toggleTvPower);
    btnEject.addEventListener("click", () => toggleDrawer());
    btnPlay.addEventListener("click", togglePlay);
    
    // Repeat Toggle
    btnRepeat.addEventListener("click", () => {
      if (!state.power) return;
      playMechanicalSound("button");
      if (state.repeat === "off") {
        state.repeat = "all";
        btnRepeat.classList.add("active-state");
        repeatLabel.textContent = "RPT: ALL";
      } else if (state.repeat === "all") {
        state.repeat = "one";
        btnRepeat.classList.add("active-state");
        repeatLabel.textContent = "RPT: ONE";
      } else {
        state.repeat = "off";
        btnRepeat.classList.remove("active-state");
        repeatLabel.textContent = "RPT: OFF";
      }
    });

    // Mute Toggle
    btnMute.addEventListener("click", () => {
      if (!state.power) return;
      playMechanicalSound("button");
      state.isMuted = !state.isMuted;
      if (ytPlayer && typeof ytPlayer.mute === "function") {
        if (state.isMuted) {
          ytPlayer.mute();
        } else {
          ytPlayer.unMute();
        }
      }
      btnMute.classList.toggle("active-state", state.isMuted);
      btnMute.querySelector(".btn-icon").textContent = state.isMuted ? "🔇" : "🔊";
    });

    // FF / REW binds
    const wireHoldBtn = (btn, dir) => {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        startSeeking(dir);
      });
      const endHold = () => { stopSeeking(); };
      btn.addEventListener("pointerup", endHold);
      btn.addEventListener("pointerleave", endHold);
    };
    wireHoldBtn(btnFf, 1);
    wireHoldBtn(btnRew, -1);

    // Clicking frequency scale labels
    $$(".dial-ticks .dial-tick-val").forEach((el) => {
      el.addEventListener("click", () => {
        if (!state.power) return;
        playMechanicalSound("button");
        tuneToStation(el.textContent); // Tune using label freq
      });
    });

    // Scrubber sliding seeks track
    progressSlider.addEventListener("input", (e) => {
      if (!state.power || !ytPlayer || typeof ytPlayer.getDuration !== "function") return;
      const dur = ytPlayer.getDuration();
      if (dur) {
        const target = (Number(e.target.value) / 100) * dur;
        ytPlayer.seekTo(target, true);
      }
    });

    // Volume Slider
    volumeSlider.addEventListener("input", (e) => {
      state.volume = Number(e.target.value);
      audioTrack.volume = state.volume / 100;
      if (ytPlayer && typeof ytPlayer.setVolume === "function") {
        ytPlayer.setVolume(state.volume);
      }
      volPercentage.textContent = `${state.volume}%`;
      
      const deg = -90 + (state.volume / 100) * 180;
      volDialNeedle.style.transform = `rotate(${deg}deg)`;
    });

    // Helper handlers to sync top bar and footer buttons
    function toggleAmbience() {
      ensureAudioContext();
      state.asmrOn = !state.asmrOn;
      
      // Update top nav button
      navAmbience.classList.toggle("nav-btn--active", state.asmrOn);
      navAmbience.querySelector(".nav-btn-text").textContent = `MORNING ASMR ${state.asmrOn ? "ON" : "OFF"}`;
      
      if (state.asmrOn) {
        if (ytAsmrPlayer && typeof ytAsmrPlayer.playVideo === "function") {
          ytAsmrPlayer.playVideo();
          fadeAsmrIn();
        }
      } else {
        if (ytAsmrPlayer && typeof ytAsmrPlayer.pauseVideo === "function") {
          fadeAsmrOut();
        }
      }

      updateAsmrVolumes();
    }

    function toggleRain() {
      ensureAudioContext();
      state.rainOn = !state.rainOn;
      
      navRain.classList.toggle("nav-btn--active", state.rainOn);
      navRain.querySelector(".nav-btn-text").textContent = `RAIN ${state.rainOn ? "ON" : "OFF"}`;
      
      if (state.rainOn) {
        if (ytRainPlayer && typeof ytRainPlayer.playVideo === "function") {
          ytRainPlayer.playVideo();
          fadeRainIn();
        } else if (audioRain) {
          audioRain.volume = 0.12;
          audioRain.play().catch(() => {});
        }
      } else {
        if (ytRainPlayer && typeof ytRainPlayer.pauseVideo === "function") {
          fadeRainOut();
        } else if (audioRain) {
          audioRain.pause();
        }
      }
    }

    // Initialize rain element volume
    audioRain.volume = 0.25;

    function toggleFx() {
      ensureAudioContext();
      state.fxOn = !state.fxOn;
      
      navFx.classList.toggle("nav-btn--active", state.fxOn);
      navFx.querySelector(".nav-btn-text").textContent = `FX ${state.fxOn ? "ON" : "OFF"}`;
      
      updateAsmrVolumes();
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen();
      }
    }

    function openAbout() {
      aboutModal.hidden = false;
    }

    // Top Nav click bindings
    navPlaylist.addEventListener("click", () => openPlaylistModal());
    
    navAmbience.addEventListener("click", toggleAmbience);
    
    navRain.addEventListener("click", toggleRain);
    
    navFx.addEventListener("click", toggleFx);
    
    navFullscreen.addEventListener("click", toggleFullscreen);
    
    navAbout.addEventListener("click", openAbout);
    
    btnModalClose.addEventListener("click", () => {
      aboutModal.hidden = true;
    });
    aboutModal.addEventListener("click", (e) => {
      if (e.target === aboutModal) aboutModal.hidden = true;
    });

    // Playlist Logbook Modal Bindings
    if (btnPlaylistClose) {
      btnPlaylistClose.addEventListener("click", () => closePlaylistModal());
    }

    if (playlistModal) {
      playlistModal.addEventListener("click", (e) => {
        if (e.target === playlistModal) closePlaylistModal();
      });
    }

    if (logbookSearchInput) {
      logbookSearchInput.addEventListener("input", (e) => {
        logbookSearchQuery = e.target.value;
        if (logbookSearchClear) {
          logbookSearchClear.hidden = !logbookSearchQuery;
        }
        renderLogbookSongs();
      });
    }

    if (logbookSearchClear) {
      logbookSearchClear.addEventListener("click", () => {
        if (logbookSearchInput) logbookSearchInput.value = "";
        logbookSearchQuery = "";
        logbookSearchClear.hidden = true;
        renderLogbookSongs();
      });
    }

    // Make Your Own Tape / Mixtape Modal Bindings
    if (btnMakeTape) {
      btnMakeTape.addEventListener("click", () => {
        playMechanicalSound("button");
        if (mixtapeModal) mixtapeModal.hidden = false;
      });
    }

    if (btnMixtapeClose) {
      btnMixtapeClose.addEventListener("click", () => {
        playMechanicalSound("button");
        if (mixtapeModal) mixtapeModal.hidden = true;
      });
    }

    if (mixtapeModal) {
      mixtapeModal.addEventListener("click", (e) => {
        if (e.target === mixtapeModal) mixtapeModal.hidden = true;
      });
    }

    // Keyboard Shortcuts Button
    navKeyboard.addEventListener("click", () => {
      aboutModal.hidden = false;
      const shortcutsSec = aboutModal.querySelector("ul");
      if (shortcutsSec) {
        shortcutsSec.scrollIntoView({ behavior: "smooth" });
      }
    });

    // Window Keydown Shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (mixtapeModal && !mixtapeModal.hidden) mixtapeModal.hidden = true;
        if (playlistModal && !playlistModal.hidden) closePlaylistModal();
        if (aboutModal && !aboutModal.hidden) aboutModal.hidden = true;
        return;
      }

      if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") return;

      const key = e.key.toLowerCase();
      if (key === " ") {
        e.preventDefault();
        togglePlay();
      } else if (key === "p") {
        togglePower();
      } else if (key === "e") {
        toggleDrawer();
      } else if (key === "r") {
        btnRepeat.click();
      } else if (key === "m") {
        btnMute.click();
      } else if (key === "a") {
        toggleAmbience();
      } else if (key === "f") {
        toggleFullscreen();
      } else if (key === "u") {
        openAbout();
      } else if (key === "arrowleft") {
        prevTrack();
      } else if (key === "arrowright") {
        nextTrack();
      }
    });
  }

  /* Developer Credit Animated Popup Menu Handler */
  function initDevCreditPopup() {
    const btn = document.getElementById("dev-credit-btn");
    const popup = document.getElementById("dev-credit-popup");
    if (!btn || !popup) return;

    function openPopup() {
      popup.classList.add("popup-visible");
      popup.setAttribute("aria-hidden", "false");
      btn.classList.add("active-open");
      btn.setAttribute("aria-expanded", "true");
    }

    function closePopup() {
      popup.classList.remove("popup-visible");
      popup.setAttribute("aria-hidden", "true");
      btn.classList.remove("active-open");
      btn.setAttribute("aria-expanded", "false");
    }

    function togglePopup(e) {
      if (e) e.stopPropagation();
      const isOpen = popup.classList.contains("popup-visible");
      if (isOpen) {
        closePopup();
      } else {
        openPopup();
      }
    }

    btn.addEventListener("click", togglePopup);

    // Close when clicking anywhere outside
    document.addEventListener("click", (e) => {
      if (!popup.contains(e.target) && !btn.contains(e.target)) {
        closePopup();
      }
    });

    // Close on Escape key press
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePopup();
      }
    });

    // Close when clicking social links
    popup.querySelectorAll(".dev-popup-link").forEach((link) => {
      link.addEventListener("click", () => {
        setTimeout(closePopup, 150);
      });
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    audioTrack.volume = state.volume / 100;
    
    const startSong = SONGS.find((s) => s.frequency === state.currentFreq) || SONGS[0];
    playSong(startSong, false);

    initSmoke();
    initEventBindings();
    initDevCreditPopup();
    
    // Set volume dial indicator rotation initially
    const deg = -90 + (state.volume / 100) * 180;
    volDialNeedle.style.transform = `rotate(${deg}deg)`;

    // Generate analog wall clock ticks dynamically
    const clockTicks = $("#clock-ticks");
    if (clockTicks) {
      let ticksHtml = "";
      for (let i = 0; i < 60; i++) {
        if (i % 5 !== 0) {
          ticksHtml += `<line x1="100" y1="18" x2="100" y2="20.5" stroke="#4a3e35" stroke-width="0.6" transform="rotate(${i * 6} 100 100)" />`;
        } else {
          ticksHtml += `<line x1="100" y1="18" x2="100" y2="23" stroke="#221c16" stroke-width="1.2" transform="rotate(${i * 6} 100 100)" />`;
        }
      }
      clockTicks.innerHTML = ticksHtml;
    }

    const odiaDigits = ["୦", "୧", "୨", "୩", "୪", "୫", "୬", "୭", "୮", "୯"];
    function toOdiaDigits(numStr) {
      return numStr.toString().split("").map(char => {
        const idx = parseInt(char, 10);
        return isNaN(idx) ? char : odiaDigits[idx];
      }).join("");
    }

    // Sync wall clock hands with system local time
    function tickWallClock() {
      const now = new Date();
      const sec = now.getSeconds();
      const min = now.getMinutes();
      const hr = now.getHours();

      const hrDeg = ((hr % 12) * 30) + (min * 0.5);
      const minDeg = (min * 6) + (sec * 0.1);
      const secDeg = sec * 6;

      const hrHand = $("#clock-hour-hand");
      const minHand = $("#clock-min-hand");
      const secHand = $("#clock-sec-hand");

      if (hrHand) hrHand.style.transform = `rotate(${hrDeg}deg)`;
      if (minHand) minHand.style.transform = `rotate(${minDeg}deg)`;
      if (secHand) secHand.style.transform = `rotate(${secDeg}deg)`;

      // Format and display Odia digital date and time
      const odiaDays = [
        "ରବିବାର",  // Sunday
        "ସୋମବାର",  // Monday
        "ମଙ୍ଗଳବାର", // Tuesday
        "ବୁଧବାର",  // Wednesday
        "ଗୁରୁବାର",  // Thursday
        "ଶୁକ୍ରବାର",  // Friday
        "ଶନିବାର"   // Saturday
      ];
      
      const yy = now.getFullYear().toString().slice(-2);
      const mm = pad(now.getMonth() + 1);
      const dd = pad(now.getDate());
      const dayName = odiaDays[now.getDay()];

      const dateStr = `${dd} / ${mm} / ${yy} • ${dayName}`;
      const odiaDateStr = toOdiaDigits(dateStr);

      const ampmStr = hr >= 12 ? "ଅପରାହ୍ନ" : "ପୂର୍ବାହ୍ନ";
      const displayHr = hr % 12 || 12;
      const timeStr = `${pad(displayHr)}:${pad(min)}:${pad(sec)}`;
      const odiaTimeStr = `${toOdiaDigits(timeStr)} ${ampmStr}`;
      
      const digitalDateVal = $("#digital-date-val");
      if (digitalDateVal) {
        digitalDateVal.textContent = odiaDateStr;
      }
      
      const digitalTimeVal = $("#digital-time-val");
      if (digitalTimeVal) {
        digitalTimeVal.textContent = odiaTimeStr;
      }
    }

    tickWallClock();
    setInterval(tickWallClock, 1000);
  }

  init();
})();
