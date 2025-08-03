let button = null;
let lastSelection = "";
let lastClientX = 0;
let lastClientY = 0;

document.addEventListener("mouseup", (event) => {
  const selectedText = window.getSelection().toString().trim();

  if (selectedText.length > 0 && selectedText !== lastSelection) {
    lastSelection = selectedText;
    lastClientX = event.clientX;
    lastClientY = event.clientY;

    const oldButton = document.getElementById("tldr-summarize-btn");
    if (oldButton) oldButton.remove();

    button = document.createElement("button");
    button.id = "tldr-summarize-btn";
    button.textContent = "Summarize 🤖";
    Object.assign(button.style, {
      all: "unset",
      position: "fixed",
      top: `${event.clientY + 10}px`,
      left: `${event.clientX + 10}px`,
      zIndex: 9999,
      backgroundColor: "#4CAF50",
      color: "#ffffff",
      fontWeight: "600",
      fontSize: "14px",
      fontFamily: "Arial, sans-serif",
      padding: "8px 12px",
      borderRadius: "8px",
      cursor: "pointer",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.15)",
      border: "none",
      lineHeight: "1",
      userSelect: "none"
    });

    button.addEventListener("click", async () => {
      const wordCount = selectedText.trim().split(/\s+/).length;
      if (wordCount < 10) {
        alert("⛔ Please select at least 10 words for summarization.");
        return;
      }

      button.remove();
      button = null;

      const existingHost = document.querySelector(".tldr-shadow-host");
      if (existingHost) existingHost.remove();

      const host = document.createElement("div");
      host.className = "tldr-shadow-host";
      Object.assign(host.style, {
        position: "fixed",
        top: `${lastClientY + 20}px`,
        left: `${lastClientX}px`,
        zIndex: 10000,
        width: "320px",
        cursor: "grab"
      });

      document.body.appendChild(host);
      const shadowRoot = host.attachShadow({ mode: "open" });

      const panel = document.createElement("div");
      panel.innerHTML = `
        <style>
          .draggable {
            background: white;
            padding: 16px;
            border-radius: 12px;
            box-shadow: 0 0 12px rgba(0, 0, 0, 0.15);
            font-size: 14px;
            color: #333;
            user-select: none;
            font-family: sans-serif;
            position: relative;
            resize: both;
            overflow: auto;
            min-width: 200px;
            min-height: 100px;
          }

          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 6px;
            margin-bottom: 8px;
          }

          .header-title {
            font-weight: bold;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            flex-grow: 1;
          }

          .controls {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-shrink: 0;
          }

          .controls button {
            background: #eee;
            border: none;
            padding: 4px 8px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12px;
            white-space: nowrap;
          }

          .summary-content {
            margin-top: 4px;
          }

          .collapsed {
            max-height: 60px;
            overflow: hidden;
            position: relative;
          }

          .collapsed::after {
            content: "...";
            position: absolute;
            bottom: 0;
            right: 0;
            background: white;
            padding-left: 8px;
          }

          .resize-handle {
            position: absolute;
            width: 14px;
            height: 14px;
            right: 2px;
            bottom: 2px;
            cursor: se-resize;
            background: transparent;
            border-right: 2px solid #ccc;
            border-bottom: 2px solid #ccc;
          }
        </style>

        <div class="draggable">
          <div class="header">
            <div class="header-title">📝 Summary</div>
            <div class="controls">
              <button id="copy-btn">📋</button>
              <button id="toggle-btn">Collapse ⬇️</button>
              <button id="close-btn">❌</button>
            </div>
          </div>
          <div id="summary-content" class="summary-content">⏳ Summarizing...</div>
          <div class="resize-handle"></div>
        </div>
      `;

      shadowRoot.appendChild(panel);

      const closeBtn = shadowRoot.getElementById("close-btn");
      const toggleBtn = shadowRoot.getElementById("toggle-btn");
      const copyBtn = shadowRoot.getElementById("copy-btn");
      const summaryContent = shadowRoot.getElementById("summary-content");
      const container = panel.querySelector(".draggable");
      const resizeHandle = panel.querySelector(".resize-handle");

      summaryContent.textContent = "⏳ Counting tokens...";
      let tokenCount = 0;

      try {
        const tokenRes = await fetch("https://pragi007-tldr-bot-server.hf.space/count-tokens", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: selectedText })
        });
        const tokenData = await tokenRes.json();
        tokenCount = tokenData.tokens;
        summaryContent.innerHTML = `🧮 Token count: ${tokenCount} / 1024<br><br><span id="loading">⏳ Summarizing...</span>`;
      } catch (err) {
        summaryContent.textContent = "⚠️ Failed to count tokens. Summarizing anyway...";
      }

      try {
        const response = await fetch("https://pragi007-tldr-bot-server.hf.space/summarize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: selectedText })
        });
        const data = await response.json();
        summaryContent.innerHTML = `🧮 Token count: ${tokenCount} / 1024<br><br>${data.summary || "⚠️ Failed to generate summary."}`;
      } catch (err) {
        summaryContent.textContent = "❌ Error generating summary.";
      }

      let collapsed = false;
      toggleBtn.addEventListener("click", () => {
        collapsed = !collapsed;
        if (collapsed) {
          summaryContent.classList.add("collapsed");
          container.style.resize = "none";
          container.style.overflow = "hidden";
          resizeHandle.style.display = "none";
          toggleBtn.textContent = "Expand ⬆️";
        } else {
          summaryContent.classList.remove("collapsed");
          container.style.resize = "both";
          container.style.overflow = "auto";
          resizeHandle.style.display = "block";
          toggleBtn.textContent = "Collapse ⬇️";
        }
      });

      closeBtn.addEventListener("click", () => {
        host.remove();
      });

      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(summaryContent.textContent).then(() => {
          copyBtn.textContent = "✅";
          setTimeout(() => (copyBtn.textContent = "📋"), 1000);
        });
      });

      let isResizing = false;
      resizeHandle.addEventListener("mousedown", (e) => {
        e.preventDefault();
        isResizing = true;
        e.stopPropagation();
      });

      window.addEventListener("mousemove", (e) => {
        if (!isResizing) return;
        const rect = host.getBoundingClientRect();
        const newWidth = e.clientX - rect.left;
        const newHeight = e.clientY - rect.top;
        if (newWidth > 150) container.style.width = `${newWidth}px`;
        if (newHeight > 100) container.style.height = `${newHeight}px`;
      });

      window.addEventListener("mouseup", () => {
        isResizing = false;
      });

      makeDraggable(host, () => isResizing);
    });

    document.body.appendChild(button);
  }
});

document.addEventListener("selectionchange", () => {
  const text = window.getSelection().toString().trim();
  const existingButton = document.getElementById("tldr-summarize-btn");
  if (text === "" && existingButton) existingButton.remove();
});

function makeDraggable(target, isResizingFn = () => false) {
  let isDragging = false;
  let offsetX, offsetY;

  target.addEventListener("mousedown", (e) => {
    if (isResizingFn()) return;
    isDragging = true;
    offsetX = e.clientX - target.getBoundingClientRect().left;
    offsetY = e.clientY - target.getBoundingClientRect().top;
    target.style.cursor = "grabbing";
  });

  window.addEventListener("mousemove", (e) => {
    if (isDragging) {
      target.style.top = `${e.clientY - offsetY}px`;
      target.style.left = `${e.clientX - offsetX}px`;
      target.style.bottom = "auto";
      target.style.right = "auto";
    }
  });

  window.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      target.style.cursor = "grab";
    }
  });
}