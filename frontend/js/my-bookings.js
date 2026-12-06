// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();
  const rooms = await getRooms();

  if (!bookings || bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet. Go book a room!</p>";
    return;
  }

  container.innerHTML = bookings
    .map((booking) => bookingToItemHtml(booking, rooms))
    .join("");


  container.querySelectorAll("button[data-id]").forEach((button) => {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  });
}

function bookingToItemHtml(booking, rooms) {
  const room = rooms.find((r) => r.id === booking.roomId);
  const roomName = room ? room.name : booking.roomId;

  return `
    <div class="booking-item">
      <div>
        <strong>${roomName}</strong> - ${booking.clubName}<br />
        ${booking.date}, ${booking.startTime} - ${booking.endTime}<br />
        <em>${booking.purpose}</em>
      </div>
      <button data-id="${booking.id}">Cancel</button>
    </div>
  `;
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);
