# PowerLogos Saúde: notas da v2

## Atenção antes de enviar ao cliente
- **As imagens que o cliente pede para seguir não foram encontradas.** As 3 guardadas em `_fonte/referencia` são da primeira ronda (têm formulário no topo e não têm fotografias nos serviços). A v2 segue a lista escrita do cliente; os textos curtos e os botões vêm dessas 3 imagens. **A fidelidade às imagens novas não está feita.**
- A mensagem de WhatsApp chegou cortada em "Ent...". O resto do pedido não foi lido.
- Não testado: sem navegador nem terminal nesta sessão. Não correram o verificador de regras, o QA visual/telemóvel, a medição de velocidade nem impeccable audit/polish.

## Pedido -> o que mudou (tudo em `index.html`)
| Pedido | Alteração |
|---|---|
| Só o formulário final | Formulário do topo removido. O final ficou com textos mais curtos e os mesmos 4 campos. |
| Premium, dourado, tipografia | Títulos em Fraunces (Google Fonts); filetes e contornos dourados em botões, cartões e secções. |
| Google e Meta Partner | Cartões próprios com contorno dourado. |
| Meios de comunicação no início | Nova faixa logo após o topo com TV, Rádio, Imprensa e Digital. **Sem logótipos**: há um espaço marcado. |
| Dr. David Sanz em destaque | Passou para logo após as credenciais. O vídeo continua pendente. |
| Simplificar e encurtar | Textos reduzidos; 6 desafios passaram a 3; lista de competências extra removida. |
| 3 serviços com fotografias | Receção (captação), médica (marca pessoal), sala (imprensa, provisória). |
| Destaque à assessoria de imprensa | Faixa no início, cartão de serviço com contorno dourado e secção própria mantida. |
| Fundador | Mantido, com texto mais curto. |
| Perguntas frequentes | De 9 para 6, também nos dados estruturados. |
| Botões | Todos "Pedir Análise Estratégica", a apontar para o formulário final. |
| Português de Portugal | Textos novos revistos em PT-PT. |

## Falta do cliente
- As imagens de referência novas (design, textos, disposição, fotografias, botões).
- O resto da mensagem cortada.
- Logótipos dos meios onde houve presença real, com autorização.
- Fotografia de assessoria de imprensa e confirmação das fotos da receção e do consultório.
- Vídeo do Dr. David Sanz e autorização.
- Métricas do caso (as imagens antigas mostram 96 marcações, 41 mil € e 60 dias; não foram usadas sem confirmação).
- 3 provas de imprensa, confirmação do nome e cargo do fundador, destino do formulário.

## Para a equipa
- Antes da versão final, alojar a fonte localmente (`_recursos/design-refs-20261220/fonts/fraunces-vf.woff2`), para carregar mais depressa no telemóvel.
- A fotografia da sala tem 2880 px; criar uma versão pequena para o cartão.
