function bookAppointment() {
    window.location.href = "login.html";
}
// PATIENT REGISTRATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let age = document.getElementById("age").value;
        let gender = document.getElementById("gender").value;
        let phone = document.getElementById("phone").value;
        let email = document.getElementById("email").value.trim().toLowerCase();
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let message = document.getElementById("message");

        if (password !== confirmPassword) {
            message.style.color = "red";
            message.textContent = "Passwords do not match!";
            return;
        }

        let patients = JSON.parse(
            localStorage.getItem("patients") || "[]"
        );

        let exists = patients.some(patient => patient.email === email);

        if (exists) {
            message.style.color = "red";
            message.textContent = "Email already registered!";
            return;
        }

        let patient = {
            name: name,
            age: age,
            gender: gender,
            phone: phone,
            email: email,
            password: password
        };

        patients.push(patient);

        localStorage.setItem(
            "doctorSchedule",
            JSON.stringify(patients)
        );

        message.style.color = "green";
        message.textContent = "Registration successful!";

        registerForm.reset();

    });
}

// PATIENT LOGIN FUNCTIONALITY

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail")
                         .value.trim().toLowerCase();

        let password = document.getElementById("loginPassword").value;

        let message = document.getElementById("loginMessage");

        let patients = JSON.parse(
            localStorage.getItem("patients") || "[]"
        );

        let patient = patients.find(function(p) {
            return p.email === email &&
                   p.password === password;
        });

        if (patient) {

            localStorage.setItem(
                "currentPatient",
                JSON.stringify(patient)
            );

            message.style.color = "green";
            message.textContent = "Login successful! Welcome " + patient.name;

            alert("Login successful! Welcome " + patient.name);
            window.location.href = "dashboard.html";

        } else {

            message.style.color = "red";
            message.textContent = "Invalid email or password!";

        }

    });

}


// SHOW AND HIDE PASSWORD

const showPassword = document.getElementById("showPassword");

if (showPassword) {

    showPassword.addEventListener("change", function() {

        let password = document.getElementById("loginPassword");

        password.type = this.checked ? "text" : "password";

    });

}
// PATIENT DASHBOARD

const currentPatient = JSON.parse(
    localStorage.getItem("currentPatient") || "null"
);

if (document.getElementById("welcomeName")) {

    if (!currentPatient) {
        alert("Please login first!");
        window.location.href = "login.html";
    } else {

        document.getElementById("welcomeName").textContent =
            "Welcome, " + currentPatient.name + "!";

        document.getElementById("patientName").textContent =
            currentPatient.name;

        document.getElementById("patientEmail").textContent =
            currentPatient.email;

        document.getElementById("patientPhone").textContent =
            currentPatient.phone;

        document.getElementById("patientAge").textContent =
            currentPatient.age;

        document.getElementById("patientGender").textContent =
            currentPatient.gender;
    }
}


// LOGOUT FUNCTION

function logout() {

    localStorage.removeItem("currentPatient");

    alert("You have logged out successfully!");

    window.location.href = "login.html";
}


// DOCTOR DETAILS

const doctors = [
    {
        id: 1,
        name: "Dr. Rahul Sharma",
        department: "Cardiology",
        experience: "10 Years",
        fee: 500,
        time: "9 AM - 1 PM",
        initials: "RS"
    },
    {
        id: 2,
        name: "Dr. Priya Rao",
        department: "Dentistry",
        experience: "8 Years",
        fee: 400,
        time: "10 AM - 2 PM",
        initials: "PR"
    },
    {
        id: 3,
        name: "Dr. Arjun Kumar",
        department: "Neurology",
        experience: "12 Years",
        fee: 600,
        time: "9 AM - 12 PM",
        initials: "AK"
    },
    {
        id: 4,
        name: "Dr. Sneha Shetty",
        department: "Orthopedics",
        experience: "7 Years",
        fee: 450,
        time: "2 PM - 5 PM",
        initials: "SS"
    },
    {
        id: 5,
        name: "Dr. Kiran Patel",
        department: "General Physician",
        experience: "9 Years",
        fee: 300,
        time: "9 AM - 4 PM",
        initials: "KP"
    },
    {
        id: 6,
        name: "Dr. Ananya Das",
        department: "Cardiology",
        experience: "6 Years",
        fee: 500,
        time: "3 PM - 6 PM",
        initials: "AD"
    }
];

const doctorList = document.getElementById("doctorList");

