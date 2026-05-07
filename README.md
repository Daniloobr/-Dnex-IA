# Dnex IA 🚀
> **Transformando o som do seu vídeo em inteligência, sem complicação.**

Imagine poder extrair o áudio de uma aula longa ou transcrever uma entrevista importante em segundos, tudo rodando direto no seu computador, com total privacidade e uma interface que parece vir do futuro. **Isso é o Dnex IA.**

---

## ✨ Por que o Dnex IA vai te encantar?

A maioria das ferramentas de transcrição são complexas, caras ou exigem que você suba seus vídeos para a nuvem. O Dnex IA quebra essas barreiras:

*   **⚡ Velocidade Instantânea:** Usamos o motor *Whisper* otimizado para entregar resultados enquanto você toma um café.
*   **🛡️ Privacidade Total:** Seus vídeos não saem da sua máquina. O processamento é 100% local.
*   **🎨 Design de Alto Nível:** Uma interface *Dark Mode* com detalhes em Verde Lima (`#C3F860`) feita para quem aprecia software bem construído.
*   **🧠 Inteligência Real:** Detecta idiomas automaticamente e gera textos organizados com marcação de tempo (*timestamps*).

---

## 🛠 O que ele faz por você?

1.  **Extração de Áudio Pro:** Converta qualquer vídeo (MP4, MOV, AVI) em um MP3 de alta qualidade instantaneamente.
2.  **Transcrição Mágica:** Transforme falas em texto escrito com precisão de Inteligência Artificial.
3.  **Organização Automática:** Gere arquivos `.txt` prontos para uso, com ou sem o tempo de cada fala.

---

## 🚀 Começando em 3 minutos

### 1. Preparando o Terreno
Você só precisa do Python e do FFmpeg (o motor de vídeo) instalados.
No Windows, instale o FFmpeg rapidinho via terminal:
```bash
winget install ffmpeg
```

### 2. Instalando as Ferramentas
```bash
pip install -r requirements.txt
```

### 3. Decolagem!
```bash
python main.py
```
Agora abra seu navegador em: `http://localhost:5000`

---

## 📂 Por dentro do Dnex IA (Código Humanizado)

O projeto foi todo refatorado e comentado em **Português** para que você entenda cada engrenagem:

*   `app/api`: Onde as ordens chegam via Web.
*   `app/services`: Onde a mágica da IA e do vídeo acontece.
*   `app/core`: Onde guardamos o cérebro e as configurações do sistema.
*   `app/utils`: Nossas ferramentas de apoio (FFmpeg e gestão de arquivos).

---

## 🔮 O Futuro do Dnex
Este é apenas o começo. Estamos trabalhando para adicionar:
*   Suporte a legendas (SRT/VTT).
*   Tradução automática em tempo real.
*   Histórico de processamento inteligente.

**Dnex IA: Simples, útil e poderoso.** 🟢
