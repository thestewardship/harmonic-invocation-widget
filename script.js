const audio = document.getElementById('dailySound');
const enableButton = document.getElementById('enableButton');
const playButton = document.getElementById('playButton');
const statusText = document.getElementById('status');

// Worldwide Coherence We'Calibration — all 24 hours in 24-hour local format (HH:MM)
const playTimes = [
  '00:12', '01:01', '02:02', '03:03', '04:04', '05:05',
  '06:06', '07:07', '08:08', '09:09', '10:10', '11:11',
  '12:12', '13:01', '14:02', '15:03', '16:04', '17:05',
  '18:06', '19:07', '20:08', '21:09', '22:10', '23:11',
];

let scheduleEnabled = false;
let lastPlayedKey = null;

function getTimeInfo() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  return {
    time: `${hours}:${minutes}`,
    key: `${year}-${month}-${day} ${hours}:${minutes}`,
  };
}

function playSound(label) {
  audio.currentTime = 0;
  audio.play()
    .then(() => {
      statusText.textContent = label;
    })
    .catch((err) => {
      statusText.textContent = 'Playback blocked or sound.mp3 failed to load.';
      console.error('Audio playback failed:', err);
    });
}

enableButton.addEventListener('click', () => {
  audio.muted = true;
  audio.play()
    .then(() => {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = false;
      scheduleEnabled = true;
      enableButton.textContent = 'Schedule Active';
      statusText.textContent = 'Schedule active: every hour from 1:01–12:12 AM & PM.';
    })
    .catch((err) => {
      audio.muted = false;
      statusText.textContent = 'Could not unlock audio—check sound.mp3.';
      console.error('Audio unlock failed:', err);
    });
});

playButton.addEventListener('click', () => {
  playSound('Test sound played.');
});

function checkSchedule() {
  if (!scheduleEnabled) return;

  const { time, key } = getTimeInfo();
  if (playTimes.includes(time) && lastPlayedKey !== key) {
    lastPlayedKey = key;
    playSound(`Played scheduled invocation at ${time}.`);
  }
}

setInterval(checkSchedule, 10000);
