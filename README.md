# Deye Dual Flow Card

**English** | [Français](https://github.com/AnAnAs57/deye-dual-flow-card/blob/main/README.fr.md)

Home Assistant energy flow card for **1 to 16 Deye inverters** (two in parallel by default): grid, solar, battery, home and devices, including the GRID and LOAD ports of each inverter.

- Full visual editor in 8 languages, with picture pickers for style, layout and animation
- 13 styles, 5 layouts, 4 flow animations
- Your own devices, buttons and info bar

![Tiered layout, example values](images/en/tiered-side-by-side.gif)

## Installation

**Home Assistant 2026.11 or later (Marketplace)**

1. Open **Settings > Marketplace** and choose to add a repository from a link.
2. Paste `https://github.com/AnAnAs57/deye-dual-flow-card` and pick the **Dashboard** type.
3. Install **Deye Dual Flow Card**, then reload the browser page.

**HACS**: ⋮ menu > **Custom repositories**, same address, type **Dashboard**.

The resource is a JavaScript module (`module`).

## Configuration

Add the card from the card picker, under the community cards: **Deye Dual Flow Card**. It shows example values until you select an entity, then switches to your sensors. Everything can be set in the visual editor. In YAML:

```yaml
type: custom:deye-dual-flow-card
layout: etages
design: degrade
inverter_count: 2
grid:
  entity: sensor.main_meter
battery:
  state_of_charge: sensor.deye1_battery
inverters:
  - grid: sensor.deye1_grid
    load: sensor.deye1_load
    output: sensor.deye1_output
    battery: sensor.deye1_battery_power
    soc: sensor.deye1_battery
    pv: sensor.deye1_pv
  - grid: sensor.deye2_grid
    load: sensor.deye2_load
    output: sensor.deye2_output
    battery: sensor.deye2_battery_power
    soc: sensor.deye2_battery
    pv: sensor.deye2_pv
devices:
  - entity: sensor.air_conditioning
    name: A/C
    icon: mdi:hvac
```

Some YAML values are French words, because the card was first written in French. They are the same in every language, and the [table below](#yaml-values) explains them. The visual editor shows them translated.

- `grid_scale`, on an inverter, multiplies GRID if your integration reports a wrongly scaled value.
- Sign conventions: AC output is positive when the inverter supplies power, battery power is positive when discharging.

## Layouts

All pictures show the same installation with example values. Pick a layout in the editor, or use the YAML options shown.

### Tiered: four ways to place the inverters

| Side by side | Stacked |
|:---:|:---:|
| <img src="images/en/tiered-side-by-side.gif" alt="Tiered layout, inverters side by side" width="380"> | <img src="images/en/tiered-stacked.gif" alt="Tiered layout, inverters stacked" width="380"> |
| `layout: etages`<br>`inverter_layout: cote` | `layout: etages`<br>`inverter_layout: pile` |

| Single tile | Rack |
|:---:|:---:|
| <img src="images/en/tiered-single-tile.gif" alt="Tiered layout, one table for both inverters" width="380"> | <img src="images/en/tiered-rack.gif" alt="Tiered layout, inverters as a rack" width="380"> |
| `layout: etages`<br>`inverter_layout: fusion` | `layout: etages`<br>`inverter_layout: rack` |

### GRID entry and LOAD exit

In the tiered layout, the grid side and the home side can each sit at the **top**, **middle** (default) or **bottom** of the inverters, which gives 9 combinations. This works with 1 to 16 inverters and all four placements.

| GRID top, LOAD top | GRID top, LOAD bottom |
|:---:|:---:|
| <img src="images/en/pos-top-top.gif" alt="GRID top, LOAD top" width="380"> | <img src="images/en/pos-top-bottom.gif" alt="GRID top, LOAD bottom" width="380"> |
| `grid_position: haut`<br>`load_position: haut` | `grid_position: haut`<br>`load_position: bas` |

| GRID bottom, LOAD top | GRID bottom, LOAD bottom |
|:---:|:---:|
| <img src="images/en/pos-bottom-top.gif" alt="GRID bottom, LOAD top" width="380"> | <img src="images/en/pos-bottom-bottom.gif" alt="GRID bottom, LOAD bottom" width="380"> |
| `grid_position: bas`<br>`load_position: haut` | `grid_position: bas`<br>`load_position: bas` |

### Other layouts

| Original | Face to face |
|:---:|:---:|
| <img src="images/en/original.gif" alt="Original layout" width="380"> | <img src="images/en/face.gif" alt="Inverters face to face" width="380"> |
| `layout: original` | `layout: face` |

| Vertical (phone) | Compact |
|:---:|:---:|
| <img src="images/en/vertical.gif" alt="Vertical layout" width="260"> | <img src="images/en/compact.gif" alt="Compact layout" width="380"> |
| `layout: vertical` | `layout: compact` |

### Solar inside the inverters

`inverter_solar: true` adds PV power to GRID, BAT and LOAD in each inverter, with every tile content (bars, list, gauge, ports) and every placement. In the editor: **Values and display > Show solar (PV) in the Deye**.

## 1 to 16 inverters

Set the number with a slider in the editor (**Number of Deye**), or in YAML with `inverter_count`.

| 1 Deye | 6 Deye |
|:---:|:---:|
| <img src="images/en/deye-1.gif" alt="One Deye inverter" width="380"> | <img src="images/en/deye-6.gif" alt="Six Deye inverters" width="380"> |
| `inverter_count: 1` | `inverter_count: 6` |

| 16 Deye, single tile |
|:---:|
| <img src="images/en/deye-16.gif" alt="Sixteen Deye inverters in a table" width="560"> |
| `inverter_count: 16`<br>`inverter_layout: fusion` |

- Every layout works from 1 to 16. From about 8 inverters, **Single tile** is the easiest to read.
- With more than two inverters, PV1, PV2 and PV3 are shown separately only in the tiered layout, side by side, up to 4. Otherwise the card shows the PV total of each inverter.
- Without `inverter_count`, the card uses the length of the `inverters` list, or 2 if it is empty.

## Breakdown below the home

The share of solar, grid and battery is shown as a ring around the home (`ring`). It can also be shown below it, with percentages, in 8 designs:

<img src="images/en/home-breakdown.png" alt="Eight designs for the breakdown below the home" width="820">

```yaml
home:
  ring: true
  mix: jauges
```

## Languages

English, Français, Deutsch, Español, Italiano, Nederlands, Português, Polski.

- **Automatic**: the card and its editor follow your Home Assistant language, or use English if it is not available.
- **Manual**: **Language** in the editor, or `language: de` in YAML (`en`, `fr`, `de`, `es`, `it`, `nl`, `pt`, `pl` or `auto`).
- Names you type yourself are not translated. GRID, LOAD, PV, BAT and GEN stay the same, as on the inverters.

Spotted a translation mistake? All texts are in the `WORDS` table of the card file. Open an issue or send a pull request.

## YAML values

| Option | Values |
|---|---|
| `layout` | `etages` (tiered), `original`, `face` (face to face), `vertical`, `compact` |
| `inverter_layout` | `cote` (side by side), `pile` (stacked), `rack`, `fusion` (single tile) |
| `grid_position`, `load_position` | `haut` (top), `milieu` (middle), `bas` (bottom) |
| `design` | `degrade` (halo), `tuiles` (tiles), `verre` (glass), `nuit` (night), `carbone` (carbon), `doux` (soft), `classique` (classic), `plein` (solid), `relief` (embossed), `synoptique` (BMS mimic), `plan` (blueprint), `minimal`, `contraste` (contrast) |
| `inverter_style` | `barres` (bars), `liste` (list), `jauge` (gauge), `ports` |
| `flow_style` | `boules` (dots), `fleches` (arrows), `cometes` (comets), `tirets` (dashes) |
| `solar_mode` | `total`, `detail` (PV1, PV2, PV3) |
| `load_source` | `calcul` (GRID + AC output), `entite` (LOAD entity), `compteur` (matched to the meter) |
| `wire_width_mode` | `fixe` (fixed), `puissance` (by power) |
| `speed_curve` | `douce` (smooth), `lineaire` (proportional) |
| `home.mix` | `aucun` (none), `pourcentages` (percentages), `pastilles` (pills), `icones` (icons), `liste` (list), `barre` (single bar), `jauges` (gauges), `anneaux` (rings), `colonnes` (columns) |

## License

MIT