if (doctorList) {

    const searchInput = document.getElementById("doctorSearch");
    const departmentFilter =
        document.getElementById("departmentFilter");

    function displayDoctors() {

        const search = searchInput.value.toLowerCase();
        const department = departmentFilter.value;

        const filteredDoctors = doctors.filter(doctor => {

            const matchesSearch =
                doctor.name.toLowerCase().includes(search) ||
                doctor.department.toLowerCase().includes(search);

            const matchesDepartment =
                department === "All" ||
                doctor.department === department;

            return matchesSearch && matchesDepartment;
        });

        doctorList.innerHTML = "";

        if (filteredDoctors.length === 0) {
            doctorList.innerHTML =
                '<p class="no-doctors">No doctors found.</p>';
            return;
        }

        filteredDoctors.forEach(doctor => {

            const card = document.createElement("div");
            card.className = "doctor-card";

            card.innerHTML = `
                <div class="doctor-avatar">
                    ${doctor.initials}
                </div>

                <h3>${doctor.name}</h3>

                <p><strong>Department:</strong>
                    ${doctor.department}</p>

                <p><strong>Experience:</strong>
                    ${doctor.experience}</p>

                <p><strong>Consultation Fee:</strong>
                    ₹${doctor.fee}</p>

                <p><strong>Available Time:</strong>
                    ${doctor.time}</p>

                <button type="button" class="select-doctor">
                    Select Doctor
                </button>
            `;

            card.querySelector("button").addEventListener(
                "click", function() {

                    localStorage.setItem(
                        "selectedDoctor",
                        JSON.stringify(doctor)
                    );

                    window.location.href = "appointment.html";
                }
            );

            doctorList.appendChild(card);

        });
    }

    searchInput.addEventListener("input", displayDoctors);

    departmentFilter.addEventListener(
        "change", displayDoctors
    );

    displayDoctors();
}
// APPOINTMENT BOOKING - UPDATED SYSTEM

const appointmentForm =
    document.getElementById("appointmentForm");

if (appointmentForm) {

    const doctor = JSON.parse(
        localStorage.getItem("selectedDoctor") || "null"
    );

    const patient = JSON.parse(
        localStorage.getItem("currentPatient") || "null"
    );

    const dateInput =
        document.getElementById("appointmentDate");

    const timeSelect =
        document.getElementById("appointmentTime");

    const message =
        document.getElementById("bookingMessage");

    if (!patient) {
        alert("Please login first!");
        window.location.href = "login.html";

    } else if (!doctor) {
        alert("Please select a doctor first!");
        window.location.href = "doctors.html";

    } else {

        document.getElementById("doctorName").textContent =
            doctor.name;

        document.getElementById("doctorDepartment").textContent =
            "Department: " + doctor.department;

        document.getElementById("doctorExperience").textContent =
            "Experience: " + doctor.experience;

        document.getElementById("doctorFee").textContent =
            "Consultation Fee: ₹" + doctor.fee;


        // DATE HELPERS

        function formatDate(date) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");

            return `${year}-${month}-${day}`;
        }

        const today = new Date();
        const todayString = formatDate(today);

        // Calculate one month ahead, including month-end dates

        const maxDate = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            today.getDate()
        );

        dateInput.min = todayString;
        dateInput.max = formatDate(maxDate);


        // TEMPORARY DEFAULT DOCTOR SCHEDULES
        // These are based on your previous sample timings.
        // We will make them editable in the doctor dashboard.

        const defaultSchedules = {
            1: { start: "09:00", end: "12:15" },
            2: { start: "10:00", end: "13:15" },
            3: { start: "09:00", end: "11:15" },
            4: { start: "14:00", end: "17:15" },
            5: { start: "09:00", end: "15:15" },
            6: { start: "15:00", end: "17:15" }
        };


        // CONVERT TIME TO MINUTES

        function toMinutes(time) {
            const parts = time.split(":");
            return Number(parts[0]) * 60 + Number(parts[1]);
        }


        // CONVERT MINUTES TO DISPLAY TIME

        function displayTime(minutes) {
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;

            const period = hours >= 12 ? "PM" : "AM";

            const displayHour =
                hours % 12 === 0 ? 12 : hours % 12;

            return displayHour + ":" +
                String(mins).padStart(2, "0") + " " + period;
        }
        // CONVERT DISPLAY TIME TO MINUTES
function displayToMinutes(display) {
    const [clock, period] = display.split(" ");
    let [hours, minutes] = clock.split(":").map(Number);

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
}


        // LOAD DOCTOR SCHEDULE

        function getDoctorSchedule() {
    const savedSchedule =
        localStorage.getItem("doctorSchedule");

    if (!savedSchedule) return null;

    try {
        return JSON.parse(savedSchedule);
    } catch (error) {
        console.error(error);
        return null;
    }
}

function getDoctorHolidays() {
    const schedule = getDoctorSchedule();

    return schedule && Array.isArray(schedule.holidays)
        ? schedule.holidays
        : [];
}

