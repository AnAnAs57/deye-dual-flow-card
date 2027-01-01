# Deye Dual Flow Card

[English](https://github.com/AnAnAs57/deye-dual-flow-card/blob/main/README.md) | **Français**

Carte Home Assistant de flux d'énergie pour **1 à 16 onduleurs Deye** (deux en parallèle par défaut) : réseau, solaire, batterie, maison et appareils, avec les ports GRID et LOAD de chaque onduleur.

- Éditeur visuel complet, en 8 langues, avec choix en images du style, de la disposition et de l'animation
- 13 styles, 5 dispositions, 4 animations de flux
- Appareils, boutons et bandeau d'infos libres

![Disposition par étages, valeurs d'exemple](images/etages-cote.gif)

## Dispositions

Toutes les images montrent la même installation, avec des valeurs d'exemple. La disposition se choisit en images dans l'éditeur, ou en YAML avec les options indiquées.

### Par étages : quatre placements des Deye

| Côte à côte | L'un sur l'autre |
|:---:|:---:|
| <img src="images/etages-cote.gif" alt="Par étages, Deye côte à côte" width="380"> | <img src="images/etages-pile.gif" alt="Par étages, Deye l'un sur l'autre" width="380"> |
| `layout: etages`<br>`inverter_layout: cote` | `layout: etages`<br>`inverter_layout: pile` |

| Tuile unique | Rack |
|:---:|:---:|
| <img src="images/etages-fusion.gif" alt="Par étages, un seul tableau pour les deux Deye" width="380"> | <img src="images/etages-rack.gif" alt="Par étages, Deye en rack" width="380"> |
| `layout: etages`<br>`inverter_layout: fusion` | `layout: etages`<br>`inverter_layout: rack` |

### Arrivée GRID et départ LOAD

Dans la disposition par étages, le côté réseau et le côté maison se placent chacun **en haut**, **au milieu** (par défaut) ou **en bas** des onduleurs, soit 9 combinaisons. Le réglage fonctionne de 1 à 16 onduleurs et avec les quatre placements.

| GRID en haut, LOAD en haut | GRID en haut, LOAD en bas |
|:---:|:---:|
| <img src="images/pos-haut-haut.gif" alt="GRID en haut, LOAD en haut" width="380"> | <img src="images/pos-haut-bas.gif" alt="GRID en haut, LOAD en bas" width="380"> |
| `grid_position: haut`<br>`load_position: haut` | `grid_position: haut`<br>`load_position: bas` |

| GRID en bas, LOAD en haut | GRID en bas, LOAD en bas |
|:---:|:---:|
| <img src="images/pos-bas-haut.gif" alt="GRID en bas, LOAD en haut" width="380"> | <img src="images/pos-bas-bas.gif" alt="GRID en bas, LOAD en bas" width="380"> |
| `grid_position: bas`<br>`load_position: haut` | `grid_position: bas`<br>`load_position: bas` |

### Autres dispositions

| Original | Face à face |
|:---:|:---:|
| <img src="images/original.gif" alt="Disposition originale" width="380"> | <img src="images/face.gif" alt="Deye face à face" width="380"> |
| `layout: original` | `layout: face` |

| Verticale (téléphone) | Compacte |
|:---:|:---:|
| <img src="images/vertical.gif" alt="Disposition verticale" width="260"> | <img src="images/compact.gif" alt="Disposition compacte" width="380"> |
| `layout: vertical` | `layout: compact` |

### Solaire dans les Deye

`inverter_solar: true` ajoute la puissance PV à GRID, BAT et LOAD dans chaque onduleur, avec tous les contenus de tuile (barres, liste, jauge, ports) et tous les placements. Dans l'éditeur : **Valeurs et affichage > Afficher le solaire (PV) dans les Deye**.

## Répartition sous la maison

La part du solaire, du réseau et de la batterie s'affiche en anneau autour de la maison (`ring`). Elle peut aussi s'afficher en dessous, avec les pourcentages, dans 8 designs :

<img src="images/maison-repartition.png" alt="Huit designs de répartition sous la maison" width="820">

```yaml
home:
  ring: true
  mix: jauges  # aucun, pourcentages, pastilles, icones, liste, barre, jauges, anneaux, colonnes
```

## Langues

Français, English, Deutsch, Español, Italiano, Nederlands, Português, Polski.

- **Automatique** : la carte et son éditeur suivent la langue de Home Assistant (anglais si elle n'est pas disponible).
- **Manuel** : dans l'éditeur, **Langue**, ou en YAML `language: de` (`fr`, `en`, `de`, `es`, `it`, `nl`, `pt`, `pl`, ou `auto`).
- Les noms que tu saisis toi-même ne sont pas traduits. GRID, LOAD, PV, BAT et GEN restent identiques, comme sur les onduleurs.

Une traduction à corriger ? Tous les textes sont dans le tableau `WORDS` du fichier de la carte : ouvre un ticket ou propose une modification.

## De 1 à 16 onduleurs

Le nombre se règle avec un curseur dans l'éditeur (**Nombre de Deye**), ou en YAML avec `inverter_count`.

| 1 Deye | 6 Deye |
|:---:|:---:|
| <img src="images/deye-1.gif" alt="Un seul onduleur Deye" width="380"> | <img src="images/deye-6.gif" alt="Six onduleurs Deye" width="380"> |
| `inverter_count: 1` | `inverter_count: 6` |

| 16 Deye, tuile unique |
|:---:|
| <img src="images/deye-16.gif" alt="Seize onduleurs Deye en tableau" width="560"> |
| `inverter_count: 16`<br>`inverter_layout: fusion` |

- Toutes les dispositions fonctionnent de 1 à 16. À partir de 8 onduleurs environ, la **Tuile unique** est la plus lisible.
- Au-delà de deux onduleurs, le détail PV1, PV2, PV3 s'affiche seulement dans la disposition par étages, côte à côte, jusqu'à 4. Sinon, la carte montre le total PV de chaque onduleur.
- Sans `inverter_count`, la carte prend la longueur de la liste `inverters`, ou 2 si elle est vide.

## Installation

**Home Assistant 2026.11 ou plus récent (Marketplace)**

1. Ouvre **Paramètres > Marketplace**, puis **Ajouter grâce à un lien**.
2. Colle `https://github.com/AnAnAs57/deye-dual-flow-card` ; type : **Tableau de bord**.
3. Installe **Deye Dual Flow Card**, puis recharge la page du navigateur.

**HACS** : menu ⋮ > **Dépôts personnalisés**, même adresse, type **Dashboard**.

La ressource est un module JavaScript (`module`).

## Configuration

Dans ton tableau de bord : **Ajouter une carte > Par carte > Cartes de la communauté > Deye Dual Flow Card**. La carte affiche des valeurs d'exemple tant qu'aucune entité n'est choisie, puis passe à tes capteurs. Tout se règle dans l'éditeur visuel. En YAML :

```yaml
type: custom:deye-dual-flow-card
layout: etages
design: degrade
inverter_count: 2
grid:
  entity: sensor.compteur_general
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
  - entity: sensor.clim
    name: Clim
    icon: mdi:hvac
```

`grid_scale`, sur un onduleur, applique un facteur à GRID si l'intégration remonte une valeur mal mise à l'échelle.

Conventions de signe : sortie AC positive quand l'onduleur fournit, puissance batterie positive en décharge.

## Licence

MIT
