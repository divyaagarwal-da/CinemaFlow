const theaterButtons = document.querySelectorAll('.theater-block .pill');
const dateButtons = document.querySelectorAll('.date-block .pill');
const timeItems = document.querySelectorAll('.time-list li');
const reserveSeatsBtn = document.getElementById('reserveSeatsBtn');
const viewDetailsBtn = document.getElementById('viewDetailsBtn');
const bookingConfirmBtn = document.getElementById('bookingConfirmBtn');
const bookingSection = document.getElementById('booking');
const personalizedPage = document.getElementById('personalizedPage');
const userGreeting = document.getElementById('userGreeting');
const signInBtn = document.getElementById('signInBtn');
const signOutBtn = document.getElementById('signOutBtn');
const signInModal = document.getElementById('signinModal');
const closeModal = document.getElementById('closeModal');
const signinForm = document.getElementById('signinForm');
const headerEmail = document.getElementById('headerEmail');
const userEmail = document.getElementById('userEmail');
const profileEmail = document.getElementById('profileEmail');
const dashboardMovie = document.getElementById('dashboardMovie');
const dashboardTheater = document.getElementById('dashboardTheater');
const dashboardDate = document.getElementById('dashboardDate');
const dashboardTime = document.getElementById('dashboardTime');
const dashboardSeats = document.getElementById('dashboardSeats');
const dashboardConfirmBtn = document.getElementById('dashboardConfirmBtn');
const seats = document.querySelectorAll('.seat.small');
const selectedSeatsCount = document.getElementById('selectedSeatsCount');
const mainContent = document.querySelector('main');
const summaryMovie = document.getElementById('summaryMovie');
const summaryTheater = document.getElementById('summaryTheater');
const summaryDate = document.getElementById('summaryDate');
const summaryTime = document.getElementById('summaryTime');
const summarySeats = document.getElementById('summarySeats');
const summaryTotal = document.getElementById('summaryTotal');
const dashboardTotal = document.getElementById('dashboardTotal');
const showtimeSelectedMovie = document.querySelector('.showtime-card-header h3');
const movieCards = document.querySelectorAll('.movie-card');

const bookingState = {
  movie: summaryMovie ? summaryMovie.textContent.trim() : 'Orbit Protocol',
  theater: summaryTheater ? summaryTheater.textContent.trim() : 'CineSphere',
  date: summaryDate ? summaryDate.textContent.trim() : 'Sat, Apr 12',
  time: summaryTime ? summaryTime.textContent.trim() : '5:15 PM',
  seats: [],
  total: '$0.00',
};

const updateBookingSummary = () => {
  if (summaryMovie) summaryMovie.textContent = bookingState.movie;
  if (summaryTheater) summaryTheater.textContent = bookingState.theater;
  if (summaryDate) summaryDate.textContent = bookingState.date;
  if (summaryTime) summaryTime.textContent = bookingState.time;
  
  const seatsText = bookingState.seats.length > 0 ? bookingState.seats.join(', ') : 'None';
  
  if (summarySeats) summarySeats.textContent = seatsText;
  if (summaryTotal) summaryTotal.textContent = bookingState.total;

  if (dashboardMovie) dashboardMovie.textContent = bookingState.movie;
  if (dashboardTheater) dashboardTheater.textContent = bookingState.theater;
  if (dashboardDate) dashboardDate.textContent = bookingState.date;
  if (dashboardTime) dashboardTime.textContent = bookingState.time;
  if (dashboardSeats) dashboardSeats.textContent = seatsText;
  if (dashboardTotal) dashboardTotal.textContent = bookingState.total;
  
  if (showtimeSelectedMovie) showtimeSelectedMovie.textContent = bookingState.movie;
};

const updateSeatsAndTotal = () => {
  const selectedSeats = document.querySelectorAll('.seat.small.selected');
  const tempSeats = [];
  selectedSeats.forEach(seat => {
    tempSeats.push(seat.getAttribute('data-seat'));
  });
  bookingState.seats = tempSeats;
  const ticketPrice = 15; // Assume $15 per ticket
  const totalPrice = tempSeats.length * ticketPrice;
  bookingState.total = `$${totalPrice.toFixed(2)}`;
  
  if (selectedSeatsCount) selectedSeatsCount.textContent = `${tempSeats.length} Selected`;
  updateBookingSummary();
};

const getStoredEmail = () => localStorage.getItem('cinemaFlowEmail');
const isSignedIn = () => Boolean(getStoredEmail());

const updateSeatMap = () => {
  // Simulate different availability based on selection
  const seed = bookingState.theater + bookingState.date + bookingState.time;
  const hash = seed.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);

  seats.forEach((seat, index) => {
    seat.classList.remove('available', 'selected', 'taken');
    const random = (hash + index) % 3;
    if (random === 0) {
      seat.classList.add('available');
    } else if (random === 1) {
      seat.classList.add('taken');
    } else {
      seat.classList.add('available'); // default available
    }
  });

  // Reset selected seats
  bookingState.seats = [];
  updateSeatsAndTotal();
};