function getDoctorBreaks() {
    const schedule = getDoctorSchedule();

    if (!schedule) return [];

    if (Array.isArray(schedule.breaks)) {
        return schedule.breaks;
    }

    if (schedule.breakStart && schedule.breakEnd) {
        return [{
            start: schedule.breakStart,
            end: schedule.breakEnd
        }];
    }

    return [];
}




        // GENERATE 15-MINUTE SLOTS

        function loadTimeSlots() {

            timeSelect.innerHTML =
                '<option value="">Select a time slot</option>';

            const selectedDate = dateInput.value;

            if (!selectedDate) return;

            message.textContent = "";

            if (
                selectedDate < dateInput.min ||
                selectedDate > dateInput.max
            ) {
                message.style.color = "red";
                message.textContent =
                    "Appointments can only be booked within one month.";
                return;
            }


            // CHECK DOCTOR HOLIDAY

            const holidays = getDoctorHolidays();

            if (holidays.includes(selectedDate)) {

                message.style.color = "red";
                message.textContent =
                    "Doctor is unavailable on this holiday.";

                return;
            }


            const schedule = getDoctorSchedule();

            if (!schedule) {
                message.textContent =
                    "Doctor schedule is not available.";
                return;
            }


            const start = toMinutes(schedule.start);
            const end = toMinutes(schedule.end);

            const breaks = getDoctorBreaks();

            const appointments = JSON.parse(
                localStorage.getItem("appointments") || "[]"
            );


            // GENERATE SLOTS EVERY 15 MINUTES

            for (
                let current = start;
                current + 15 <= end;
                current += 15
            ) {

                const slot = displayTime(current);

                // CHECK BREAK OVERLAP

                const isBreak = breaks.some(breakTime => {

                    const breakStart =
                        toMinutes(breakTime.start);

                    const breakEnd =
                        toMinutes(breakTime.end);

                    return current < breakEnd &&
                        current + 15 > breakStart;
                });

                if (isBreak) continue;


                // CHECK EXISTING BOOKING

                const alreadyBooked = appointments.some(
                    appointment =>
                        appointment.doctorId === doctor.id &&
                        appointment.date === selectedDate &&
                        appointment.time === slot &&
                        appointment.status !== "Cancelled"
                );


                const option = document.createElement("option");

                option.value = slot;

                option.textContent = alreadyBooked
                    ? slot + " - Booked"
                    : slot;

                option.disabled = alreadyBooked;

                timeSelect.appendChild(option);
            }


            if (timeSelect.options.length === 1) {

                message.style.color = "red";
                message.textContent =
                    "No available appointments for this date.";
            }
        }


        dateInput.addEventListener("change", loadTimeSlots);
window.addEventListener("storage", function(event) {
    if (event.key === "doctorSchedule") {
        loadTimeSlots();
    }
});


        // SAVE APPOINTMENT

        appointmentForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const date = dateInput.value;
            const time = timeSelect.value;

            const reason = document.getElementById(
                "appointmentReason"
            ).value.trim();


            if (!date || !time || !reason) {

                message.style.color = "red";
                message.textContent =
                    "Please fill all details.";

                return;
            }


            // VALIDATE ONE-MONTH LIMIT AGAIN

            if (
                date < dateInput.min ||
                date > dateInput.max
            ) {

                message.style.color = "red";
                message.textContent =
                    "You can only book within one month.";

                return;
            }


            // CHECK HOLIDAY AGAIN

            if (getDoctorHolidays().includes(date)) {

                message.style.color = "red";
                message.textContent =
                    "Doctor is unavailable on this date.";

                loadTimeSlots();
                return;
            }


            let appointments = JSON.parse(
                localStorage.getItem("appointments") || "[]"
            );


            // CHECK DUPLICATE BOOKING AGAIN

            const alreadyBooked = appointments.some(
                appointment =>
                    appointment.doctorId === doctor.id &&
                    appointment.date === date &&
                    appointment.time === time &&
                    appointment.status !== "Cancelled"
            );


            if (alreadyBooked) {

                message.style.color = "red";
                message.textContent =
                    "Sorry! This time slot is already booked.";

                loadTimeSlots();
                return;
            }


            // CHECK BREAK AGAIN

            const selectedMinutes = displayToMinutes(
                timeSelect.value);

            const isBreak = getDoctorBreaks().some(b => {

                return selectedMinutes < toMinutes(b.end) &&
                    selectedMinutes + 15 > toMinutes(b.start);
            });

            if (isBreak) {

                message.style.color = "red";
                message.textContent =
                    "This time falls during the doctor's break.";

                loadTimeSlots();
                return;
            }


            // CREATE APPOINTMENT

            const appointment = {

                id: "APT" + Date.now(),

                patientName: patient.name,
                patientEmail: patient.email,
                patientPhone: patient.phone,

                doctorId: doctor.id,
                doctorName: doctor.name,
                department: doctor.department,

                fee: doctor.fee,

                date: date,
                time: time,
                reason: reason,

                status: "Confirmed",
                priority: "Normal",
                queuePosition: null,
                notification: ""
            };


            appointments.push(appointment);

            localStorage.setItem(
                "appointments",
                JSON.stringify(appointments)
            );

            localStorage.setItem(
                "latestAppointment",
                JSON.stringify(appointment)
            );

            window.location.href = "confirmation.html";

        });
    }
}
// APPOINTMENT CONFIRMATION

