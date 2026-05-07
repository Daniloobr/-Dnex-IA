const form = document.querySelector("#videoForm");
const videoInput = document.querySelector("#videoInput");
const dropzone = document.querySelector("#dropzone");
const preview = document.querySelector("#preview");
const statusBox = document.querySelector("#status");
const downloadLink = document.querySelector("#downloadLink");
const progressWrap = document.querySelector("#progressWrap");
const progressBar = document.querySelector("#progressBar");
const progressText = document.querySelector("#progressText");
const buttons = document.querySelectorAll("[data-action]");

function setStatus(message, type = "idle") {
  statusBox.textContent = message;
  statusBox.className = `status ${type}`;
}

function setBusy(isBusy, activeAction = null) {
  buttons.forEach((button) => {
    button.disabled = isBusy;
    const loader = button.querySelector(".btn-loader");
    const text = button.querySelector(".btn-text");
    const icon = button.querySelector(".btn-icon");
    
    if (isBusy && button.dataset.action === activeAction) {
      loader.hidden = false;
      if (icon) icon.hidden = true;
      text.style.opacity = "0.7";
    } else {
      loader.hidden = true;
      if (icon) icon.hidden = false;
      text.style.opacity = "1";
    }
  });
}

function resetResult() {
  downloadLink.hidden = true;
  downloadLink.removeAttribute("href");
}

function updatePreview() {
  const file = videoInput.files[0];
  resetResult();

  if (!file) {
    preview.hidden = true;
    preview.removeAttribute("src");
    setStatus("Aguardando vídeo.");
    return;
  }

  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  setStatus(`Arquivo selecionado: ${file.name}`);
}

function submitAction(action) {
  const file = videoInput.files[0];
  if (!file) {
    setStatus("Selecione um vídeo antes de continuar.", "error");
    return;
  }

  const data = new FormData(form);
  data.set("action", action);
  data.set("timestamps", document.querySelector("#timestamps").checked ? "true" : "false");
  data.set("srt_format", document.querySelector("#srt_format").checked ? "true" : "false");

  const request = new XMLHttpRequest();
  request.open("POST", "/api/process");

  setBusy(true, action);
  resetResult();
  progressWrap.hidden = false;
  progressBar.style.width = "0%";
  progressText.textContent = "Enviando vídeo...";
  setStatus(action === "extract_audio" ? "Extraindo áudio..." : "Transcrevendo vídeo...");

  request.upload.onprogress = (event) => {
    if (!event.lengthComputable) return;
    const percent = Math.round((event.loaded / event.total) * 100);
    progressBar.style.width = `${percent}%`;
    
    if (percent < 100) {
      progressText.textContent = `Enviando arquivo para o Dnex IA... (${percent}%)`;
    } else {
      progressBar.classList.add("pulse");
      progressText.textContent = "Upload concluído! Agora o Dnex IA está processando sua mídia (isso pode levar alguns segundos)...";
      setStatus("🧠 A Inteligência Artificial está trabalhando no seu arquivo...", "success");
    }
  };

  request.onload = () => {
    setBusy(false);
    progressBar.classList.remove("pulse");
    progressBar.style.width = "100%";
    
    let payload = {};
    try {
      payload = JSON.parse(request.responseText);
    } catch (_error) {
      progressText.textContent = "Erro na resposta do servidor.";
      setStatus("Resposta inválida do motor Dnex.", "error");
      return;
    }

    if (!payload.ok) {
      progressText.textContent = "O processamento falhou.";
      setStatus(payload.error || "Erro desconhecido.", "error");
      return;
    }

    progressText.textContent = "Tudo pronto! Seu arquivo foi gerado.";
    setStatus(payload.message, "success");
    
    // Atualiza Preview se houver conteúdo
    if (payload.content) {
      document.getElementById("previewText").textContent = payload.content;
      document.getElementById("previewContainer").hidden = false;
    } else {
      document.getElementById("previewContainer").hidden = true;
    }

    downloadLink.href = payload.download_url;
    downloadLink.textContent = `BAIXAR ${payload.filename}`;
    downloadLink.hidden = false;
  };

  request.onerror = () => {
    setBusy(false);
    setStatus("Falha na conexão com o motor Dnex.", "error");
  };

  request.send(data);
}

// Botão Copiar para área de transferência
document.getElementById("copyBtn").addEventListener("click", () => {
  const text = document.getElementById("previewText").textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("copyBtn");
    const originalText = btn.textContent;
    btn.textContent = "Copiado! ✅";
    btn.style.background = "var(--accent)";
    btn.style.color = "#000";
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = "var(--line)";
      btn.style.color = "#fff";
    }, 2000);
  });
});

videoInput.addEventListener("change", updatePreview);

["dragenter", "dragover"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
  });
});

dropzone.addEventListener("drop", (event) => {
  const [file] = event.dataTransfer.files;
  if (!file) return;

  const transfer = new DataTransfer();
  transfer.items.add(file);
  videoInput.files = transfer.files;
  updatePreview();
});

buttons.forEach((button) => {
  button.addEventListener("click", () => submitAction(button.dataset.action));
});
