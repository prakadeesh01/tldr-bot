<p align="center">
  <img src="assets/header.jpg" alt="TL;DR Bot Banner" width="1200"/>
</p>

# 🤖 TL;DR Bot — Summarize Text from Any Webpage

**TL;DR Bot** is a Chrome extension that lets you highlight text on any webpage and instantly get a summary in a draggable floating panel — powered by a FastAPI backend hosted on Hugging Face Spaces.

---

## 🚀 Installation Instructions (Local Setup)

### 🧩 Chrome Extension (Manual Installation)

1. **Download the Extension Folder**
   - **Clone the repository** or [**download it as a ZIP**](https://github.com/prakadeesh01/tldr-bot/archive/refs/heads/main.zip) to get started.
   - Extract the folder to a known location (e.g., `Downloads`)

2. **Install the Extension Manually**
   - Open **[chrome://extensions](chrome://extensions)** in your browser
   - Enable **Developer Mode** (toggle at the top right)
   - Click **“Load unpacked”** and select the **"extension/"** folder

3. **How to Use**
   - Highlight any text on a webpage  
   - Wait for the **"Summarize 🤖"** button to appear  
   - Click it to generate a summary  
   - A floating panel will display the summarized content

4. **Permissions Required**
   - Access to the active tab (for content script injection)
   - Internet access (to contact the backend API)

---

### 🌐 Backend API (Hosted on Hugging Face Spaces)

The extension communicates with a FastAPI backend hosted on Hugging Face Spaces:  
🔗 [https://pragi007-tldr-bot-server.hf.space](https://pragi007-tldr-bot-server.hf.space)

> ✅ No local backend setup is required — the extension works out of the box with the hosted API!


## ✨ Features

- ✅ Right-click or highlight text to trigger summarization
- ✅ Floating summary panel with **Copy**, **Collapse**, and **Close** buttons
- ✅ Fast and minimal summarization powered by Hugging Face Transformers
- ✅ Designed with latency and resource constraints in mind

---

## 🖼️ Demo & Screenshots

### 🔄 Summary in Action
[🎥 Watch Demo (assets/tldr.mp4)](assets/tldr_demo.mp4)

### 🪟 Popup UI
![Popup Demo](assets/popup_demo.png)

---

## 🗂️ Project Structure

```
tldr_bot/
├── backend/       # FastAPI app (for summarization)
├── extension/     # Chrome Extension files (JS, HTML, CSS)
├── assets/        # Demo video and screenshots
├── LICENSE
└── README.md
```

---

## 🧪 Notes

> This was a prototype built to explore the **full development and deployment pipeline**: Chrome Extensions, FastAPI, Hugging Face Spaces, and UX with floating panels.  
> The model was selected to reduce latency and size. **Summarization results may not always be perfect** — this is a learning-focused project.

---

## 🙏 Acknowledgements

- Extension icon: [Search Book](https://icons8.com/icon/Li65dcGmOFCr/search-book) by [Icons8](https://icons8.com)

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