const confirmId = document.getElementById("confirmId");

if (confirmId) {

    const appointment = JSON.parse(
        localStorage.getItem("latestAppointment") || "null"
    );

    const patient = JSON.parse(
        localStorage.getItem("currentPatient") || "null"
    );

    if (!patient || !appointment ||
        appointment.patientEmail !== patient.email) {

        alert("Please login and book an appointment first!");
        window.location.href = "login.html";

    } else {

        document.getElementById("confirmId").textContent =
            appointment.id;

        document.getElementById("confirmPatient").textContent =
            appointment.patientName;

        document.getElementById("confirmDoctor").textContent =
            appointment.doctorName;

        document.getElementById("confirmDepartment").textContent =
            appointment.department;

        document.getElementById("confirmDate").textContent =
            appointment.date;

        document.getElementById("confirmTime").textContent =
            appointment.time;

        document.getElementById("confirmFee").textContent =
            appointment.fee;

        document.getElementById("confirmReason").textContent =
            appointment.reason;
    }
}

// MY APPOINTMENTS PAGE

(function () {

    const appointmentList =
        document.getElementById("appointmentList");

    if (!appointmentList) return;

    const patient = JSON.parse(
        localStorage.getItem("currentPatient") || "null"
    );

    if (!patient) {
        alert("Please login to view your appointments.");
        window.location.href = "login.html";
        return;
    }

    function createDetail(label, value) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + ": ";
        p.appendChild(strong);
        p.appendChild(document.createTextNode(value || "Not provided"));

        return p;
    }

    function showAppointments() {

        const allAppointments = JSON.parse(
            localStorage.getItem("appointments") || "[]"
        );

        const myAppointments = allAppointments.filter(
            appointment =>
                appointment.patientEmail === patient.email
        );

        const confirmed = myAppointments.filter(
            appointment => appointment.status === "Confirmed"
        ).length;

        const cancelled = myAppointments.filter(
            appointment => appointment.status === "Cancelled"
        ).length;

        document.getElementById("totalCount").textContent =
            myAppointments.length;

        document.getElementById("confirmedCount").textContent =
            confirmed;

        document.getElementById("cancelledCount").textContent =
            cancelled;

        appointmentList.replaceChildren();

        if (myAppointments.length === 0) {
            const message = document.createElement("div");
            message.className = "no-appointments";
            message.textContent =
                "You have not booked any appointments yet.";
            appointmentList.appendChild(message);
            return;
        }

        myAppointments.slice().reverse().forEach(appointment => {

            const card = document.createElement("div");
            card.className = "my-appointment-card";

            const heading = document.createElement("h2");
            heading.textContent = appointment.doctorName;
            card.appendChild(heading);

            card.appendChild(createDetail(
                "Appointment ID", appointment.id
            ));

            card.appendChild(createDetail(
                "Department", appointment.department
            ));

            card.appendChild(createDetail(
                "Date", appointment.date
            ));

            card.appendChild(createDetail(
                "Time", appointment.time
            ));

            card.appendChild(createDetail(
                "Consultation Fee", "₹" + appointment.fee
            ));

            card.appendChild(createDetail(
                "Reason", appointment.reason
            ));

            const statusLine = document.createElement("p");
            const statusLabel = document.createElement("strong");
            statusLabel.textContent = "Status: ";

            const status = document.createElement("span");
            status.className = "appointment-status";
            status.textContent = appointment.status;

            if (appointment.status === "Cancelled") {
                status.classList.add("cancelled");
            } else if (appointment.status === "Completed") {
                status.classList.add("completed");
            }

            statusLine.append(statusLabel, status);
            card.appendChild(statusLine);

            if (appointment.status === "Confirmed") {

                const cancelButton =
                    document.createElement("button");

                cancelButton.className =
                    "cancel-appointment-button";

                cancelButton.textContent = "Cancel Appointment";

                cancelButton.addEventListener("click", function () {

                    const confirmCancel = confirm(
                        "Are you sure you want to cancel this appointment?"
                    );

                    if (!confirmCancel) return;

                    const updatedAppointments =
                        JSON.parse(
                            localStorage.getItem("appointments") || "[]"
                        );

                    const index = updatedAppointments.findIndex(
                        item => item.id === appointment.id &&
                        item.patientEmail === patient.email
                    );

                    if (index !== -1 &&
                        updatedAppointments[index].status === "Confirmed") {

                        updatedAppointments[index].status = "Cancelled";

                        localStorage.setItem(
                            "appointments",
                            JSON.stringify(updatedAppointments)
                        );

                        showAppointments();
                    }
                });

                card.appendChild(cancelButton);
            }

            appointmentList.appendChild(card);
        });
    }

    showAppointments();

})();
// CANCEL APPOINTMENT

