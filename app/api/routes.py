import logging
from flask import Blueprint, request, jsonify, render_template, url_for, send_from_directory
from app.core.config import config
from app.services.video_service import ServicoVideo
from app.services.transcription_service import ServicoTranscricao

logger = logging.getLogger(__name__)
rotas_principais = Blueprint("principal", __name__)

@rotas_principais.route("/")
def pagina_inicial():
    """Renderiza o site do Dnex IA."""
    limite_mb = config.TAMANHO_MAXIMO_ARQUIVO // (1024 * 1024)
    return render_template("index.html", max_mb=limite_mb)

@rotas_principais.route("/api/process", methods=["POST"])
def processar_video():
    """
    Endpoint principal: recebe o vídeo, decide a ação (MP3 ou Texto) 
    e retorna o link para download.
    """
    arquivo_video = request.files.get("video")
    acao = request.form.get("action", "").strip()
    idioma = request.form.get("language", "auto").strip()
    incluir_timestamps = request.form.get("timestamps", "true") == "true"
    formato_srt = request.form.get("srt_format", "false") == "true"
    
    if not arquivo_video:
        return jsonify({"ok": False, "error": "Você precisa enviar um vídeo."}), 400
    
    caminho_video = None
    caminho_wav_temp = None
    
    try:
        # 1. Salva o vídeo enviado no disco
        caminho_video = ServicoVideo.salvar_video(arquivo_video)
        
        if acao == "extract_audio":
            # 2a. Extração simples de áudio
            caminho_saida = ServicoVideo.gerar_mp3(caminho_video)
            mensagem = "Sucesso! Seu áudio está pronto para baixar."
        elif acao == "transcribe":
            # 2b. Processamento com IA
            caminho_wav_temp = ServicoVideo.preparar_wav_transcricao(caminho_video)
            caminho_saida = ServicoTranscricao.transcrever(
                caminho_wav_temp, 
                idioma=idioma, 
                incluir_timestamps=incluir_timestamps,
                formato_srt=formato_srt
            )
            mensagem = "Sucesso! A transcrição foi concluída."
        else:
            return jsonify({"ok": False, "error": "Comando desconhecido."}), 400

        # 3. Limpeza de arquivos antigos no servidor (Faxina)
        from app.utils.file_utils import limpar_arquivos_antigos
        limpar_arquivos_antigos(config.PASTA_SAIDA)

        # 4. Lê um pedaço do conteúdo para o preview (se for texto/srt)
        conteudo_preview = ""
        if caminho_saida.suffix in [".txt", ".srt"]:
            texto_completo = caminho_saida.read_text(encoding="utf-8")
            conteudo_preview = texto_completo[:1000] # Primeiros 1000 caracteres

        return jsonify({
            "ok": True,
            "message": mensagem,
            "filename": caminho_saida.name,
            "content": conteudo_preview,
            "download_url": url_for("principal.baixar_arquivo", nome_arquivo=caminho_saida.name)
        })

    except ValueError as e:
        return jsonify({"ok": False, "error": str(e)}), 400
    except Exception as e:
        logger.exception("🚨 Falha crítica no processamento:")
        return jsonify({"ok": False, "error": f"Erro interno do motor: {str(e)}"}), 500
    finally:
        # Limpeza automática: Não acumulamos lixo no servidor
        if caminho_wav_temp and caminho_wav_temp.exists():
            caminho_wav_temp.unlink()
        if caminho_video and caminho_video.exists():
            caminho_video.unlink()

@rotas_principais.route("/download/<path:nome_arquivo>")
def baixar_arquivo(nome_arquivo):
    """Permite ao usuário baixar o arquivo gerado (MP3 ou TXT)."""
    return send_from_directory(config.PASTA_SAIDA, nome_arquivo, as_attachment=True)
