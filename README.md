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
Você só precisa do Python e do FFmpeg instalados.
No Windows: `winget install ffmpeg`.

### 2. Instalando as Ferramentas
```bash
pip install -r requirements.txt
```

### 3. Primeira Decolagem
```bash
python main.py
```
> **Nota importante:** Na primeira vez que você solicitar uma transcrição, o Dnex IA baixará os modelos de inteligência (aprox. 100MB a 500MB). Isso acontece apenas uma vez e de forma automática!

---

## 🆘 Solução de Problemas

### "O sistema diz que o FFmpeg não foi encontrado"
Certifique-se de que instalou o FFmpeg e reiniciou seu terminal. O Dnex IA tenta localizar o executável automaticamente em pastas padrão do Windows.

### "Erro ao carregar o motor de IA"
Verifique se você tem conexão com a internet na primeira execução para o download dos modelos. Garanta que a pasta `models/` tenha permissão de escrita.

### "Arquivo muito grande"
Por padrão, aceitamos vídeos de até 500MB. Se precisar de mais, edite a variável `MAX_CONTENT_LENGTH` no seu arquivo `.env`.

---

## 📂 Por dentro do Dnex IA
O projeto está todo comentado em **Português**. Se você baixar o código, ele recriará as pastas `uploads/` e `outputs/` automaticamente ao iniciar.

---

## 🔮 O Futuro do Dnex
Este é apenas o começo. Estamos trabalhando para adicionar:
*   Suporte a legendas (SRT/VTT).
*   Tradução automática em tempo real.
*   Histórico de processamento inteligente.

**Dnex IA: Simples, útil e poderoso.** 🟢