function cancelAppointment(id) {

    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    let appointment = appointments.find(
        item => item.id === id
    );

    if (appointment) {
        appointment.status = "Cancelled";

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );

        alert("Appointment cancelled successfully!");

        location.reload();
    }
}

// ADMIN DASHBOARD FUNCTIONALITY

const adminLoginForm =
    document.getElementById("adminLoginForm");

if (adminLoginForm) {

    const loginSection =
        document.getElementById("adminLoginSection");

    const dashboard =
        document.getElementById("adminDashboard");

    const logoutButton =
        document.getElementById("adminLogout");

    // DEMO ADMIN LOGIN

    function showAdminDashboard() {

        loginSection.hidden = true;
        dashboard.hidden = false;
        logoutButton.hidden = false;

        loadAdminData();
    }

    if (sessionStorage.getItem("adminLoggedIn") === "true") {
        showAdminDashboard();
    }

    adminLoginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("adminEmail").value.trim();

        const password =
            document.getElementById("adminPassword").value;

        const message =
            document.getElementById("adminLoginMessage");

        if (email === "admin@citycare.com" &&
            password === "admin123") {

            sessionStorage.setItem("adminLoggedIn", "true");

            message.style.color = "green";
            message.textContent = "Admin login successful!";

            showAdminDashboard();

        } else {

            message.style.color = "red";
            message.textContent = "Invalid admin email or password!";

        }
    });

    // LOAD ADMIN INFORMATION

    function loadAdminData() {

        const patients = JSON.parse(
            localStorage.getItem("patients") || "[]"
        );

        const appointments = JSON.parse(
            localStorage.getItem("appointments") || "[]"
        );

        const doctorCount = 6;

        document.getElementById("adminPatients").textContent =
            patients.length;

        document.getElementById("adminDoctors").textContent =
            doctorCount;

        document.getElementById("adminAppointments").textContent =
            appointments.length;

        document.getElementById("adminConfirmed").textContent =
            appointments.filter(
                a => a.status === "Confirmed"
            ).length;

        document.getElementById("adminCancelled").textContent =
            appointments.filter(
                a => a.status === "Cancelled"
            ).length;

        displayAdminAppointments(appointments);
    }

    // DISPLAY ALL APPOINTMENTS

    function displayAdminAppointments(appointments) {

        const list =
            document.getElementById("adminAppointmentList");

        list.replaceChildren();

        if (appointments.length === 0) {

            const empty = document.createElement("div");

            empty.className = "admin-empty";
            empty.textContent = "No appointments available.";

            list.appendChild(empty);
            return;
        }

        appointments.forEach(appointment => {

            const card =
                document.createElement("div");

            card.className = "admin-appointment-card";

            function addDetail(label, value) {

                const p = document.createElement("p");
                const strong = document.createElement("strong");

                strong.textContent = label + ": ";

                p.appendChild(strong);
                p.appendChild(
                    document.createTextNode(value || "")
                );

                card.appendChild(p);
            }

            const heading = document.createElement("h3");

            heading.textContent = appointment.patientName;

            card.appendChild(heading);

            addDetail("Appointment ID", appointment.id);
            addDetail("Patient Email", appointment.patientEmail);
            addDetail("Doctor", appointment.doctorName);
            addDetail("Department", appointment.department);
            addDetail("Date", appointment.date);
            addDetail("Time", appointment.time);
            addDetail("Fee", "₹" + appointment.fee);
            addDetail("Reason", appointment.reason);

            const label = document.createElement("label");

            label.textContent = "Appointment Status: ";

            const select = document.createElement("select");

            ["Confirmed", "Completed", "Cancelled"].forEach(
                status => {

                    const option =
                        document.createElement("option");

                    option.value = status;
                    option.textContent = status;

                    select.appendChild(option);
                }
            );

            select.value = appointment.status;

            label.appendChild(select);
            card.appendChild(label);

            const updateButton =
                document.createElement("button");

            updateButton.className = "admin-update-button";
            updateButton.textContent = "Update Status";

            updateButton.addEventListener("click", function() {

                const updatedAppointments = JSON.parse(
                    localStorage.getItem("appointments") || "[]"
                );

                const index = updatedAppointments.findIndex(
                    a => a.id === appointment.id
                );

                if (index !== -1) {

                    updatedAppointments[index].status =
                        select.value;

                    localStorage.setItem(
                        "appointments",
                        JSON.stringify(updatedAppointments)
                    );

                    alert("Appointment status updated!");

                    loadAdminData();
                }
            });

            card.appendChild(updateButton);

            list.appendChild(card);
        });
    }

}


