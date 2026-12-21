// GrandVista Hotel - Main Interactions

document.addEventListener('DOMContentLoaded', () => {
  // Sticky header
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // Mobile menu
  const toggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const isOpen = mobileMenu.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // AI Assistant Panel
  const aiLauncher = document.querySelector('.ai-launcher');
  const aiPanel = document.querySelector('.ai-panel');
  const aiClose = document.querySelector('.ai-panel-close');

  if (aiLauncher && aiPanel) {
    aiLauncher.addEventListener('click', () => {
      aiPanel.classList.toggle('open');
    });
    if (aiClose) {
      aiClose.addEventListener('click', () => {
        aiPanel.classList.remove('open');
      });
    }
  }

  // Menu category filter (Dining page)
  const menuBtns = document.querySelectorAll('.menu-cat-btn');
  const menuSections = document.querySelectorAll('.menu-section');
  if (menuBtns.length) {
    menuBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        menuBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.category;
        menuSections.forEach(sec => {
          if (cat === 'all' || sec.dataset.category === cat) {
            sec.style.display = '';
          } else {
            sec.style.display = 'none';
          }
        });
      });
    });
  }

  // Booking form validation & summary
  const bookingForms = document.querySelectorAll('[data-booking-form]');
  bookingForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const checkIn = formData.get('checkin');
      const checkOut = formData.get('checkout');
      const adults = parseInt(formData.get('adults') || '1', 10);
      const children = parseInt(formData.get('children') || '0', 10);
      const rooms = parseInt(formData.get('rooms') || '1', 10);
      const roomType = formData.get('room') || 'standard';
      const name = formData.get('name') || '';
      const email = formData.get('email') || '';

      if (!checkIn || !checkOut) {
        showAlert(form, 'Please select check-in and check-out dates.', 'error');
        return;
      }

      const start = new Date(checkIn);
      const end = new Date(checkOut);
      if (end <= start) {
        showAlert(form, 'Check-out must be after check-in.', 'error');
        return;
      }

      const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      const rates = {
        standard: 85000,
        deluxe: 120000,
        executive: 190000,
        presidential: 350000
      };
      const rate = rates[roomType] || rates.standard;
      const roomTotal = rate * nights * rooms;
      const extraAdultCharge = Math.max(0, adults - 2) * 20000 * nights * rooms;
      const childCharge = children * 10000 * nights * rooms;
      const total = roomTotal + extraAdultCharge + childCharge;

      const summary = `
        <strong>Enquiry Summary</strong><br>
        Room: ${roomType.charAt(0).toUpperCase() + roomType.slice(1)} × ${rooms}<br>
        ${nights} night(s) · ${adults} adult(s)${children ? ', ' + children + ' child(ren)' : ''}<br>
        Estimated total: ₦${total.toLocaleString()}<br><br>
        <em>This is a demonstration only. Your enquiry has NOT been sent to the hotel, and no reservation has been made. Connect a booking service before accepting real bookings.</em>
      `;

      showAlert(form, summary, 'success');
      // In real integration, submit to backend here
      console.log('Booking enquiry:', { checkIn, checkOut, adults, children, rooms, roomType, name, email, total });
    });
  });

  // Contact form
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const message = contactForm.querySelector('[name="message"]').value.trim();
      if (!name || !email || !message) {
        showAlert(contactForm, 'Please fill in all required fields.', 'error');
        return;
      }
      showAlert(contactForm, 'This demo form is not connected to email or a backend. Your message has NOT been sent.', 'success');
      contactForm.reset();
    });
  }

  // Event enquiry form
  const eventForm = document.querySelector('[data-event-form]');
  if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showAlert(eventForm, 'This demo form is not connected to email or a backend. Your event enquiry has NOT been sent.', 'success');
      eventForm.reset();
    });
  }

  // Set min dates for booking
  const formatLocalDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const today = formatLocalDate(new Date());
  document.querySelectorAll('input[type="date"]').forEach(input => {
    if (input.name === 'checkin' || input.name === 'event-date') {
      input.min = today;
    }
    if (input.name === 'checkout') {
      input.min = today;
    }
  });

  // Check-in changes update checkout min
  const checkinInputs = document.querySelectorAll('input[name="checkin"]');
  checkinInputs.forEach(cin => {
    cin.addEventListener('change', () => {
      const cout = cin.closest('form')?.querySelector('input[name="checkout"]');
      if (cout && cin.value) {
        const next = new Date(cin.value);
        next.setDate(next.getDate() + 1);
        cout.min = formatLocalDate(next);
        if (cout.value && cout.value <= cin.value) cout.value = '';
      }
    });
  });
});

function showAlert(form, message, type) {
  let alert = form.querySelector('.alert');
  if (!alert) {
    alert = document.createElement('div');
    alert.className = 'alert';
    form.prepend(alert);
  }
  alert.className = `alert alert-${type}`;
  alert.innerHTML = message;
  alert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
