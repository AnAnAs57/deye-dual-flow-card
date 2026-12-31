# Deye Dual Flow Card

Carte Home Assistant de flux d'énergie pour **deux onduleurs Deye en parallèle** : réseau, solaire, batterie, maison et appareils, avec les ports GRID et LOAD de chaque onduleur.

- Éditeur visuel complet, en français, avec choix en images du style, de la disposition et de l'animation
- 13 styles, 5 dispositions, 4 animations de flux
- Appareils, boutons et bandeau d'infos libres

![Aperçu avec des valeurs d'exemple](preview.png)

## Installation

**Home Assistant 2026.11 ou plus récent (Marketplace)**

1. Ouvre **Paramètres > Marketplace**, puis **Ajouter grâce à un lien**.
2. Colle `https://github.com/AnAnAs57/deye-dual-flow-card` ; type : **Tableau de bord**.
3. Installe **Deye Dual Flow Card**, puis recharge la page du navigateur.

**HACS** : menu ⋮ > **Dépôts personnalisés**, même adresse, type **Dashboard**.

La ressource est un module JavaScript (`module`).

## Configuration

Ajoute la carte depuis le sélecteur : tout se règle dans l'éditeur visuel. En YAML :

```yaml
type: custom:deye-dual-flow-card
layout: etages
design: degrade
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