// ADMIN LOGOUT

function adminLogout() {

    sessionStorage.removeItem("adminLoggedIn");

    alert("Admin logged out successfully!");

    window.location.href = "admin.html";
}
// DOCTOR ACCOUNTS

const doctorAccounts = [
    {
        id: 1,
        name: "Dr. Rahul Sharma",
        email: "rahul@citycare.com",
        password: "Doctor123",
        department: "Cardiology"
    },
    {
        id: 2,
        name: "Dr. Priya Rao",
        email: "priya@citycare.com",
        password: "Doctor123",
        department: "Dentistry"
    },
    {
        id: 3,
        name: "Dr. Arjun Kumar",
        email: "arjun@citycare.com",
        password: "Doctor123",
        department: "Neurology"
    },
    {
        id: 4,
        name: "Dr. Sneha Shetty",
        email: "sneha@citycare.com",
        password: "Doctor123",
        department: "Orthopedics"
    },
    {
        id: 5,
        name: "Dr. Kiran Patel",
        email: "kiran@citycare.com",
        password: "Doctor123",
        department: "General Physician"
    },
    {
        id: 6,
        name: "Dr. Ananya Das",
        email: "ananya@citycare.com",
        password: "Doctor123",
        department: "Cardiology"
    }
];


// DOCTOR LOGIN

const doctorLoginForm =
    document.getElementById("doctorLoginForm");

if (doctorLoginForm) {

    doctorLoginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("doctorEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("doctorPassword")
            .value;

        const message =
            document.getElementById("doctorLoginMessage");

        const doctor = doctorAccounts.find(function(item) {
            return item.email === email &&
                   item.password === password;
        });

        if (doctor) {

            // Do not store the password in the login session
            const doctorSession = {
                id: doctor.id,
                name: doctor.name,
                email: doctor.email,
                department: doctor.department
            };

            localStorage.setItem(
                "currentDoctor",
                JSON.stringify(doctorSession)
            );

            message.style.color = "green";
            message.textContent = "Login successful!";

            window.location.href = "doctor-dashboard.html";

        } else {

            message.style.color = "red";
            message.textContent =
                "Invalid doctor email or password!";

        }

    });
}
// DOCTOR DASHBOARD FUNCTIONALITY

(function () {

    const appointmentTable =
        document.getElementById("doctorAppointmentList");

    if (!appointmentTable) return;

    const doctor = JSON.parse(
        localStorage.getItem("currentDoctor") || "null"
    );

    // Check doctor login

    if (!doctor) {
        alert("Please login as a doctor first!");
        window.location.href = "doctor-login.html";
        return;
    }

    // Display doctor details

    document.getElementById("doctorWelcome").textContent =
        "Welcome, " + doctor.name;

    document.getElementById("doctorDepartment").textContent =
        "Department: " + doctor.department;


    // Display patient appointments

    function loadDoctorAppointments() {

        const allAppointments = JSON.parse(
            localStorage.getItem("appointments") || "[]"
        );

        // Show only appointments belonging to this doctor

        const myAppointments = allAppointments.filter(
            appointment => appointment.doctorId === doctor.id
        );

        const totalPatients = new Set(
            myAppointments.map(item => item.patientEmail)
        ).size;

        const confirmed = myAppointments.filter(
            item => item.status === "Confirmed"
        ).length;

        const completed = myAppointments.filter(
            item => item.status === "Completed"
        ).length;

        document.getElementById("doctorTotalPatients").textContent =
            totalPatients;

        document.getElementById("doctorConfirmed").textContent =
            confirmed;

        document.getElementById("doctorCompleted").textContent =
            completed;

        appointmentTable.replaceChildren();

        if (myAppointments.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 7;
            cell.textContent =
                "No patient appointments available.";

            cell.style.textAlign = "center";

            row.appendChild(cell);
            appointmentTable.appendChild(row);

            return;
        }

        myAppointments.forEach(appointment => {

            const row = document.createElement("tr");

            function addCell(value) {
                const cell = document.createElement("td");
                cell.textContent = value || "Not provided";
                row.appendChild(cell);
                return cell;
            }

            addCell(appointment.patientName);

            // Patient contact email

            addCell(appointment.patientEmail);

            addCell(appointment.date);

            addCell(appointment.time);

            const problemCell = addCell(appointment.reason);
            problemCell.className = "problem-cell";

            const statusCell = addCell(appointment.status);

            const actionCell = document.createElement("td");

            if (appointment.status === "Confirmed") {

                const completeButton =
                    document.createElement("button");

                completeButton.textContent =
                    "Mark Completed";

                completeButton.className =
                    "complete-button";

                completeButton.addEventListener(
                    "click", function () {

                        const confirmAction = confirm(
                            "Mark this appointment as completed?"
                        );

                        if (!confirmAction) return;

                        let updatedAppointments = JSON.parse(
                            localStorage.getItem("appointments") || "[]"
                        );

                        const index = updatedAppointments.findIndex(
                            item =>
                                item.id === appointment.id &&
                                item.doctorId === doctor.id
                        );

                        if (index !== -1 &&
                            updatedAppointments[index].status === "Confirmed") {

                            updatedAppointments[index].status =
                                "Completed";

                            localStorage.setItem(
                                "appointments",
                                JSON.stringify(updatedAppointments)
                            );

                            loadDoctorAppointments();
                        }
                    }
                );

                actionCell.appendChild(completeButton);
                // NOT ARRIVED BUTTON
const absentButton = document.createElement("button");

absentButton.textContent = "Not Arrived";
absentButton.style.backgroundColor = "red";
absentButton.style.color = "white";

absentButton.addEventListener("click", function () {

    let allAppointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    const index = allAppointments.findIndex(
        a => a.id === appointment.id
    );

    if (index === -1) return;

    // Change patient status
    allAppointments[index].status = "Not Arrived";

    // Move patient to the last position
    const patient = allAppointments.splice(index, 1)[0];
    allAppointments.push(patient);

    // Save updated appointments
    localStorage.setItem(
        "appointments",
        JSON.stringify(allAppointments)
    );

    alert("Patient marked as Not Arrived and moved to the last position.");

    loadDoctorAppointments();
});

actionCell.appendChild(absentButton);



            } else {

                actionCell.textContent = "No action available";
            }
        
            row.appendChild(actionCell);

            appointmentTable.appendChild(row);

        });

    }

    loadDoctorAppointments();

})();


