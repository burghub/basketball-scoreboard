let homeScore = 0
let guestScore = 0

function incrementScoreHome1() {
    homeScore += 1
    document.getElementById("home-score").textContent = homeScore
}

function incrementScoreHome2() {
    homeScore += 2
    document.getElementById("home-score").textContent = homeScore
}

function incrementScoreHome3() {
    homeScore += 3
    document.getElementById("home-score").textContent = homeScore
}

function incrementScoreGuest1() {
    guestScore += 1
    document.getElementById("guest-score").textContent = guestScore
}

function incrementScoreGuest2() {
    guestScore += 2
    document.getElementById("guest-score").textContent = guestScore
}

function incrementScoreGuest3() {
    guestScore += 3
    document.getElementById("guest-score").textContent = guestScore
}

function resetScores() {
    homeScore = 0
    guestScore = 0
    document.getElementById("home-score").textContent = homeScore
    document.getElementById("guest-score").textContent = guestScore
}

function updateLeader() {
  const homeEl  = document.getElementById('home-score');
  const guestEl = document.getElementById('guest-score');
  const home  = parseInt(homeEl.textContent, 10);
  const guest = parseInt(guestEl.textContent, 10);

  // clear previous state
  homeEl.classList.remove('leader','tie');
  guestEl.classList.remove('leader','tie');

  if (home > guest) {
    homeEl.classList.add('leader');
  } else if (guest > home) {
    guestEl.classList.add('leader');
  } else {
    homeEl.classList.add('tie');
    guestEl.classList.add('tie');
  }
}
