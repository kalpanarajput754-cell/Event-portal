// List of events (add or remove events here)
const events = [
  { name: "Coding Contest", date: "15 March", venue: "Computer Lab" },
  { name: "Quiz", date: "15 March", venue: "Seminar Hall" },
  { name: "Dance", date: "16 March", venue: "Auditorium" },
  { name: "Singing", date: "16 March", venue: "Auditorium" },
  { name: "Cricket", date: "17 March", venue: "Ground" }
];

// 1. Mobile menu button
document.getElementById("menuBtn").onclick = function () {
  document.getElementById("menu").classList.toggle("show");
};

// 2. Announcements and countdown (Home page)
const announcementList = document.getElementById("announcements");
if (announcementList) {
  const announcements = [
    "Registration is open now.",
    "Last date to register is 10 March 2027.",
    "Bring your college ID card."
  ];
  announcements.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    announcementList.appendChild(li);
  });

  const festDate = new Date("2027-03-15");
  const days = Math.ceil((festDate - new Date()) / (1000 * 60 * 60 * 24));
  if (days > 0) {
    document.getElementById("countdown").textContent = days + " days to go!";
  }
}

// 3. Event cards and search (Events page)
const eventList = document.getElementById("eventList");
if (eventList) {
  function showEvents(searchText) {
    eventList.innerHTML = "";
    events.forEach(function (e) {
      if (e.name.toLowerCase().includes(searchText.toLowerCase())) {
        eventList.innerHTML +=
          '<div class="card"><h3>' + e.name + "</h3>" +
          "<p>Date: " + e.date + "</p>" +
          "<p>Venue: " + e.venue + "</p>" +
          '<a class="btn" href="register.html">Register</a></div>';
      }
    });
  }

  showEvents("");
  document.getElementById("search").oninput = function () {
    showEvents(this.value);
  };
}

// 4. Registration form (Register page)
const form = document.getElementById("regForm");
if (form) {
  // fill the dropdown with event names
  events.forEach(function (e) {
    const option = document.createElement("option");
    option.textContent = e.name;
    document.getElementById("event").appendChild(option);
  });

  form.onsubmit = function (event) {
    event.preventDefault(); // stop page reload

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const selected = document.getElementById("event").value;
    const message = document.getElementById("message");

    if (name === "") {
      message.style.color = "red";
      message.textContent = "Please enter your name.";
      return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      message.style.color = "red";
      message.textContent = "Mobile number must be 10 digits.";
      return;
    }

    // save the data in the browser
    const data = JSON.parse(localStorage.getItem("registrations") || "[]");
    data.push({ name: name, email: email, phone: phone, event: selected });
    localStorage.setItem("registrations", JSON.stringify(data));

    message.style.color = "green";
    message.textContent = "Thank you " + name + "! You are registered for " + selected + ".";
    form.reset();
  };
}