// DOCTOR LOGOUT

function doctorLogout() {

    localStorage.removeItem("currentDoctor");

    alert("Doctor logged out successfully!");

    window.location.href = "doctor-login.html";
}

// MANAGER LOGIN

const managerLoginForm =
    document.getElementById("managerLoginForm");

if (managerLoginForm) {

    managerLoginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("managerEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("managerPassword")
            .value;

        const message =
            document.getElementById("managerLoginMessage");

        if (
            email === "manager@citycare.com" &&
            password === "Manager123"
        ) {

            localStorage.setItem(
                "currentManager",
                JSON.stringify({
                    name: "Hospital Manager",
                    email: email,
                    role: "manager"
                })
            );

            window.location.href = "manager-dashboard.html";

        } else {

            message.style.color = "red";
            message.textContent = "Invalid manager login details!";

        }

    });
}

// MANAGER DASHBOARD FUNCTIONALITY

(function () {

    const table = document.getElementById(
        "managerAppointmentList"
    );

    if (!table) return;

    const manager = JSON.parse(
        localStorage.getItem("currentManager") || "null"
    );

    if (!manager || manager.role !== "manager") {
        alert("Please login as manager!");
        window.location.href = "manager-login.html";
        return;
    }

    document.getElementById("managerWelcome").textContent =
        "Welcome, " + manager.name;

    const appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    const patients = JSON.parse(
        localStorage.getItem("patients") || "[]"
    );

    const doctors = [
        "Dr. Rahul Sharma",
        "Dr. Priya Rao",
        "Dr. Arjun Kumar",
        "Dr. Sneha Shetty",
        "Dr. Kiran Patel",
        "Dr. Ananya Das"
    ];

    document.getElementById("totalPatients").textContent =
        patients.length;

    document.getElementById("totalDoctors").textContent =
        doctors.length;

    document.getElementById("totalAppointments").textContent =
        appointments.length;

    document.getElementById("confirmedAppointments").textContent =
        appointments.filter(a => a.status === "Confirmed").length;

    document.getElementById("cancelledAppointments").textContent =
        appointments.filter(a => a.status === "Cancelled").length;

    document.getElementById("completedAppointments").textContent =
        appointments.filter(a => a.status === "Completed").length;

    table.replaceChildren();

    if (appointments.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No appointments available.";
        row.appendChild(cell);
        table.appendChild(row);
    }

    appointments.forEach(appointment => {

        const row = document.createElement("tr");

        [
            appointment.patientName,
            appointment.doctorName,
            appointment.department,
            appointment.date,
            appointment.time,
            appointment.reason,
            appointment.status
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value || "Not provided";
            row.appendChild(cell);

        });

        table.appendChild(row);

    });

})();


// MANAGER LOGOUT

function managerLogout() {

    localStorage.removeItem("currentManager");

    window.location.href = "manager-login.html";
}

// =====================================
// DOCTOR SCHEDULE MANAGEMENT
// =====================================

const DOCTOR_SCHEDULE_KEY = "doctorSchedule";

