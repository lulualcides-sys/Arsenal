# Fontes e licenças dos sprites (todas CC0, sem exigência de crédito)

Conferido nas páginas de cada autor em 17/12/2026. CC0 dispensa atribuição; os créditos abaixo são cortesia.

| Pasta | Origem | Autor | Licença | Observação |
|---|---|---|---|---|
| `creatures/set1_*`, `set4_*` | [Openmon Monster Sprites Set 1](https://screensmith.itch.io/openmon-monster-sprites-set-1) e [Set 4](https://screensmith.itch.io/openmon-monster-sprites-set-4) | Screen Smith | CC0 | Páginas declaram "No generative AI was used". Artes comissionadas. |
| `creatures/shibu_*` | [Shibu Front Sprites](https://screensmith.itch.io/shibu-front-sprites-openmon-monster) | Screen Smith | CC0 | **A página não declara se há uso de IA.** Remover se isso importar. |
| `creatures/mon50_*` | [50+ Monsters Pack 2D](https://opengameart.org/content/50-monsters-pack-2d) | isaiah658 | CC0 | `mon50_10` é o ovo. `_alt` são as paletas alternativas (skins). |
| `items/openmon_item_*` | [Openmon Item Icons Set 1](https://screensmith.itch.io/item-icon-sprites-set-1-openmon) | Screen Smith | CC0 | "No generative AI was used". |
| `items/*_shade_*` | [16x16 Assorted RPG Icons](https://opengameart.org/content/16x16-assorted-rpg-icons) | Shade | CC0 | Armas, armaduras, poções, consumíveis, livros, baús. |
| `backgrounds/` | [Openmon Pixel Art Backgrounds Set 1](https://screensmith.itch.io/openmon-pixel-art-backgrounds-set-1) | Screen Smith | CC0 | "No generative AI was used". |
| `ui/kenney-pixel-adventure/` | UI Pack - Pixel Adventure ([kenney.nl](https://kenney.nl), via repositório shorepine/kenney) | Kenney | CC0 | Licença conforme o repositório de origem; não abri o site oficial. |

## Como foi gerado
- Cada folha foi recortada em sprites individuais (64×64 criaturas, 32×32 e 16×16 itens). Duplicatas exatas foram removidas.
- `manifest.json` lista linhas de evolução, colecionáveis, ovo, itens (com categoria, tamanho e raridade), fundos e interface.
- **Raridade dos itens é uma heurística**, não curadoria: dentro de cada categoria, quanto mais cores distintas e pixels opacos, mais raro (50% comum, 30% raro, 15% épico, 5% lendário). Pode ser ajustada à mão no `manifest.json`.
- As 7 linhas de evolução do Openmon Set 1 foram identificadas olhando a folha; as famílias não vêm rotuladas pelo autor.

## fx/ — PVFX Foundry v1.4.0 (nerijs)
Fonte: https://nerijs.itch.io/pvfx-foundry — CC0 (escopo: sprite-sheet.png / manifest.json). Efeitos gerados proceduralmente por software; o autor declara "AI Assisted: Code, Text" (não imagens geradas por IA).
