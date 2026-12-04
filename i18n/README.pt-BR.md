<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/filefinch/54913341b0dae51546e67d4cc69f8b70f5221e53/assets/banner-dark.svg">
    <img src="https://raw.githubusercontent.com/kwy404/filefinch/54913341b0dae51546e67d4cc69f8b70f5221e53/assets/banner.svg" width="820" alt="Banner do filefinch: o passarinho Finn levando arquivos direto entre dois aparelhos">
  </picture>
</p>

<h1 align="center">filefinch</h1>

<p align="center">
  <a href="https://kwy404.github.io/filefinch/app/"><strong>Abrir o app</strong></a> &middot;
  <a href="https://kwy404.github.io/filefinch/">Site</a> &middot;
  <a href="https://kwy404.github.io/filefinch/pt/guias/">Guias</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/SECURITY.md">Segurança</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/i18n/README.es.md">Español</a> &middot;
  <a href="https://github.com/kwy404/filefinch/blob/main/i18n/README.ja.md">日本語</a>
</p>

O filefinch é um app gratuito e de código aberto para transferir arquivos ponto a ponto (P2P) pelo navegador. Ele envia arquivos, pastas inteiras e textos curtos entre os seus aparelhos por WebRTC, com criptografia de ponta a ponta: do celular para o PC, de PC para PC, de Android para iPhone. Abra nos dois aparelhos, pareie com 6 palavras ou um QR code e solte os arquivos. Sem conta, sem upload, sem limite de tamanho e sem nenhum servidor nosso no meio.

## Começo rápido

1. Abra [o app](https://kwy404.github.io/filefinch/app/) no primeiro aparelho e toque em **Mostrar código de pareamento**, ou simplesmente solte os arquivos que quer enviar: o código aparece na hora.
2. No segundo aparelho, digite as 6 palavras (as 4 primeiras letras de cada uma bastam) ou escaneie o QR code.
3. Pronto: os dois aparelhos estão conectados e os arquivos seguem. Não há mais nada para digitar nem confirmar.

Aparelhos já pareados ficam guardados: da próxima vez vocês tocam um no outro em Seus aparelhos e eles conectam, sem palavras. Se a conexão cair, um aparelho guardado reconecta sozinho.

## Recursos

- **Pareamento com 6 palavras ou QR code.** O código vale uma vez e expira em 10 minutos.
- **O seu código é a chave.** O aperto de mão vai lacrado com uma chave derivada das 6 palavras, então só um aparelho que tem as palavras consegue conectar. A tela mostra o nome do aparelho que entrou.
- **Aparelhos conhecidos.** Reconecte a um aparelho já pareado sem novas palavras. Esqueça-o quando quiser.
- **Textos e links.** Mande uma anotação ou um link entre os seus aparelhos, como uma área de transferência compartilhada.
- **Qualquer tamanho e pastas inteiras.** Os arquivos vão em pedaços de 64 KiB direto para o disco, as pastas mantêm a estrutura e cada arquivo é conferido com SHA-256.
- **Retomada.** Se a conexão cair, a transferência continua do último pedaço confirmado.
- **Sincronizar pastas.** Nos dois sentidos, só enviar ou só receber, com um plano de mudanças que você aprova antes.
- **Prévias e biblioteca local.** Veja fotos, vídeos, áudio, PDF e texto antes de salvar.
- **Senha opcional.** Uma segunda camada AES-GCM além da criptografia do navegador.
- **Instalável.** Depois de carregado, o app abre sem internet.

## Como funciona

Dois navegadores precisam trocar uma pequena oferta e resposta WebRTC antes de conversar direto.

- **6 palavras (padrão).** Os dois aparelhos transformam as palavras num tópico e numa chave, se encontram em alguns relays MQTT públicos e trocam a oferta e a resposta seladas com essa chave. Os relays só veem nomes aleatórios e texto cifrado, e os aparelhos saem deles assim que se conectam.
- **Sem relays (avançado).** Para redes que bloqueiam os relays, cada aparelho mostra um QR code com a sua parte do aperto de mão. Escaneie um em cada sentido, ou copie e cole os códigos. Nenhum relay é usado.

Depois disso, os arquivos vão de aparelho para aparelho por um canal de dados WebRTC criptografado com DTLS. Para achar um caminho, os navegadores perguntam o próprio endereço público a um servidor STUN público. Se as duas redes bloquearem rotas diretas, dá para adicionar o seu próprio relay TURN nas Configurações; ele só repassa pacotes criptografados.

## Limites

- Os dois aparelhos precisam estar online com o filefinch aberto durante o envio.
- Redes muito restritas podem bloquear a rota direta. O filefinch avisa e oferece a configuração de TURN.
- A velocidade segue a mais lenta das duas conexões.
- Celulares podem pausar abas em segundo plano; deixe a tela ligada em envios longos.

Veja o [SECURITY.md](https://github.com/kwy404/filefinch/blob/main/SECURITY.md) para o modelo de ameaças e como relatar um problema.

## Guias

- [Enviar arquivos do celular para o computador](https://kwy404.github.io/filefinch/pt/guias/transferir-arquivos-do-celular-para-o-pc-sem-cabo/)
- [Enviar arquivos grandes direto entre aparelhos](https://kwy404.github.io/filefinch/pt/guias/enviar-arquivos-grandes-sem-limite/)

Também em [English](https://kwy404.github.io/filefinch/guides/), [Español](https://kwy404.github.io/filefinch/es/guias/) e [日本語](https://kwy404.github.io/filefinch/ja/guides/).

## Site

O [site](https://kwy404.github.io/filefinch/pt/) está em português, inglês, espanhol e japonês, com tema claro e escuro. É HTML simples gerado por `scripts/site/`, feito com [Monsoon](https://github.com/kwy404/monsoon) (estilos), [Voodoo.js](https://github.com/kwy404/Voodoo.js) (as partes interativas) e [glyphfox](https://github.com/kwy404/glyphfox) (ícones), cada um fixado numa versão exata. O app em si fala inglês e português.

## Rodar localmente

O filefinch é feito de arquivos estáticos. Com Node 18 ou mais novo:

```bash
git clone https://github.com/kwy404/filefinch.git
cd filefinch
npm ci
npm run build:app     # copia src/ para docs/app/lib/
npm run build:site    # gera o site em docs/
npm run serve         # serve docs/ localmente
npm test              # testes unitários e do site
npm run test:e2e      # dois navegadores conectam e transferem de verdade
npm run check:i18n    # todo texto do site existe nos quatro idiomas
```

## Autor e licença

Feito por **Alexandre Kohler** ([GitHub](https://github.com/kwy404) e [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)). Licença [MIT](https://github.com/kwy404/filefinch/blob/main/LICENSE).