let doctorHolidays = [];

// Add break timing
document.getElementById("addDoctorBreak")?.addEventListener("click", function () {

    const start = document.getElementById("breakStart").value;
    const end = document.getElementById("breakEnd").value;

    if (!start || !end || start >= end) {
        alert("Please enter valid break timings");
        return;
    }

    document.getElementById("doctorBreakList").innerHTML =
        `<li>Break: ${start} to ${end}</li>`;

    alert("Break timing added successfully");
});

// Add holiday
document.getElementById("addDoctorHoliday")?.addEventListener("click", function () {

    const date = document.getElementById("doctorHolidayDate").value;

    if (!date) {
        alert("Please select holiday date");
        return;
    }

    if (doctorHolidays.includes(date)) {
        alert("Holiday already added");
        return;
    }

    doctorHolidays.push(date);
    displayDoctorHolidays();
});

// Display holidays
function displayDoctorHolidays() {

    const list = document.getElementById("doctorHolidayList");

    if (!list) return;

    list.innerHTML = "";

    doctorHolidays.forEach((date, index) => {

        const li = document.createElement("li");
        li.textContent = date + " ";

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.onclick = function () {
            doctorHolidays.splice(index, 1);
            displayDoctorHolidays();
        };

        li.appendChild(remove);
        list.appendChild(li);
    });
}

// Save doctor schedule
document.getElementById("saveDoctorSchedule")?.addEventListener("click", function () {

    const start = document.getElementById("doctorStartTime").value;
    const end = document.getElementById("doctorEndTime").value;

    const breakStart = document.getElementById("breakStart").value;
    const breakEnd = document.getElementById("breakEnd").value;

    if (!start || !end || start >= end) {
        alert("Please enter valid working hours");
        return;
    }

    if ((breakStart || breakEnd) &&
        (!breakStart || !breakEnd ||
        breakStart >= breakEnd ||
        breakStart < start ||
        breakEnd > end)) {

        alert("Invalid lunch break timings");
        return;
    }

    const schedule = {
        start: start,
        end: end,
        breakStart: breakStart,
        breakEnd: breakEnd,
        holidays: doctorHolidays
    };

    localStorage.setItem(
        DOCTOR_SCHEDULE_KEY,
        JSON.stringify(schedule)
    );

    document.getElementById("scheduleMessage").textContent =
        "Schedule saved successfully!";

    alert("Doctor schedule saved successfully!");
});

// Load saved schedule
function loadDoctorScheduleData() {

    const saved = localStorage.getItem(DOCTOR_SCHEDULE_KEY);

    if (!saved) return;

    const schedule = JSON.parse(saved);

    document.getElementById("doctorStartTime").value = schedule.start;
    document.getElementById("doctorEndTime").value = schedule.end;

    document.getElementById("breakStart").value = schedule.breakStart || "";
    document.getElementById("breakEnd").value = schedule.breakEnd || "";

    doctorHolidays = schedule.holidays || [];

    displayDoctorHolidays();

    if (schedule.breakStart && schedule.breakEnd) {
        document.getElementById("doctorBreakList").innerHTML =
            `<li>Break: ${schedule.breakStart} to ${schedule.breakEnd}</li>`;
    }
}

// Initialize doctor schedule
document.addEventListener("DOMContentLoaded", function () {
    loadDoctorScheduleData();
});
function markPatientNoShow(appointmentId) {

    let appointments = JSON.parse(
        localStorage.getItem("appointments") || "[]"
    );

    const index = appointments.findIndex(
        a => a.id === appointmentId
    );

    if (index === -1) {
        alert("Appointment not found!");
        return;
    }

    const appointment = appointments[index];

    // Find the last queue position for this doctor and date
    const sameQueue = appointments.filter(a =>
        a.doctorId === appointment.doctorId &&
        a.date === appointment.date &&
        a.status !== "Cancelled" &&
        a.id !== appointmentId
    );

    const lastPosition = sameQueue.reduce(
        (max, a) => Math.max(max, Number(a.queuePosition) || 0),
        0
    );

    // Move patient to last position
    appointment.queuePosition = lastPosition + 1;
    appointment.status = "No Show - Moved to Last";
    appointment.noShow = true;

    appointment.notification =
        "You missed your appointment. You have been moved to the last position in the queue.";

    appointments[index] = appointment;

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    alert(
        "Patient moved to last queue position: " +
        appointment.queuePosition
    );

    // Prepare SMS notification
    const smsMessage =
        "City Care Hospital: You missed your appointment. " +
        "You have been moved to queue position " +
        appointment.queuePosition + ". Please contact the hospital.";

    console.log("SMS to:", appointment.patientPhone);
    console.log("SMS message:", smsMessage);

    // Refresh doctor dashboard
    location.reload();
}
