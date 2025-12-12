# 👻 Ghost Vault | Self-Destructing Secure Notes

### 🚀 Live Demo: [Create a Secret Link](https://ghost-vault.onrender.com) 
*(Replace the link above with your actual Render link)*

![Privacy](https://img.shields.io/badge/Privacy-Zero%20Knowledge-red) ![Storage](https://img.shields.io/badge/Database-In--Memory%20(RAM)-blue) ![Security](https://img.shields.io/badge/Security-One--Time--View-orange)

## 📜 Overview
**Ghost Vault** is a secure, ephemeral messaging service designed for sharing sensitive information (Passwords, API Keys, CTF Flags) that must **self-destruct** immediately after being read.

Unlike traditional apps, Ghost Vault does **NOT** use a permanent database. All secrets are stored in the server's **RAM (Volatile Memory)** and are permanently wiped instantly upon retrieval.

---

## 🔐 How It Works (The Logic)

1.  **Creation:** The user types a secret. The server generates a unique **UUID** (e.g., `a1b2-c3d4...`) and maps it to the message in memory.
2.  **Storage:** The secret sits in the RAM. It is never written to the hard disk.
3.  **Retrieval:** When the recipient opens the link, the server fetches the message.
4.  **Destruction:** Immediately after serving the message, the server performs a **Hard Delete** operation.
    * *Result:* If the user refreshes the page, the message is gone forever. 💥

---

## 🛠️ Tech Stack
* **Backend:** Node.js, Express.js.
* **Utilities:** `uuid` (For cryptographically strong ID generation).
* **Frontend:** HTML5, CSS3 (Dark/Privacy Theme), JavaScript Fetch API.
* **Hosting:** Render (Web Service).

---

## 📸 Usage Scenarios
* **Cyber Security:** Sharing CTF Flags or Private Keys securely.
* **IT Support:** Sending temporary passwords to clients.
* **Privacy Enthusiasts:** "Dead Drop" style communication.

---

## 💻 How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/ghost-vault.git](https://github.com/YOUR_USERNAME/ghost-vault.git)
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the server:**
    ```bash
    node server.js
    ```

4.  **Open in Browser:**
    Go to `http://localhost:3000`

---

## ⚠️ Disclaimer
While this project is designed for privacy, it is hosted on a public cloud (Render) for demonstration purposes. **Do not use it for highly classified or state-level secrets.** It is a Proof of Concept (PoC) for secure coding practices.

---

### 👨‍💻 Developed by [Your Name]
*Full Stack Cyber Engineer.*
