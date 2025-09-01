// Firebase configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// TODO: Replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBICAGQGbMlrVvSopsInKJ9tVjJ93rDglc",
  authDomain: "arc-justice.firebaseapp.com",
  databaseURL: "https://arc-justice-default-rtdb.firebaseio.com",
  projectId: "arc-justice",
  storageBucket: "arc-justice.firebasestorage.app",
  messagingSenderId: "198911594181",
  appId: "1:198911594181:web:d70904a7a71cd9538d6aac"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const main = document.getElementById('main-content');

// ---------- Report Form ----------
document.getElementById('btn-report').addEventListener('click', () => {
    main.innerHTML = `
        <h2>Submit a Report</h2>
        <form action="https://formspree.io/f/mqadldbb" method="POST">
            <input type="text" name="firstName" placeholder="First Name" required>
            <input type="text" name="lastName" placeholder="Last Name" required>
            <input type="email" name="email" placeholder="Email" required>
            <input type="tel" name="phone" placeholder="Phone Number" required>
            <textarea name="details" placeholder="Report Details" required></textarea>
            <input type="submit" value="Submit Report">
        </form>
    `;
});

// ---------- Exposed Section ----------
document.getElementById('btn-exposed').addEventListener('click', () => {
    main.innerHTML = `
        <h2>Exposed Bullies</h2>
        <p>No exposed profiles yet.</p>
    `;
});

// ---------- Public Chat ----------
document.getElementById('btn-chat').addEventListener('click', () => {
    main.innerHTML = `
        <h2>Public Chat</h2>
        <input type="text" id="nickname" placeholder="Enter nickname">
        <div id="chat-box" style="border:1px solid #ff1a1a; height:300px; overflow-y:scroll; padding:1rem; margin-bottom:1rem;"></div>
        <input type="text" id="chat-message" placeholder="Type message">
        <button id="send-chat">Send</button>
    `;

    const chatBox = document.getElementById('chat-box');
    const sendBtn = document.getElementById('send-chat');

    sendBtn.addEventListener('click', () => {
        const nickname = document.getElementById('nickname').value || 'Anonymous';
        const message = document.getElementById('chat-message').value;
        if (!message) return;

        push(ref(db, 'chat'), {
            nickname: nickname,
            message: message,
            timestamp: Date.now()
        });
        document.getElementById('chat-message').value = '';
    });

    onValue(ref(db, 'chat'), (snapshot) => {
        chatBox.innerHTML = '';
        snapshot.forEach(child => {
            const data = child.val();
            const msg = document.createElement('p');
            msg.textContent = `${data.nickname}: ${data.message}`;
            chatBox.appendChild(msg);
            chatBox.scrollTop = chatBox.scrollHeight;
        });
    });
});

// ---------- Council Dashboard ----------
document.getElementById('btn-council').addEventListener('click', () => {
    main.innerHTML = `
        <h2>Council Dashboard</h2>
        <ul>
            <li>Total Reports: <span id="total-reports">0</span></li>
            <li>Resolved Cases: <span id="resolved-cases">0</span></li>
            <li>Active Council Members: <span id="active-members">0</span></li>
        </ul>
    `;

    onValue(ref(db, 'reports'), (snapshot) => {
        document.getElementById('total-reports').textContent = snapshot.size || 0;
    });

    onValue(ref(db, 'resolved'), (snapshot) => {
        document.getElementById('resolved-cases').textContent = snapshot.size || 0;
    });

    onValue(ref(db, 'members'), (snapshot) => {
        document.getElementById('active-members').textContent = snapshot.size || 0;
    });
});

// ---------- Apply Form ----------
document.getElementById('btn-apply').addEventListener('click', () => {
    main.innerHTML = `
        <h2>Apply to Join Council</h2>
        <form action="https://formspree.io/f/mrbalrbn" method="POST">
            <input type="text" name="firstName" placeholder="First Name" required>
            <input type="text" name="lastName" placeholder="Last Name" required>
            <input type="email" name="email" placeholder="Email" required>
            <input type="tel" name="phone" placeholder="Phone Number" required>
            <input type="number" name="age" placeholder="Age" required>
            <textarea name="details" placeholder="Additional Information" required></textarea>
            <input type="submit" value="Submit Application">
        </form>
    `;
});