const openSignInModal = () => {
  if (signInModal) {
    signInModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
};

const closeSignInModal = () => {
  if (signInModal) {
    signInModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
};

const showPersonalizedPage = (email) => {
  if (personalizedPage) personalizedPage.classList.remove('hidden');
  if (userGreeting) userGreeting.classList.remove('hidden');
  if (signInBtn) signInBtn.classList.add('hidden');
  if (headerEmail) headerEmail.textContent = email;
  if (userEmail) userEmail.textContent = email;
  if (profileEmail) profileEmail.textContent = email;
  updateBookingSummary();
  if (personalizedPage) personalizedPage.scrollIntoView({ behavior: 'smooth' });
};

const hidePersonalizedPage = () => {
  if (personalizedPage) personalizedPage.classList.add('hidden');
  if (userGreeting) userGreeting.classList.add('hidden');
  if (signInBtn) signInBtn.classList.remove('hidden');
};

const signInUser = (email) => {
  localStorage.setItem('cinemaFlowEmail', email);
  showPersonalizedPage(email);
};

const signOutUser = () => {
  localStorage.removeItem('cinemaFlowEmail');
  hidePersonalizedPage();
};

const handleReserveClick = () => {
  if (bookingState.seats.length === 0) {
    alert('Please select at least one seat first.');
    return;
  }

  if (isSignedIn()) {
    if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
    alert('Your selected seats are ready in the booking section.');
  } else {
    openSignInModal();
    alert('Please sign in first to reserve your seats.');
  }
};

const handleViewDetailsClick = () => {
  const seatsText = bookingState.seats.length > 0 ? bookingState.seats.join(', ') : 'None selected';
  alert(`Movie: ${bookingState.movie}\nTheater: ${bookingState.theater}\nDate: ${bookingState.date}\nTime: ${bookingState.time}\nSeats: ${seatsText}\nTotal: ${bookingState.total}`);
};

const handleBookingConfirm = () => {
  if (!isSignedIn()) {
    openSignInModal();
    alert('Please sign in before confirming your booking.');
    return;
  }

  if (bookingState.seats.length === 0) {
    alert('Please select at least one seat before confirming your booking.');
    return;
  }

  const email = getStoredEmail();
  alert(`Booking confirmed for ${email}!\n${bookingState.movie} at ${bookingState.time} on ${bookingState.date}.\nSeats: ${bookingState.seats.join(', ')}\nTotal: ${bookingState.total}`);
};

const activateButtonGroup = (buttons, selectedButton) => {
  buttons.forEach((button) => button.classList.remove('active'));
  selectedButton.classList.add('active');
};

if (theaterButtons.length) {
  theaterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activateButtonGroup(theaterButtons, button);
      bookingState.theater = button.textContent.trim();
      updateSeatMap();
      updateBookingSummary();
    });
  });
}

if (dateButtons.length) {
  dateButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activateButtonGroup(dateButtons, button);
      bookingState.date = button.textContent.trim();
      updateSeatMap();
      updateBookingSummary();
    });
  });
}

if (timeItems.length) {
  timeItems.forEach((item) => {
    item.addEventListener('click', () => {
      timeItems.forEach((li) => li.classList.remove('active'));
      item.classList.add('active');
      bookingState.time = item.textContent.trim();
      updateSeatMap();
      updateBookingSummary();
    });
  });
}

if (reserveSeatsBtn) {
  reserveSeatsBtn.addEventListener('click', handleReserveClick);
}

if (viewDetailsBtn) {
  viewDetailsBtn.addEventListener('click', handleViewDetailsClick);
}

if (dashboardConfirmBtn) {
  dashboardConfirmBtn.addEventListener('click', handleBookingConfirm);
}

if (bookingConfirmBtn) {
  bookingConfirmBtn.addEventListener('click', handleBookingConfirm);
}

if (movieCards.length) {
  movieCards.forEach((card) => {
    card.addEventListener('click', () => {
      const heading = card.querySelector('h3');
      if (heading) {
        bookingState.movie = heading.textContent.trim();
        updateBookingSummary();
        const showtimesSection = document.getElementById('showtimes');
        if (showtimesSection) showtimesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

if (signInBtn && signInModal && closeModal && signinForm) {
  signInBtn.addEventListener('click', openSignInModal);

  closeModal.addEventListener('click', closeSignInModal);

  signInModal.addEventListener('click', (event) => {
    if (event.target === signInModal) {
      closeSignInModal();
    }
  });

  signinForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(signinForm);
    const email = String(formData.get('email') || '').trim();

    if (!email) {
      alert('Please enter a valid email to sign in.');
      return;
    }

    closeSignInModal();
    signInUser(email);
    signinForm.reset();
  });
}

if (signOutBtn) {
  signOutBtn.addEventListener('click', () => {
    signOutUser();
  });
}

if (seats.length) {
  seats.forEach(seat => {
    if (!seat.classList.contains('taken')) {
      seat.addEventListener('click', () => {
        if (!seat.classList.contains('selected') && bookingState.seats.length >= 4) {
          alert('You can select a maximum of 4 seats.');
          return;
        }
        seat.classList.toggle('selected');
        updateSeatsAndTotal();
      });
    }
  });
}

// Initialize seats
updateSeatMap();
updateSeatsAndTotal();
