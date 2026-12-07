# Zé Gotinha em camadas (07/12/2026)

Como os Zés animados foram feitos, para refazer ou criar uma pose nova:

1. **Recorte:** rembg com o modelo `birefnet-general`, um processo por imagem (o modelo usa muita memória). `limpa.py` aperta a borda, tira a franja de cor do fundo, põe vidro na lupa, esmaece os cabos dos microfones e neutraliza o tom rosado do Zé do microfone.
2. **Camadas:** `specs.py` define, por pose, o polígono do braço (coordenadas da imagem original), o pivô no ombro, o tipo de animação, a "borracha" (parte da seringa que sai do card nos Zés encostados) e os olhos (centro, largura e altura em % da imagem recortada). `gen.py` gera `assets/ze/ze-<pose>-corpo.webp` e `-braco.webp`. O corpo perde o braço, menos um disco no ombro, para a junta não abrir ao girar.
3. **HTML:** `html.py` monta o `.ze-vivo` (corpo, braço e pálpebras). As animações ficam em `motor/deck.css` (seção "Zé Gotinha vivo").

Os caminhos dos scripts apontam para a pasta temporária da sessão em que foram feitos; ajuste antes de rodar.
