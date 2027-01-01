/* Deye Dual Flow Card — flux d'énergie de 1 à 16 onduleurs Deye en parallèle. Licence MIT. */
(() => {
const VERSION = '1.6.0', TYPE = 'deye-dual-flow-card';
const MDI = {
  "mdi:weather-sunny": "M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z",
  "mdi:weather-partly-cloudy": "M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",
  "mdi:calendar-today": "M7,10H12V15H7M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z",
  "mdi:calendar-arrow-right": "M19 3H18V1H16V3H8V1H6V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.89 20.1 3 19 3M19 19H5V8H19V19M12 17V15H8V12H12V10L16 13.5L12 17Z",
  "mdi:transmission-tower-import": "M11.39 5.45L9.61 4.55L10.87 2H19.34L20.61 4.55L18.83 5.44L18.11 4H12.11L11.39 5.45M21.73 8H17.2L16.41 5H13.81L13 8H8.5L7.21 10.55L9 11.44L9.73 10H20.5L21.21 11.45L23 10.56L21.73 8M20.88 22H18.81L18.57 21.1L15.11 15.9L11.64 21.1L11.41 22H9.34L12.23 11H14.3L13.94 12.35L15.11 14.1L16.27 12.35L15.92 11H18L20.88 22M14.5 15L13.61 13.65L12.43 18.13L14.5 15M17.79 18.12L16.61 13.64L15.71 15L17.79 18.12M9 16L5 12V15H1V17H5V20L9 16Z",
  "mdi:battery-charging": "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15",
  "mdi:thermometer": "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",
  "mdi:lightning-bolt": "M11 15H6L13 1V9H18L11 23V15Z",
  "mdi:link-variant": "M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76V7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24V16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",
  "mdi:link-variant-off": "M2,5.27L3.28,4L20,20.72L18.73,22L13.9,17.17L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L12.5,15.76L10.88,14.15C10.87,14.39 10.77,14.64 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C8.12,13.77 7.63,12.37 7.72,11L2,5.27M12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.79,8.97L9.38,7.55L12.71,4.22M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.2,10.54 16.61,12.5 16.06,14.23L14.28,12.46C14.23,11.78 13.94,11.11 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z",
  "mdi:transmission-tower": "M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H17.38L18.1,11.45L19.89,10.56L18.62,8M17.77,22H15.7L15.46,21.1L12,15.9L8.53,21.1L8.3,22H6.23L9.12,11H11.19L10.83,12.35L12,14.1L13.16,12.35L12.81,11H14.88L17.77,22M11.4,15L10.5,13.65L9.32,18.13L11.4,15M14.68,18.12L13.5,13.64L12.6,15L14.68,18.12Z",
  "mdi:transmission-tower-off": "M22.1 21.5L2.4 1.7L1.1 3L6.1 8H5.4L4.1 10.5L5.9 11.4L6.6 10H8.1L9.1 11L6.2 22H8.3L8.5 21.1L12 15.9L15.5 21.1L15.7 22H17.8L17 18.8L20.9 22.7L22.1 21.5M9.3 18.1L10.5 13.6L11.4 14.9L9.3 18.1M14.7 18.1L12.6 15L12.8 14.7L14.1 16L14.7 18.1M14.2 11H14.9L15.1 11.9L14.2 11M14.1 8H18.6L19.9 10.6L18.1 11.5L17.4 10H13.2L10.2 7L10.7 5H13.3L14.1 8M8.4 5.2L6.9 3.7L7.8 2H16.3L17.6 4.5L15.8 5.4L15 4H9L8.4 5.2Z",
  "mdi:home": "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",
  "mdi:solar-power": "M11.45,2V5.55L15,3.77L11.45,2M10.45,8L8,10.46L11.75,11.71L10.45,8M2,11.45L3.77,15L5.55,11.45H2M10,2H2V10C2.57,10.17 3.17,10.25 3.77,10.25C7.35,10.26 10.26,7.35 10.27,3.75C10.26,3.16 10.17,2.57 10,2M17,22V16H14L19,7V13H22L17,22Z",
  "mdi:solar-panel": "M4,2H20A2,2 0 0,1 22,4V14A2,2 0 0,1 20,16H15V20H18V22H13V16H11V22H6V20H9V16H4A2,2 0 0,1 2,14V4A2,2 0 0,1 4,2M4,4V8H11V4H4M4,14H11V10H4V14M20,14V10H13V14H20M20,4H13V8H20V4Z",
  "mdi:leaf": "M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z",
  "mdi:heat-pump": "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M12.75 7.08C13.57 7.2 14.32 7.5 14.95 8L12.75 10.19V7.08M11.25 7.08V10.19L9.05 8C9.68 7.5 10.43 7.2 11.25 7.08M8 9.05L10.19 11.25H7.08C7.2 10.43 7.5 9.68 8 9.05M7.08 12.75H10.19L8 14.95C7.5 14.32 7.2 13.57 7.08 12.75M11.25 16.92C10.43 16.8 9.68 16.5 9.05 16L11.25 13.81V16.92M12 13C11.45 13 11 12.55 11 12S11.45 11 12 11 13 11.45 13 12 12.55 13 12 13M12.75 16.92V13.81L14.95 16C14.32 16.5 13.57 16.8 12.75 16.92M16 14.95L13.81 12.75H16.92C16.8 13.57 16.5 14.32 16 14.95M13.81 11.25L16 9.05C16.5 9.69 16.8 10.44 16.92 11.25H13.81Z",
  "mdi:hvac": "M8.58 14C8.3 13.55 8.11 13.03 8.06 12.5H15.94C15.89 13.03 15.7 13.55 15.47 14H8.58M12 16C10.97 16 10.08 15.61 9.38 15H14.63C13.92 15.61 13.03 16 12 16M12 8C13.03 8 13.92 8.39 14.63 9H9.38C10.08 8.39 10.97 8 12 8M8.58 10H15.42C15.7 10.45 15.89 10.97 15.94 11.5H8.06C8.11 10.97 8.3 10.45 8.58 10M3 3V21H21V3H3M12 18C8.67 18 6 15.33 6 12S8.67 6 12 6 18 8.67 18 12 15.33 18 12 18Z",
  "mdi:car-electric": "M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z",
  "mdi:ev-station": "M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z",
  "mdi:water-boiler": "M8 2C6.89 2 6 2.89 6 4V16C6 17.11 6.89 18 8 18H9V20H6V22H9C10.11 22 11 21.11 11 20V18H13V20C13 21.11 13.89 22 15 22H18V20H15V18H16C17.11 18 18 17.11 18 16V4C18 2.89 17.11 2 16 2H8M12 4.97A2 2 0 0 1 14 6.97A2 2 0 0 1 12 8.97A2 2 0 0 1 10 6.97A2 2 0 0 1 12 4.97M10 14.5H14V16H10V14.5Z",
  "mdi:current-ac": "M12.43 11C12.28 10.84 10 7 7 7S2.32 10.18 2 11V13H11.57C11.72 13.16 14 17 17 17S21.68 13.82 22 13V11H12.43M7 9C8.17 9 9.18 9.85 10 11H4.31C4.78 10.17 5.54 9 7 9M17 15C15.83 15 14.82 14.15 14 13H19.69C19.22 13.83 18.46 15 17 15Z",
  "mdi:currency-eur": "M15 18.5C12.5 18.5 10.32 17.08 9.24 15H15L16 13H8.58C8.53 12.67 8.5 12.34 8.5 12S8.53 11.33 8.58 11H15L16 9H9.24C10.32 6.92 12.5 5.5 15 5.5C16.61 5.5 18.09 6.09 19.23 7.07L21 5.3C19.41 3.87 17.3 3 15 3C11.08 3 7.76 5.5 6.5 9H3L2 11H6.06C6 11.33 6 11.66 6 12S6 12.67 6.06 13H3L2 15H6.5C7.76 18.5 11.08 21 15 21C17.31 21 19.41 20.13 21 18.7L19.22 16.93C18.09 17.91 16.62 18.5 15 18.5Z",
  "mdi:power-plug": "M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z",
  "mdi:engine": "M7,4V6H10V8H7L5,10V13H3V10H1V18H3V15H5V18H8L10,20H18V16H20V19H23V9H20V12H18V8H12V6H15V4H7Z",
  "mdi:battery": "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-10": "M16,18H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-20": "M16,17H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-30": "M16,15H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-40": "M16,14H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-50": "M16,13H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-60": "M16,12H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-70": "M16,10H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-80": "M16,9H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z",
  "mdi:battery-90": "M16,8H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z"
};

/* ───────── Langues ─────────
   Une ligne par texte, dans l'ordre de LANGS ; le français sert de clé. Pour ajouter une langue : une entrée dans LANGS et une colonne ici. */
const LANGS = { fr: 'Français', en: 'English', de: 'Deutsch', es: 'Español', it: 'Italiano', nl: 'Nederlands', pt: 'Português', pl: 'Polski' };
const WORDS = Object.fromEntries(`
Réseau|Grid|Netz|Red|Rete|Net|Rede|Sieć
Maison|Home|Haus|Casa|Casa|Huis|Casa|Dom
Batterie|Battery|Batterie|Batería|Batteria|Batterij|Bateria|Bateria
Solaire|Solar|Solar|Solar|Solare|Zon|Solar|Solar
Compteur|Meter|Zähler|Contador|Contatore|Meter|Contador|Licznik
Coupure|Outage|Ausfall|Corte|Blackout|Uitval|Falha|Awaria
Onduleurs|Inverters|Wechselrichter|Inversores|Inverter|Omvormers|Inversores|Falowniki
Liaison entre les Deye|Link between the Deye|Verbindung zwischen den Deye|Enlace entre los Deye|Collegamento tra i Deye|Koppeling tussen de Deye|Ligação entre os Deye|Połączenie między Deye
PV revente|Export PV|Verkauf PV|PV venta|PV vendita|PV verkoop|PV venda|PV sprzedaż
Revente|Export|Verkauf|Venta|Vendita|Verkoop|Venda|Sprzedaż
Clim|A/C|Klima|Clima|Clima|Airco|AC|Klima
Borne VE|EV charger|Wallbox|Cargador VE|Wallbox|Laadpaal|Carregador VE|Ładowarka EV
Chauffe-eau|Water heater|Warmwasser|Termo|Boiler|Boiler|Termoacumulador|Bojler
Valeurs d’exemple|Example values|Beispielwerte|Valores de ejemplo|Valori di esempio|Voorbeeldwaarden|Valores de exemplo|Przykładowe wartości
Ouvrir|Open|Öffnen|Abrir|Apri|Openen|Abrir|Otwórz
Total|Total|Gesamt|Total|Totale|Totaal|Total|Razem
auto.|indep.|autark|autón.|auton.|auton.|auton.|auton.
Flux d'énergie des onduleurs|Inverter energy flow|Energiefluss der Wechselrichter|Flujo de energía de los inversores|Flusso di energia degli inverter|Energiestroom van de omvormers|Fluxo de energia dos inversores|Przepływ energii falowników
Flux d’énergie de 1 à 16 onduleurs Deye : réseau, solaire, batterie, maison et appareils|Energy flow for 1 to 16 Deye inverters: grid, solar, battery, home and devices|Energiefluss für 1 bis 16 Deye-Wechselrichter: Netz, Solar, Batterie, Haus und Geräte|Flujo de energía de 1 a 16 inversores Deye: red, solar, batería, casa y aparatos|Flusso di energia per 1-16 inverter Deye: rete, solare, batteria, casa e dispositivi|Energiestroom voor 1 tot 16 Deye-omvormers: net, zon, batterij, huis en apparaten|Fluxo de energia de 1 a 16 inversores Deye: rede, solar, bateria, casa e aparelhos|Przepływ energii dla 1–16 falowników Deye: sieć, solar, bateria, dom i urządzenia
Langue|Language|Sprache|Idioma|Lingua|Taal|Idioma|Język
Langue de la carte|Card language|Sprache der Karte|Idioma de la tarjeta|Lingua della scheda|Taal van de kaart|Idioma do cartão|Język karty
Automatique (langue de Home Assistant)|Automatic (Home Assistant language)|Automatisch (Sprache von Home Assistant)|Automático (idioma de Home Assistant)|Automatico (lingua di Home Assistant)|Automatisch (taal van Home Assistant)|Automático (idioma do Home Assistant)|Automatycznie (język Home Assistant)
Automatique|Automatic|Automatisch|Automático|Automatico|Automatisch|Automático|Automatycznie
Les noms que tu as saisis toi-même ne sont pas traduits.|Names you typed yourself are not translated.|Selbst eingegebene Namen werden nicht übersetzt.|Los nombres que hayas escrito no se traducen.|I nomi inseriti da te non vengono tradotti.|Zelf ingevoerde namen worden niet vertaald.|Os nomes introduzidos por ti não são traduzidos.|Nazwy wpisane ręcznie nie są tłumaczone.
Carte|Card|Karte|Tarjeta|Scheda|Kaart|Cartão|Karta
Éléments|Elements|Elemente|Elementos|Elementi|Elementen|Elementos|Elementy
Appareils|Devices|Geräte|Aparatos|Dispositivi|Apparaten|Aparelhos|Urządzenia
Appareil|Device|Gerät|Aparato|Dispositivo|Apparaat|Aparelho|Urządzenie
Ajouter un appareil|Add a device|Gerät hinzufügen|Añadir un aparato|Aggiungi un dispositivo|Apparaat toevoegen|Adicionar um aparelho|Dodaj urządzenie
Bandeau d’infos|Info bar|Infoleiste|Barra de información|Barra informazioni|Infobalk|Barra de informações|Pasek informacji
Info|Info|Info|Info|Info|Info|Info|Info
Ajouter une info|Add an info item|Info hinzufügen|Añadir una info|Aggiungi un’info|Info toevoegen|Adicionar uma info|Dodaj informację
Boutons|Buttons|Schaltflächen|Botones|Pulsanti|Knoppen|Botões|Przyciski
Bouton|Button|Schaltfläche|Botón|Pulsante|Knop|Botão|Przycisk
Ajouter un bouton|Add a button|Schaltfläche hinzufügen|Añadir un botón|Aggiungi un pulsante|Knop toevoegen|Adicionar um botão|Dodaj przycisk
Monter|Move up|Nach oben|Subir|Sposta su|Omhoog|Mover para cima|W górę
Descendre|Move down|Nach unten|Bajar|Sposta giù|Omlaag|Mover para baixo|W dół
Dupliquer|Duplicate|Duplizieren|Duplicar|Duplica|Dupliceren|Duplicar|Duplikuj
Supprimer|Delete|Löschen|Eliminar|Elimina|Verwijderen|Eliminar|Usuń
Retour|Back|Zurück|Volver|Indietro|Terug|Voltar|Wstecz
Côté maison|Home side|Hausseite|Lado casa|Lato casa|Huiszijde|Lado da casa|Strona domu
Côté réseau|Grid side|Netzseite|Lado red|Lato rete|Netzijde|Lado da rede|Strona sieci
Côté réseau (avant les Deye)|Grid side (before the Deye)|Netzseite (vor den Deye)|Lado red (antes de los Deye)|Lato rete (prima dei Deye)|Netzijde (vóór de Deye)|Lado da rede (antes dos Deye)|Strona sieci (przed Deye)
Côté maison (LOAD)|Home side (LOAD)|Hausseite (LOAD)|Lado casa (LOAD)|Lato casa (LOAD)|Huiszijde (LOAD)|Lado da casa (LOAD)|Strona domu (LOAD)
Nombre de Deye|Number of Deye|Anzahl Deye|Número de Deye|Numero di Deye|Aantal Deye|Número de Deye|Liczba Deye
Apparence|Appearance|Darstellung|Apariencia|Aspetto|Weergave|Aparência|Wygląd
Valeurs et affichage|Values and display|Werte und Anzeige|Valores y visualización|Valori e visualizzazione|Waarden en weergave|Valores e apresentação|Wartości i wyświetlanie
Boules et vitesse|Dots and speed|Punkte und Geschwindigkeit|Puntos y velocidad|Punti e velocità|Stippen en snelheid|Pontos e velocidade|Kropki i prędkość
Total solaire|Solar total|Solar gesamt|Total solar|Totale solare|Zon totaal|Total solar|Suma solarna
CO₂|CO₂|CO₂|CO₂|CO₂|CO₂|CO₂|CO₂
Onduleur de revente|Export inverter|Verkaufs-Wechselrichter|Inversor de venta|Inverter di vendita|Verkoopomvormer|Inversor de venda|Falownik sprzedażowy
Format de la valeur|Value format|Werteformat|Formato del valor|Formato del valore|Waardeformaat|Formato do valor|Format wartości
Info secondaire|Secondary info|Zusatzinfo|Información secundaria|Informazione secondaria|Secundaire info|Informação secundária|Informacja dodatkowa
Actions au clic|Tap actions|Tipp-Aktionen|Acciones al pulsar|Azioni al tocco|Tikacties|Ações ao tocar|Akcje po dotknięciu
Couleurs|Colors|Farben|Colores|Colori|Kleuren|Cores|Kolory
Sens actif seulement|Active direction only|Nur aktive Richtung|Solo el sentido activo|Solo direzione attiva|Alleen actieve richting|Só o sentido ativo|Tylko aktywny kierunek
Sens actif, rien à zéro|Active direction, blank at zero|Aktive Richtung, bei null leer|Sentido activo, vacío en cero|Direzione attiva, vuoto a zero|Actieve richting, leeg bij nul|Sentido ativo, vazio a zero|Aktywny kierunek, puste przy zerze
Les deux sens|Both directions|Beide Richtungen|Ambos sentidos|Entrambe le direzioni|Beide richtingen|Ambos os sentidos|Oba kierunki
Consommation|Consumption|Verbrauch|Consumo|Consumo|Verbruik|Consumo|Pobór
Production|Production|Erzeugung|Producción|Produzione|Productie|Produção|Produkcja
Selon le sens|By direction|Je nach Richtung|Según el sentido|In base alla direzione|Volgens richting|Conforme o sentido|Według kierunku
Mesures|Measurements|Messwerte|Medidas|Misure|Metingen|Medições|Pomiary
Panneaux solaires|Solar panels|Solarmodule|Paneles solares|Pannelli solari|Zonnepanelen|Painéis solares|Panele słoneczne
Cercle PV|PV circle|PV-Kreis|Círculo PV|Cerchio PV|PV-cirkel|Círculo PV|Okrąg PV
Port GEN|GEN port|GEN-Anschluss|Puerto GEN|Porta GEN|GEN-poort|Porta GEN|Port GEN
Lignes et boules|Lines and dots|Linien und Punkte|Líneas y puntos|Linee e punti|Lijnen en stippen|Linhas e pontos|Linie i kropki
Fixe|Fixed|Fest|Fijo|Fisso|Vast|Fixa|Stała
Selon la puissance|By power|Nach Leistung|Según la potencia|In base alla potenza|Volgens vermogen|Conforme a potência|Według mocy
De l’appareil|Device color|Farbe des Geräts|Del aparato|Del dispositivo|Van het apparaat|Do aparelho|Urządzenia
De la source|Source color|Farbe der Quelle|De la fuente|Della sorgente|Van de bron|Da fonte|Źródła
Lignes sans courant|Lines without flow|Linien ohne Fluss|Líneas sin corriente|Linee senza flusso|Lijnen zonder stroom|Linhas sem corrente|Linie bez przepływu
Normales|Normal|Normal|Normales|Normali|Normaal|Normais|Normalne
Grises|Grey|Grau|Grises|Grigie|Grijs|Cinzentas|Szare
Transparentes|Transparent|Transparent|Transparentes|Trasparenti|Transparant|Transparentes|Przezroczyste
Grises et transparentes|Grey and transparent|Grau und transparent|Grises y transparentes|Grigie e trasparenti|Grijs en transparant|Cinzentas e transparentes|Szare i przezroczyste
Masquées|Hidden|Ausgeblendet|Ocultas|Nascoste|Verborgen|Ocultas|Ukryte
Bulle des onduleurs|Inverter group|Wechselrichter-Gruppe|Grupo de inversores|Gruppo inverter|Omvormergroep|Grupo de inversores|Grupa falowników
CSS avancé|Advanced CSS|Erweitertes CSS|CSS avanzado|CSS avanzato|Geavanceerde CSS|CSS avançado|Zaawansowany CSS
Total par onduleur|Total per inverter|Gesamt je Wechselrichter|Total por inversor|Totale per inverter|Totaal per omvormer|Total por inversor|Suma na falownik
Détail PV1, PV2, PV3|PV1, PV2, PV3 details|Details PV1, PV2, PV3|Detalle PV1, PV2, PV3|Dettaglio PV1, PV2, PV3|Detail PV1, PV2, PV3|Detalhe PV1, PV2, PV3|Szczegóły PV1, PV2, PV3
Calculée : GRID + sortie AC|Calculated: GRID + AC output|Berechnet: GRID + AC-Ausgang|Calculado: GRID + salida CA|Calcolato: GRID + uscita AC|Berekend: GRID + AC-uitgang|Calculado: GRID + saída CA|Obliczone: GRID + wyjście AC
Entité LOAD|LOAD entity|LOAD-Entität|Entidad LOAD|Entità LOAD|LOAD-entiteit|Entidade LOAD|Encja LOAD
Calée sur le compteur|Matched to the meter|An den Zähler angeglichen|Ajustado al contador|Allineato al contatore|Afgestemd op de meter|Ajustado ao contador|Dopasowane do licznika
En bas|Bottom|Unten|Abajo|In basso|Onder|Em baixo|Na dole
En haut|Top|Oben|Arriba|In alto|Boven|Em cima|Na górze
Au milieu|Middle|Mitte|En el centro|Al centro|Midden|Ao meio|Pośrodku
Format des nombres|Number format|Zahlenformat|Formato de números|Formato dei numeri|Getalnotatie|Formato dos números|Format liczb
boules/s|dots/s|Punkte/s|puntos/s|punti/s|stippen/s|pontos/s|kropek/s
Douce|Smooth|Sanft|Suave|Graduale|Geleidelijk|Suave|Łagodna
Proportionnelle|Proportional|Proportional|Proporcional|Proporzionale|Evenredig|Proporcional|Proporcjonalna
Compteur et Deye|Meter and Deye|Zähler und Deye|Contador y Deye|Contatore e Deye|Meter en Deye|Contador e Deye|Licznik i Deye
Doublée : Deye et compteur|Double: Deye and meter|Doppelt: Deye und Zähler|Doble: Deye y contador|Doppio: Deye e contatore|Dubbel: Deye en meter|Duplo: Deye e contador|Podwójnie: Deye i licznik
Coupure de courant|Power outage|Stromausfall|Corte de corriente|Interruzione di corrente|Stroomuitval|Falha de energia|Awaria zasilania
Puissance bas carbone|Low-carbon power|CO₂-arme Leistung|Potencia baja en carbono|Potenza a basse emissioni|CO₂-arm vermogen|Potência de baixo carbono|Moc niskoemisyjna
Pourcentage bas carbone|Low-carbon percentage|CO₂-armer Anteil|Porcentaje bajo en carbono|Percentuale a basse emissioni|CO₂-arm percentage|Percentagem de baixo carbono|Udział niskoemisyjny
Style|Style|Stil|Estilo|Stile|Stijl|Estilo|Styl
Halo|Halo|Halo|Halo|Alone|Halo|Halo|Halo
Tuiles|Tiles|Kacheln|Mosaicos|Riquadri|Tegels|Mosaicos|Kafelki
Verre|Glass|Glas|Cristal|Vetro|Glas|Vidro|Szkło
Nuit|Night|Nacht|Noche|Notte|Nacht|Noite|Noc
Carbone|Carbon|Carbon|Carbono|Carbonio|Carbon|Carbono|Karbon
Doux|Soft|Weich|Suave|Morbido|Zacht|Suave|Miękki
Classique|Classic|Klassisch|Clásico|Classico|Klassiek|Clássico|Klasyczny
Plein|Solid|Gefüllt|Relleno|Pieno|Gevuld|Cheio|Pełny
Relief|Embossed|Relief|Relieve|Rilievo|Reliëf|Relevo|Relief
Synoptique GTC|BMS mimic|GLT-Schaubild|Sinóptico BMS|Sinottico BMS|GBS-schema|Sinóptico GTC|Synoptyka BMS
Plan|Blueprint|Blaupause|Plano|Progetto|Blauwdruk|Planta|Plan
Minimal|Minimal|Minimal|Mínimo|Minimale|Minimaal|Mínimo|Minimalny
Contraste|Contrast|Kontrast|Contraste|Contrasto|Contrast|Contraste|Kontrast
Disposition|Layout|Anordnung|Disposición|Disposizione|Indeling|Disposição|Układ
Par étages|Tiered|In Ebenen|Por niveles|A livelli|In lagen|Por níveis|Piętrowy
Original|Original|Original|Original|Originale|Origineel|Original|Oryginalny
Face à face|Face to face|Gegenüber|Frente a frente|Faccia a faccia|Tegenover elkaar|Frente a frente|Naprzeciw siebie
Verticale|Vertical|Vertikal|Vertical|Verticale|Verticaal|Vertical|Pionowy
Compacte|Compact|Kompakt|Compacta|Compatta|Compact|Compacta|Kompaktowy
Placement des Deye|Deye placement|Platzierung der Deye|Colocación de los Deye|Posizione dei Deye|Plaatsing van de Deye|Posição dos Deye|Rozmieszczenie Deye
Côte à côte|Side by side|Nebeneinander|Lado a lado|Affiancati|Naast elkaar|Lado a lado|Obok siebie
L’un sur l’autre|Stacked|Übereinander|Uno sobre otro|Sovrapposti|Boven elkaar|Um sobre o outro|Jeden nad drugim
Rack|Rack|Rack|Rack|Rack|Rack|Rack|Rack
Tuile unique|Single tile|Eine Kachel|Mosaico único|Riquadro unico|Eén tegel|Mosaico único|Jeden kafelek
Répartition sous la maison (solaire, réseau, batterie)|Breakdown below the home (solar, grid, battery)|Aufteilung unter dem Haus (Solar, Netz, Batterie)|Reparto bajo la casa (solar, red, batería)|Ripartizione sotto la casa (solare, rete, batteria)|Verdeling onder het huis (zon, net, batterij)|Repartição sob a casa (solar, rede, bateria)|Podział pod domem (solar, sieć, bateria)
Aucune|None|Keine|Ninguno|Nessuna|Geen|Nenhuma|Brak
Pourcentages|Percentages|Prozentwerte|Porcentajes|Percentuali|Percentages|Percentagens|Procenty
Pastilles|Pills|Pillen|Píldoras|Pillole|Pillen|Pastilhas|Pigułki
Icônes|Icons|Symbole|Iconos|Icone|Pictogrammen|Ícones|Ikony
Liste|List|Liste|Lista|Elenco|Lijst|Lista|Lista
Barre unique|Single bar|Ein Balken|Barra única|Barra unica|Eén balk|Barra única|Jeden pasek
Jauges|Gauges|Anzeigebalken|Indicadores|Indicatori|Meters|Indicadores|Wskaźniki
Anneaux|Rings|Ringe|Anillos|Anelli|Ringen|Anéis|Pierścienie
Colonnes|Columns|Säulen|Columnas|Colonne|Kolommen|Colunas|Kolumny
Arrivée GRID (par étages)|GRID entry (tiered)|GRID-Eingang (in Ebenen)|Entrada GRID (por niveles)|Ingresso GRID (a livelli)|GRID-ingang (in lagen)|Entrada GRID (por níveis)|Wejście GRID (piętrowy)
Départ LOAD (par étages)|LOAD exit (tiered)|LOAD-Ausgang (in Ebenen)|Salida LOAD (por niveles)|Uscita LOAD (a livelli)|LOAD-uitgang (in lagen)|Saída LOAD (por níveis)|Wyjście LOAD (piętrowy)
Contenu des tuiles Deye|Deye tile content|Inhalt der Deye-Kacheln|Contenido de los mosaicos Deye|Contenuto dei riquadri Deye|Inhoud van de Deye-tegels|Conteúdo dos mosaicos Deye|Zawartość kafelków Deye
Barres|Bars|Balken|Barras|Barre|Balken|Barras|Paski
Jauge|Gauge|Rundanzeige|Medidor|Indicatore|Meter|Medidor|Wskaźnik
Ports|Ports|Anschlüsse|Puertos|Porte|Poorten|Portas|Porty
Animation des lignes|Line animation|Linienanimation|Animación de las líneas|Animazione delle linee|Lijnanimatie|Animação das linhas|Animacja linii
Boules|Dots|Punkte|Puntos|Punti|Stippen|Pontos|Kropki
Flèches|Arrows|Pfeile|Flechas|Frecce|Pijlen|Setas|Strzałki
Comètes|Comets|Kometen|Cometas|Comete|Kometen|Cometas|Komety
Tirets|Dashes|Striche|Guiones|Tratteggi|Streepjes|Traços|Kreski
Affichage à zéro|Display at zero|Anzeige bei null|Visualización en cero|Visualizzazione a zero|Weergave bij nul|Apresentação a zero|Wyświetlanie przy zerze
Animation|Animation|Animation|Animación|Animazione|Animatie|Animação|Animacja
Conditions de visibilité|Visibility conditions|Sichtbarkeitsbedingungen|Condiciones de visibilidad|Condizioni di visibilità|Zichtbaarheidsvoorwaarden|Condições de visibilidade|Warunki widoczności
Afficher le solaire (PV) dans les Deye|Show solar (PV) in the Deye|Solar (PV) in den Deye anzeigen|Mostrar el solar (PV) en los Deye|Mostra il solare (PV) nei Deye|Zon (PV) in de Deye tonen|Mostrar o solar (PV) nos Deye|Pokaż solar (PV) w Deye
Nombre d’onduleurs Deye (1 à 16)|Number of Deye inverters (1 to 16)|Anzahl der Deye-Wechselrichter (1 bis 16)|Número de inversores Deye (1 a 16)|Numero di inverter Deye (da 1 a 16)|Aantal Deye-omvormers (1 tot 16)|Número de inversores Deye (1 a 16)|Liczba falowników Deye (1 do 16)
Température|Temperature|Temperatur|Temperatura|Temperatura|Temperatuur|Temperatura|Temperatura
Puissance nominale|Rated power|Nennleistung|Potencia nominal|Potenza nominale|Nominaal vermogen|Potência nominal|Moc znamionowa
Afficher l’autonomie (%)|Show self-sufficiency (%)|Autarkie anzeigen (%)|Mostrar la autonomía (%)|Mostra l’autonomia (%)|Zelfvoorziening tonen (%)|Mostrar a autonomia (%)|Pokaż samowystarczalność (%)
Remplir selon la charge|Fill by charge level|Nach Ladestand füllen|Rellenar según la carga|Riempi in base alla carica|Vullen volgens lading|Preencher conforme a carga|Wypełniaj według naładowania
Capacité (kWh ou entité)|Capacity (kWh or entity)|Kapazität (kWh oder Entität)|Capacidad (kWh o entidad)|Capacità (kWh o entità)|Capaciteit (kWh of entiteit)|Capacidade (kWh ou entidade)|Pojemność (kWh lub encja)
Réserve non utilisée|Unused reserve|Ungenutzte Reserve|Reserva no utilizada|Riserva non utilizzata|Ongebruikte reserve|Reserva não utilizada|Niewykorzystana rezerwa
Alerte au-dessus de|Alert above|Warnung über|Alerta por encima de|Avviso sopra|Waarschuwing boven|Alerta acima de|Alarm powyżej
Position du bandeau|Info bar position|Position der Infoleiste|Posición de la barra|Posizione della barra|Positie van de infobalk|Posição da barra|Położenie paska
Couleur selon l’état (YAML)|Color by state (YAML)|Farbe nach Zustand (YAML)|Color según el estado (YAML)|Colore in base allo stato (YAML)|Kleur volgens status (YAML)|Cor conforme o estado (YAML)|Kolor według stanu (YAML)
Tension|Voltage|Spannung|Tensión|Tensione|Spanning|Tensão|Napięcie
Décimales de la tension|Voltage decimals|Nachkommastellen der Spannung|Decimales de la tensión|Decimali della tensione|Decimalen van de spanning|Casas decimais da tensão|Miejsca dziesiętne napięcia
État normal|Normal state|Normalzustand|Estado normal|Stato normale|Normale status|Estado normal|Stan normalny
Afficher|Show|Anzeigen|Mostrar|Mostra|Tonen|Mostrar|Pokaż
Titre|Title|Titel|Título|Titolo|Titel|Título|Tytuł
Panneaux|Panels|Module|Paneles|Pannelli|Panelen|Painéis|Panele
Valeur LOAD des Deye|Deye LOAD value|LOAD-Wert der Deye|Valor LOAD de los Deye|Valore LOAD dei Deye|LOAD-waarde van de Deye|Valor LOAD dos Deye|Wartość LOAD Deye
Éléments cliquables|Clickable elements|Klickbare Elemente|Elementos pulsables|Elementi cliccabili|Klikbare elementen|Elementos clicáveis|Klikalne elementy
Trier les appareils par puissance|Sort devices by power|Geräte nach Leistung sortieren|Ordenar los aparatos por potencia|Ordina i dispositivi per potenza|Apparaten sorteren op vermogen|Ordenar os aparelhos por potência|Sortuj urządzenia według mocy
Passer en kW à partir de|Switch to kW from|In kW ab|Pasar a kW a partir de|Passa a kW da|Naar kW vanaf|Passar a kW a partir de|Przejdź na kW od
Décimales en kW|kW decimals|Nachkommastellen in kW|Decimales en kW|Decimali in kW|Decimalen in kW|Casas decimais em kW|Miejsca dziesiętne w kW
Décimales en W|W decimals|Nachkommastellen in W|Decimales en W|Decimali in W|Decimalen in W|Casas decimais em W|Miejsca dziesiętne w W
Garder les zéros finaux|Keep trailing zeros|Nachgestellte Nullen behalten|Conservar los ceros finales|Mantieni gli zeri finali|Nullen achteraan behouden|Manter os zeros finais|Zachowaj końcowe zera
Espace avant l’unité|Space before the unit|Leerzeichen vor der Einheit|Espacio antes de la unidad|Spazio prima dell’unità|Spatie vóór de eenheid|Espaço antes da unidade|Spacja przed jednostką
Design|Design|Design|Diseño|Design|Ontwerp|Design|Wygląd
Couleur des lignes d’appareil|Device line color|Farbe der Gerätelinien|Color de las líneas de aparato|Colore delle linee dei dispositivi|Kleur van de apparaatlijnen|Cor das linhas dos aparelhos|Kolor linii urządzeń
Épaisseur des lignes|Line width|Linienstärke|Grosor de las líneas|Spessore delle linee|Lijndikte|Espessura das linhas|Grubość linii
Épaisseur à la puissance max|Width at max power|Stärke bei maximaler Leistung|Grosor a potencia máxima|Spessore alla potenza massima|Dikte bij max. vermogen|Espessura na potência máxima|Grubość przy mocy maks.
Compter le port GEN|Include the GEN port|GEN-Anschluss mitzählen|Contar el puerto GEN|Conta la porta GEN|GEN-poort meetellen|Contar a porta GEN|Uwzględnij port GEN
Compter le PV de revente|Include the export PV|Verkaufs-PV mitzählen|Contar el PV de venta|Conta il PV di vendita|Verkoop-PV meetellen|Contar o PV de venda|Uwzględnij PV sprzedażowe
Épaisseur (minimum)|Width (minimum)|Stärke (Minimum)|Grosor (mínimo)|Spessore (minimo)|Dikte (minimum)|Espessura (mínima)|Grubość (minimalna)
Taille des boules|Dot size|Größe der Punkte|Tamaño de los puntos|Dimensione dei punti|Grootte van de stippen|Tamanho dos pontos|Rozmiar kropek
Affichage|Display|Anzeige|Visualización|Visualizzazione|Weergave|Apresentação|Wyświetlanie
Transparence|Transparency|Transparenz|Transparencia|Trasparenza|Transparantie|Transparência|Przezroczystość
Gris|Grey|Grau|Gris|Grigio|Grijs|Cinzento|Szary
Griser aussi les cercles|Grey out circles too|Kreise ebenfalls ausgrauen|Poner en gris también los círculos|Ingrigisci anche i cerchi|Ook de cirkels grijs maken|Acinzentar também os círculos|Wyszarz także okręgi
CSS de la carte|Card CSS|CSS der Karte|CSS de la tarjeta|CSS della scheda|CSS van de kaart|CSS do cartão|CSS karty
CSS du dessin|Drawing CSS|CSS der Zeichnung|CSS del dibujo|CSS del disegno|CSS van de tekening|CSS do desenho|CSS rysunku
Puissance qui donne la vitesse max|Power for max speed|Leistung für maximale Geschwindigkeit|Potencia para la velocidad máxima|Potenza per la velocità massima|Vermogen voor max. snelheid|Potência para a velocidade máxima|Moc dla prędkości maks.
Vitesse max|Max speed|Maximale Geschwindigkeit|Velocidad máxima|Velocità massima|Max. snelheid|Velocidade máxima|Prędkość maks.
Progression|Curve|Verlauf|Progresión|Progressione|Verloop|Progressão|Przebieg
Aucune boule en dessous de|No dots below|Keine Punkte unter|Sin puntos por debajo de|Nessun punto sotto|Geen stippen onder|Sem pontos abaixo de|Brak kropek poniżej
Désactiver les boules|Disable dots|Punkte deaktivieren|Desactivar los puntos|Disattiva i punti|Stippen uitschakelen|Desativar os pontos|Wyłącz kropki
Entité|Entity|Entität|Entidad|Entità|Entiteit|Entidade|Encja
Entité du compteur (Shelly)|Meter entity (Shelly)|Zähler-Entität (Shelly)|Entidad del contador (Shelly)|Entità del contatore (Shelly)|Meterentiteit (Shelly)|Entidade do contador (Shelly)|Encja licznika (Shelly)
Nom du compteur|Meter name|Name des Zählers|Nombre del contador|Nome del contatore|Naam van de meter|Nome do contador|Nazwa licznika
Nom de la valeur Deye|Deye value name|Name des Deye-Werts|Nombre del valor Deye|Nome del valore Deye|Naam van de Deye-waarde|Nome do valor Deye|Nazwa wartości Deye
Valeurs affichées|Displayed values|Angezeigte Werte|Valores mostrados|Valori mostrati|Getoonde waarden|Valores mostrados|Wyświetlane wartości
Nom|Name|Name|Nombre|Nome|Naam|Nome|Nazwa
Icône|Icon|Symbol|Icono|Icona|Pictogram|Ícone|Ikona
Couleur|Color|Farbe|Color|Colore|Kleur|Cor|Kolor
Soutirage / décharge|Import / discharge|Bezug / Entladung|Consumo / descarga|Prelievo / scarica|Afname / ontlading|Consumo / descarga|Pobór / rozładowanie
Injection / charge|Export / charge|Einspeisung / Ladung|Inyección / carga|Immissione / carica|Teruglevering / lading|Injeção / carga|Oddawanie / ładowanie
Au repos|Idle|Im Leerlauf|En reposo|A riposo|In rust|Em repouso|W spoczynku
Couleur au repos|Idle color|Farbe im Leerlauf|Color en reposo|Colore a riposo|Kleur in rust|Cor em repouso|Kolor w spoczynku
Couleur du cercle|Circle color|Farbe des Kreises|Color del círculo|Colore del cerchio|Kleur van de cirkel|Cor do círculo|Kolor okręgu
Colorer l’icône|Color the icon|Symbol einfärben|Colorear el icono|Colora l’icona|Pictogram kleuren|Colorir o ícone|Koloruj ikonę
Colorer la valeur|Color the value|Wert einfärben|Colorear el valor|Colora il valore|Waarde kleuren|Colorir o valor|Koloruj wartość
Sens affichés|Displayed directions|Angezeigte Richtungen|Sentidos mostrados|Direzioni mostrate|Getoonde richtingen|Sentidos mostrados|Wyświetlane kierunki
Inverser le signe|Invert the sign|Vorzeichen umkehren|Invertir el signo|Inverti il segno|Teken omkeren|Inverter o sinal|Odwróć znak
Compter comme zéro jusqu’à|Treat as zero up to|Als null werten bis|Contar como cero hasta|Considera zero fino a|Als nul tellen tot|Contar como zero até|Traktuj jako zero do
État pendant la coupure|State during the outage|Zustand beim Ausfall|Estado durante el corte|Stato durante l’interruzione|Status tijdens de uitval|Estado durante a falha|Stan podczas awarii
Texte affiché|Displayed text|Angezeigter Text|Texto mostrado|Testo mostrato|Getoonde tekst|Texto mostrado|Wyświetlany tekst
Icône affichée|Displayed icon|Angezeigtes Symbol|Icono mostrado|Icona mostrata|Getoond pictogram|Ícone mostrado|Wyświetlana ikona
Valeur affichée|Displayed value|Angezeigter Wert|Valor mostrado|Valore mostrato|Getoonde waarde|Valor mostrado|Wyświetlana wartość
Anneau solaire, réseau, batterie|Solar, grid, battery ring|Ring Solar, Netz, Batterie|Anillo solar, red, batería|Anello solare, rete, batteria|Ring zon, net, batterij|Anel solar, rede, bateria|Pierścień solar, sieć, bateria
Soustraire les appareils côté maison|Subtract home-side devices|Geräte der Hausseite abziehen|Restar los aparatos del lado casa|Sottrai i dispositivi lato casa|Apparaten aan huiszijde aftrekken|Subtrair os aparelhos do lado da casa|Odejmij urządzenia po stronie domu
Lignes affichées|Displayed rows|Angezeigte Zeilen|Filas mostradas|Righe mostrate|Getoonde regels|Linhas mostradas|Wyświetlane wiersze
Sortie AC|AC output|AC-Ausgang|Salida CA|Uscita AC|AC-uitgang|Saída CA|Wyjście AC
Puissance batterie|Battery power|Batterieleistung|Potencia de la batería|Potenza batteria|Batterijvermogen|Potência da bateria|Moc baterii
Charge batterie (%)|Battery charge (%)|Batterieladung (%)|Carga de la batería (%)|Carica batteria (%)|Batterijlading (%)|Carga da bateria (%)|Naładowanie baterii (%)
Facteur sur GRID|GRID factor|GRID-Faktor|Factor sobre GRID|Fattore su GRID|GRID-factor|Fator sobre GRID|Mnożnik GRID
Inverser GRID|Invert GRID|GRID umkehren|Invertir GRID|Inverti GRID|GRID omkeren|Inverter GRID|Odwróć GRID
Inverser la batterie|Invert the battery|Batterie umkehren|Invertir la batería|Inverti la batteria|Batterij omkeren|Inverter a bateria|Odwróć baterię
PV total (une ou plusieurs entités)|Total PV (one or more entities)|PV gesamt (eine oder mehrere Entitäten)|PV total (una o varias entidades)|PV totale (una o più entità)|PV totaal (één of meer entiteiten)|PV total (uma ou várias entidades)|Suma PV (jedna lub więcej encji)
Entité de charge (%)|Charge entity (%)|Ladestand-Entität (%)|Entidad de carga (%)|Entità di carica (%)|Ladingsentiteit (%)|Entidade de carga (%)|Encja naładowania (%)
Décimales de la charge|Charge decimals|Nachkommastellen des Ladestands|Decimales de la carga|Decimali della carica|Decimalen van de lading|Casas decimais da carga|Miejsca dziesiętne naładowania
Jaune en dessous de|Yellow below|Gelb unter|Amarillo por debajo de|Giallo sotto|Geel onder|Amarelo abaixo de|Żółty poniżej
Rouge en dessous de|Red below|Rot unter|Rojo por debajo de|Rosso sotto|Rood onder|Vermelho abaixo de|Czerwony poniżej
Nom de la sortie|Output name|Name des Ausgangs|Nombre de la salida|Nome dell’uscita|Naam van de uitgang|Nome da saída|Nazwa wyjścia
Couleur de la sortie|Output color|Farbe des Ausgangs|Color de la salida|Colore dell’uscita|Kleur van de uitgang|Cor da saída|Kolor wyjścia
Raccordement|Connection|Anschluss|Conexión|Collegamento|Aansluiting|Ligação|Podłączenie
Afficher à zéro|Show at zero|Bei null anzeigen|Mostrar en cero|Mostra a zero|Tonen bij nul|Mostrar a zero|Pokaż przy zerze
Afficher la valeur 0|Show the value 0|Wert 0 anzeigen|Mostrar el valor 0|Mostra il valore 0|Waarde 0 tonen|Mostrar o valor 0|Pokaż wartość 0
Inverser le sens des boules|Reverse the dots|Richtung der Punkte umkehren|Invertir el sentido de los puntos|Inverti il verso dei punti|Richting van de stippen omkeren|Inverter o sentido dos pontos|Odwróć kierunek kropek
Garder le signe négatif|Keep the negative sign|Minuszeichen behalten|Conservar el signo negativo|Mantieni il segno negativo|Minteken behouden|Manter o sinal negativo|Zachowaj znak minus
Débit fixe (vide = selon la puissance)|Fixed rate (empty = by power)|Feste Rate (leer = nach Leistung)|Ritmo fijo (vacío = según la potencia)|Ritmo fisso (vuoto = in base alla potenza)|Vast tempo (leeg = volgens vermogen)|Ritmo fixo (vazio = conforme a potência)|Stałe tempo (puste = według mocy)
Conditions (YAML)|Conditions (YAML)|Bedingungen (YAML)|Condiciones (YAML)|Condizioni (YAML)|Voorwaarden (YAML)|Condições (YAML)|Warunki (YAML)
Décimales|Decimals|Nachkommastellen|Decimales|Decimali|Decimalen|Casas decimais|Miejsca dziesiętne
Unité|Unit|Einheit|Unidad|Unità|Eenheid|Unidade|Jednostka
Template|Template|Template|Plantilla|Template|Template|Template|Szablon
Clic|Tap|Tippen|Pulsación|Tocco|Tikken|Toque|Dotknięcie
Appui long|Long press|Langes Drücken|Pulsación larga|Pressione prolungata|Lang indrukken|Toque longo|Długie naciśnięcie
Double clic|Double tap|Doppeltippen|Doble pulsación|Doppio tocco|Dubbel tikken|Toque duplo|Podwójne dotknięcie
Ajoute la puissance PV à GRID, BAT et LOAD, dans chaque onduleur.|Adds PV power to GRID, BAT and LOAD in each inverter.|Zeigt die PV-Leistung neben GRID, BAT und LOAD in jedem Wechselrichter.|Añade la potencia PV a GRID, BAT y LOAD en cada inversor.|Aggiunge la potenza PV a GRID, BAT e LOAD in ogni inverter.|Voegt het PV-vermogen toe aan GRID, BAT en LOAD in elke omvormer.|Acrescenta a potência PV a GRID, BAT e LOAD em cada inversor.|Dodaje moc PV do GRID, BAT i LOAD w każdym falowniku.
Les réglages d’un Deye retiré sont gardés : ils reviennent si tu augmentes de nouveau le nombre.|Settings of a removed Deye are kept and come back if you raise the number again.|Die Einstellungen eines entfernten Deye bleiben erhalten und sind wieder da, wenn du die Anzahl erhöhst.|Los ajustes de un Deye retirado se conservan y vuelven si aumentas de nuevo el número.|Le impostazioni di un Deye rimosso restano salvate e tornano se aumenti di nuovo il numero.|Instellingen van een verwijderde Deye blijven bewaard en komen terug als je het aantal weer verhoogt.|As definições de um Deye retirado são guardadas e voltam se aumentares de novo o número.|Ustawienia usuniętego Deye są zachowane i wracają po ponownym zwiększeniu liczby.
Sert à estimer le temps restant.|Used to estimate the remaining time.|Dient zur Schätzung der Restzeit.|Sirve para estimar el tiempo restante.|Serve a stimare il tempo rimanente.|Wordt gebruikt om de resterende tijd te schatten.|Serve para estimar o tempo restante.|Służy do szacowania pozostałego czasu.
Échelle des barres et de la jauge.|Scale of the bars and the gauge.|Skala der Balken und der Rundanzeige.|Escala de las barras y del medidor.|Scala delle barre e dell’indicatore.|Schaal van de balken en de meter.|Escala das barras e do medidor.|Skala pasków i wskaźnika.
Le cercle clignote en rouge ; 0 pour désactiver.|The circle flashes red; 0 to disable.|Der Kreis blinkt rot; 0 zum Deaktivieren.|El círculo parpadea en rojo; 0 para desactivar.|Il cerchio lampeggia in rosso; 0 per disattivare.|De cirkel knippert rood; 0 om uit te schakelen.|O círculo pisca a vermelho; 0 para desativar.|Okrąg miga na czerwono; 0 wyłącza.
Exemple : Rouge: "#e5484d"|Example: Red: "#e5484d"|Beispiel: Rot: "#e5484d"|Ejemplo: Rojo: "#e5484d"|Esempio: Rosso: "#e5484d"|Voorbeeld: Rood: "#e5484d"|Exemplo: Vermelho: "#e5484d"|Przykład: Czerwony: "#e5484d"
Vert si toutes les entités ont cet état, rouge sinon. Sans entité, la liaison est neutre.|Green if all entities have this state, red otherwise. Without an entity, the link is neutral.|Grün, wenn alle Entitäten diesen Zustand haben, sonst rot. Ohne Entität ist die Verbindung neutral.|Verde si todas las entidades tienen este estado, rojo si no. Sin entidad, el enlace es neutro.|Verde se tutte le entità hanno questo stato, altrimenti rosso. Senza entità il collegamento è neutro.|Groen als alle entiteiten deze status hebben, anders rood. Zonder entiteit is de koppeling neutraal.|Verde se todas as entidades tiverem este estado, vermelho caso contrário. Sem entidade, a ligação é neutra.|Zielony, gdy wszystkie encje mają ten stan, w przeciwnym razie czerwony. Bez encji połączenie jest neutralne.
La puissance max se règle dans « Boules et vitesse ».|Max power is set in “Dots and speed”.|Die maximale Leistung wird unter „Punkte und Geschwindigkeit“ eingestellt.|La potencia máxima se ajusta en «Puntos y velocidad».|La potenza massima si imposta in «Punti e velocità».|Het max. vermogen stel je in bij ‘Stippen en snelheid’.|A potência máxima define-se em «Pontos e velocidade».|Moc maksymalną ustawia się w „Kropki i prędkość”.
Boules par seconde à cette puissance ; 0 W donne 0.|Dots per second at this power; 0 W gives 0.|Punkte pro Sekunde bei dieser Leistung; 0 W ergibt 0.|Puntos por segundo a esta potencia; 0 W da 0.|Punti al secondo a questa potenza; 0 W dà 0.|Stippen per seconde bij dit vermogen; 0 W geeft 0.|Pontos por segundo a esta potência; 0 W dá 0.|Kropki na sekundę przy tej mocy; 0 W daje 0.
1 si la valeur est juste, 10 si elle est remontée dix fois trop petite.|1 if the value is right, 10 if it is reported ten times too small.|1, wenn der Wert stimmt; 10, wenn er zehnmal zu klein gemeldet wird.|1 si el valor es correcto, 10 si llega diez veces más pequeño.|1 se il valore è corretto, 10 se arriva dieci volte più piccolo.|1 als de waarde klopt, 10 als ze tien keer te klein wordt gemeld.|1 se o valor estiver certo, 10 se chegar dez vezes mais pequeno.|1, jeśli wartość jest poprawna, 10, jeśli jest dziesięć razy za mała.
Placement des Deye (par étages)|Deye placement (tiered)|Platzierung der Deye (in Ebenen)|Colocación de los Deye (por niveles)|Posizione dei Deye (a livelli)|Plaatsing van de Deye (in lagen)|Posição dos Deye (por níveis)|Rozmieszczenie Deye (piętrowy)
Arrivée GRID|GRID entry|GRID-Eingang|Entrada GRID|Ingresso GRID|GRID-ingang|Entrada GRID|Wejście GRID
Départ LOAD|LOAD exit|LOAD-Ausgang|Salida LOAD|Uscita LOAD|LOAD-uitgang|Saída LOAD|Wyjście LOAD
`.trim().split('\n').map(l => l.split('|')).map(w => [w[0], Object.fromEntries(Object.keys(LANGS).map((k, i) => [k, w[i]]))]));
const tr = (s, l) => WORDS[s]?.[l] ?? WORDS[s]?.en ?? s;
/* Langue choisie, sinon celle de Home Assistant, sinon l'anglais. */
const langOf = (cfg, h) => { if (LANGS[cfg?.language]) return cfg.language; const l = String(h?.locale?.language || h?.language || document.documentElement.lang || navigator.language || 'en').toLowerCase().split(/[-_]/)[0]; return LANGS[l] ? l : 'en'; };

/* ───────── Réglages d'origine ───────── */
const RED = '#e5484d', GREEN = '#2e9e5b', AMBER = '#f59e0b', PINK = '#d6589f', SLATE = '#5b7fa6';
const inverter = n => ({ name: `Deye ${String(n).padStart(2, '0')}`, icon: 'mdi:current-ac', color: SLATE, rows: ['grid', 'battery', 'load'],
  grid: '', load: '', output: '', battery: '', soc: '', pv: '', pv1: '', pv2: '', pv3: '', temperature: '', rated_power: 12000, grid_scale: 1, invert_grid: false, invert_battery: false,
  solar: { name: `PV Deye ${String(n).padStart(2, '0')}`, icon: 'mdi:solar-power', color: AMBER, color_icon: true, color_value: false },
  generator: { entity: '', name: 'GEN', color: AMBER } });
const DEFAULTS = {
  language: 'auto', title: '', layout: 'original', design: 'classique', inverter_layout: 'cote', grid_position: 'milieu', load_position: 'milieu', inverter_style: 'liste', inverter_solar: false, flow_style: 'boules', solar_mode: 'total', load_source: 'calcul', clickable_entities: true,
  kilo_threshold: 1000, base_decimals: 0, kilo_decimals: 2, keep_trailing_zeros: true, unit_white_space: true,
  disable_dots: false, max_power: 12000, max_speed: 3, speed_curve: 'douce', threshold: 10, dot_size: 4.5, wire_width: 2, wire_width_mode: 'fixe', wire_width_max: 12, line_color: 'appareil',
  display_zero_lines: { mode: 'grey_out', transparency: 80, grey_color: '#b8bcc2', grey_out_circles: false },
  sort_devices: false, style_ha_card: '', style_card_content: '',
  grid: { entity: '', meter: '', meter_name: 'Compteur', display: 'double', name: 'Réseau', icon: 'mdi:transmission-tower', color: { consumption: RED, production: '#43a047', idle: '' },
    color_icon: true, color_value: false, color_circle: 'dynamique', display_state: 'one_way', invert_state: false, display_zero_tolerance: 0,
    power_outage: { entity: '', state_alert: 'on', label_alert: 'Coupure', icon_alert: 'mdi:transmission-tower-off', color_alert: '#db4437' } },
  co2: { entity: '', name: 'CO₂', icon: 'mdi:leaf', color: '#0f9d58', color_icon: true, color_value: false, state_type: 'power', invert_state: false },
  home: { meter: '', meter_name: 'Compteur', inverter_name: 'Deye', display: 'double', name: 'Maison', icon: 'mdi:home', color: GREEN, color_icon: true, color_value: false, ring: true, mix: 'aucun', autonomy: false, subtract_devices: false },
  battery: { entity: '', state_of_charge: '', voltage: '', voltage_decimals: 1, fill: false, capacity: '', reserve: 10, name: 'Batterie', icon: '', color: { consumption: PINK, production: '#4db6ac', idle: '' }, color_icon: true, color_value: false, color_circle: 'consumption',
    display_state: 'one_way', invert_state: false, display_zero_tolerance: 0, state_of_charge_decimals: 0, severity_yellow: 0, severity_red: 0 },
  solar_total: { show: true, name: 'Solaire', color: AMBER, entity: '', include_generator: true, include_resale: false },
  sync: { show: true, name: 'Liaison entre les Deye', entity: '', ok_state: 'Normal', color: SLATE },
  inverter_group: { show: true, name: 'Onduleurs', color: SLATE },
  resale: { entity: '', output: '', name: 'PV revente', output_name: 'Revente', color: AMBER, output_color: SLATE },
  inverters: [inverter(1), inverter(2)], devices: [], buttons: [], chips: [], chips_position: 'bas'
};
const DEVICE = { entity: '', name: '', icon: 'mdi:power-plug', color: '#26a69a', color_idle: '', side: 'grid', color_icon: true, color_value: false, display_zero: true, display_zero_state: true,
  display_zero_tolerance: 0, inverted_animation: false, accept_negative: false, alert_above: 0 };
const CHIP = { entity: '', name: '', icon: '', color: '#5b7fa6', template: '', decimals: 1, unit_of_measurement: '', unit_white_space: true };
const SECONDARY = { entity: '', template: '', icon: '', unit_of_measurement: '', unit_white_space: true, decimals: 0, display_zero: true, accept_negative: false, display_zero_tolerance: 0 };

/* ───────── Outils ───────── */
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const merge = (a, b) => { const o = { ...a }; for (const k in b || {}) if (b[k] !== undefined && b[k] !== null) o[k] = isObj(b[k]) && isObj(a?.[k]) ? merge(a[k], b[k]) : b[k]; return o; };
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const hex = c => Array.isArray(c) ? '#' + c.map(x => Math.round(x).toString(16).padStart(2, '0')).join('') : c || '';
const rgb = h => /^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : undefined;
const sum = (...v) => v.every(x => x == null) ? null : v.reduce((a, b) => a + (b || 0), 0);
const total = (d, k) => sum(...d.map(x => x[k]));
const neg = (v, on) => v == null || !on ? v : -v;
/* Nombre d'onduleurs : le réglage, sinon la longueur de la liste, sinon 2. */
const countOf = cfg => Math.min(16, Math.max(1, Math.round(+cfg?.inverter_count || (cfg?.inverters || []).length || 2)));
/* Réglages d'origine avec les noms dans la langue demandée. */
const NAMES = ['name', 'meter_name', 'output_name', 'label_alert'], DEF = {};
const defaults = l => DEF[l] ||= JSON.parse(JSON.stringify(DEFAULTS), (k, v) => NAMES.includes(k) ? tr(v, l) : v);
const full = (cfg, l) => {
  const c = merge(defaults(l), cfg);
  c.inverter_count = countOf(cfg); c.inverters = Array.from({ length: c.inverter_count }, (_, i) => merge(inverter(i + 1), (cfg.inverters || [])[i]));
  if (c.inverter_solar) c.inverters.forEach(x => { x.rows = [...new Set([...(x.rows || []), 'pv'])]; }); /* ligne PV dans chaque Deye */
  c.devices = (cfg.devices || []).filter(Boolean).map(d => merge(DEVICE, d));
  c.buttons = (cfg.buttons || []).filter(Boolean); c.chips = (cfg.chips || []).filter(Boolean).map(d => merge(CHIP, d));
  return c;
};
/* Arrondit en arcs de cercle les angles d'un tracé H/V (H120@21 = virage de rayon 21) ; un tracé avec des courbes C est gardé tel quel. */
const curve = (d, R = 34) => {
  if (d.includes('C')) return d;
  const p = []; let x = 0, y = 0;
  for (const [, c, a, b, q] of d.matchAll(/([MHV])(-?[\d.]+)(?: (-?[\d.]+))?(?:@([\d.]+))?/g)) { if (c === 'M') { x = +a; y = +b; } else if (c === 'H') x = +a; else y = +a; const z = p[p.length - 1]; if (!z || z[0] !== x || z[1] !== y) p.push([x, y, q ? +q : R]); }
  const n = p.length - 1, len = i => Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), rad = p.map((q, i) => i && i < n ? q[2] : 0), lim = rad.map(() => 1);
  /* deux virages qui ne tiennent pas sur un segment sont réduits ensemble */
  for (let i = 0; i < n; i++) { const t = rad[i] + rad[i + 1], k = t > len(i) ? len(i) / t : 1; lim[i] = Math.min(lim[i], k); lim[i + 1] = Math.min(lim[i + 1], k); }
  let o = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < n; i++) {
    const q = rad[i] * lim[i], u = [0, 1].map(k => (p[i][k] - p[i - 1][k]) / len(i - 1)), v = [0, 1].map(k => (p[i + 1][k] - p[i][k]) / len(i));
    o += `L${p[i][0] - u[0] * q} ${p[i][1] - u[1] * q}A${q} ${q} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${p[i][0] + v[0] * q} ${p[i][1] + v[1] * q}`;
  }
  return o + `L${p[n][0]} ${p[n][1]}`;
};

/* ───────── Dispositions ─────────
   a = { L, R : nombre d'appareils côté réseau / maison, co2, gen: [bool, bool], mppt, resale, double, tile }
   n[clé] = { x, y, k: genre, pos: place du nom, w: largeur de tuile } ; e[clé] = tracé, de centre à centre */
const split = (n, f) => { const up = Math.floor(n / 2); for (let i = 0; i < n; i++) f(i, i < up, i < up ? up - i : i - up + 1); };
/* Répartition solaire / réseau / batterie sous la maison : [largeur, hauteur, dessin]. q : [clé, nom, couleur, icône] ; x, y : coin haut gauche. */
const MIX = {
  pourcentages: [154, 20, (q, x, y, T) => q.map(([k, , c], i) => `<circle cx="${x + 10 + i * 50}" cy="${y + 10}" r="3.5" fill="${c}"/>${T('mx' + k, x + 17 + i * 50, y + 14, 'x', '', 32)}`).join('')],
  pastilles: [138, 24, (q, x, y, T) => q.map(([k, , c], i) => `<rect x="${x + 2 + i * 46}" y="${y + 2}" width="42" height="20" rx="10" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="1.2"/>${T('mx' + k, x + 23 + i * 46, y + 16, 'v m', '', 36)}`).join('')],
  icones: [126, 42, (q, x, y, T, icon) => q.map(([k, , c, ic], i) => icon('', ic, x + 21 + i * 42, y + 13, 19, `style="fill:${c}"`) + T('mx' + k, x + 21 + i * 42, y + 37, 'v m', '', 38)).join('')],
  liste: [118, 62, (q, x, y, T) => q.map(([k, nm, c], i) => `<circle cx="${x + 12}" cy="${y + 13 + i * 18}" r="4" fill="${c}"/><text x="${x + 21}" y="${y + 17 + i * 18}" class="x">${nm}</text>${T('mx' + k, x + 110, y + 17 + i * 18, 'v e', '', 36)}`).join('')],
  barre: [158, 38, (q, x, y, T) => `<clipPath id="mxc"><rect x="${x + 6}" y="${y + 6}" width="146" height="10" rx="5"/></clipPath><g clip-path="url(#mxc)"><rect x="${x + 6}" y="${y + 6}" width="146" height="10" fill="var(--mut)" fill-opacity=".18"/>${q.map(([k, , c]) => `<rect data-mx="${k}" data-m="x" data-l="146" data-o="${x + 6}" x="${x + 6}" y="${y + 6}" width="0" height="10" fill="${c}"/>`).join('')}</g>` + q.map(([k, , c], i) => `<circle cx="${x + 12 + i * 50}" cy="${y + 28}" r="3.5" fill="${c}"/>${T('mx' + k, x + 19 + i * 50, y + 32, 'x', '', 32)}`).join('')],
  jauges: [142, 62, (q, x, y, T, icon) => q.map(([k, , c, ic], i) => { const Y = y + 13 + i * 18; return icon('', ic, x + 14, Y, 15, `style="fill:${c}"`) + `<rect x="${x + 28}" y="${Y - 3}" width="68" height="6" rx="3" fill="var(--mut)" fill-opacity=".18"/><rect data-mx="${k}" data-m="w" data-l="68" x="${x + 28}" y="${Y - 3}" width="0" height="6" rx="3" fill="${c}"/>${T('mx' + k, x + 136, Y + 4, 'v e', '', 36)}`; }).join('')],
  anneaux: [144, 62, (q, x, y, T, icon) => q.map(([k, , c, ic], i) => { const X = x + 25 + i * 47, Y = y + 23; return `<circle cx="${X}" cy="${Y}" r="18" fill="none" stroke="var(--mut)" stroke-opacity=".18" stroke-width="5"/><circle data-mx="${k}" data-m="r" cx="${X}" cy="${Y}" r="18" pathLength="100" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="0 200" transform="rotate(-90 ${X} ${Y})"/>${icon('', ic, X, Y, 16, `style="fill:${c}"`)}${T('mx' + k, X, y + 58, 'v m', '', 42)}`; }).join('')],
  colonnes: [144, 76, (q, x, y, T, icon) => q.map(([k, , c, ic], i) => { const X = x + 26 + i * 46; return `<rect x="${X - 7}" y="${y + 18}" width="14" height="36" rx="4" fill="var(--mut)" fill-opacity=".18"/><rect data-mx="${k}" data-m="h" data-l="36" data-o="${y + 54}" x="${X - 7}" y="${y + 54}" width="14" height="0" rx="4" fill="${c}"/>${T('mx' + k, X, y + 14, 'v m', '', 40)}${icon('', ic, X, y + 65, 14, `style="fill:${c}"`)}`; }).join('')]
};
/* Hauteur d'arrivée GRID et de départ LOAD (disposition par étages). */
const SIDE = { haut: -1, milieu: 0, bas: 1 };
/* Tracé H/V à partir de points [x, y, rayon], sans point double ni aligné. */
const hv = pts => { const p = []; for (const q of pts) { const a = p.at(-1), b = p.at(-2); if (a && a[0] === q[0] && a[1] === q[1]) continue; if (b && (b[0] === a[0] && a[0] === q[0] || b[1] === a[1] && a[1] === q[1])) p.pop(); p.push(q); }
  return p.map((q, i) => !i ? `M${q[0]} ${q[1]}` : (q[1] === p[i - 1][1] ? 'H' + q[0] : 'V' + q[1]) + (q[2] && i < p.length - 1 ? '@' + q[2] : '')).join(''); };
const LAYOUTS = {
  /* Mesures prises dans la suite 13, 21, 34, 55 (rapport proche du nombre d'or).
     Coins concentriques : Deye 21, ligne qui le contourne 21 + 13 = 34, bulle 21 + 34 = 55. */
  etages(a) {
    const arr = a.arr, pile = arr === 'pile', G = pile ? 392 : 300, S = a.tile ? 92 : 122, cx = a.tile ? 32 : 44, L = a.tile ? 116 : 106, M = 184, n = {}, e = {};
    /* C : centre du bloc, W x K : sa taille, P : colonne de chaque PV */
    const [C, W, K] = { cote: [462.5, 383, 198], pile: [410, 198, 383], fusion: [420, 246, 130], rack: [466, 390, 199] }[arr];
    const P = pile ? [C - 107, C + 78] : [C - 92.5, C + 92.5], H = C + W / 2 + 34 + 53, bot = G + K / 2, amp = { cote: 78, pile: 92.5, rack: 38, fusion: 42 }[arr], Gg = G + a.gp * amp, Gl = G + a.lp * amp; /* Gg, Gl : hauteur des côtés réseau et maison */
    n.grid = { x: cx, y: Gg, k: 'grid', pos: 'b' }; n.meter = { x: M, y: Gg, k: 'meter', w: a.tile ? 98 : 106, tag: 'GRID' }; e.meter = `M${cx} ${Gg}H${M}`;
    if (a.co2) { n.co2 = { x: cx, y: Gg - S, k: 'std', pos: 't' }; e.co2 = `M${cx} ${Gg - S}V${Gg}`; }
    split(a.L, (i, up, d) => { const y = up ? Gg - S * (d + (a.co2 ? 1 : 0)) : Gg + S * d; n['L' + i] = { x: cx, y, k: 'std', pos: up ? 't' : 'b' }; e['L' + i] = `M${cx} ${Gg}H${L}V${y}H${cx}`; });
    if (arr !== 'fusion') n.group = { x: C, y: G, k: 'group', w: W, h: K, rx: 55, lx: pile ? C + 14 : C - W / 2 + 21 };
    n.bat = { x: C, y: bot + 81, k: 'std', pos: 'b', w: 154 }; const Z = bot + 81;
    if (arr === 'cote') { /* GRID contourne le Deye 01 par le haut, LOAD contourne le Deye 02 par le bas, en symétrie */
      const [A, B] = P; n.inv0 = { x: A, y: G, k: 'inv', r: 21 }; n.inv1 = { x: B, y: G, k: 'inv', r: 21 }; n.sync = { x: C, y: G, k: 'sync', len: 27.5 };
      /* au milieu, chaque ligne contourne par le côté que l'autre n'utilise pas */
      const lr = a.lp || (a.gp > 0 ? -1 : 1), gr = a.gp || -lr, yg = G + 78 * gr, yl = G + 78 * lr;
      e.g0 = hv([[M, Gg], [A - 82, Gg, 17], [A - 82, G, 17], [A, G]]); e.g1 = hv([[M, Gg], [A - 78, Gg, 21], [A - 78, yg, 34], [A + 78, yg, 34], [A + 78, G + 21 * gr, 21], [B, G + 21 * gr]]);
      e.l1 = hv([[B, G], [B + 82, G, 17], [B + 82, Gl, 17], [H, Gl]]); e.l0 = hv([[A, G + 21 * lr], [B - 78, G + 21 * lr, 21], [B - 78, yl, 34], [B + 78, yl, 34], [B + 78, Gl, 21], [H, Gl]]);
      e.b0 = `M${A} ${G}V${Z}H${C}`; e.b1 = `M${B} ${G}V${Z}H${C}`;
    } else if (arr === 'pile') { /* même dessin, tourné d'un quart de tour */
      const A = G - 92.5, B = G + 92.5; n.inv0 = { x: C, y: A, k: 'inv', r: 21 }; n.inv1 = { x: C, y: B, k: 'inv', r: 21 }; n.sync = { x: C, y: G, k: 'sync', len: 27.5, v: true };
      [e.g0, e.g1] = [A, B].map(y => hv([[M, Gg], [C - 116, Gg, 21], [C - 116, y, 21], [C, y]]));
      [e.l0, e.l1] = [A, B].map(y => hv([[C, y], [C + 116, y, 21], [C + 116, Gl, 21], [H, Gl]]));
      e.b1 = `M${C} ${B}V${Z}`; e.b0 = `M${C} ${A + 34}H${C - 78}@21V${Z}H${C}`;
    } else if (arr === 'fusion') { n.duo = { x: C, y: G, k: 'duo' }; n.sync = { x: C - 97, y: G - 45, k: 'sync', len: 0 }; e.gs = `M${M} ${Gg}H${C}`; e.ls = `M${C} ${Gl}H${H}`; e.bs = `M${C} ${G}V${Z}`; }
    else { const A = G - 38, B = G + 38, l = C - 178, q = C + 178; n.inv0 = { x: C, y: A, k: 'inv', flat: true, r: 16 }; n.inv1 = { x: C, y: B, k: 'inv', flat: true, r: 16 }; n.sync = { x: C, y: G, k: 'sync', len: 10.5, v: true };
      [e.g0, e.g1] = [A, B].map(y => hv([[M, Gg], [l, Gg, 16], [l, y, 16], [C, y]])); [e.l0, e.l1] = [A, B].map(y => hv([[C, y], [q, y, 16], [q, Gl, 16], [H, Gl]]));
      e.b0 = `M${P[0]} ${A}V${Z}H${C}`; e.b1 = `M${P[1]} ${B}V${Z}H${C}`; }
    if (!a.sync) delete n.sync;
    const Y = 30, D = 57, [A, B] = P, gx = [A - D - 80, B + D + 80], end = a.mppt ? D + (a.tile ? 27 : 26) : a.tile ? 66 : 40, lab = !a.mppt && !a.tile;
    if (a.total) { const x0 = (a.gen[0] ? gx[0] - 26 : A - end) - 21, x1 = (a.gen[1] ? gx[1] + 26 : B + end) + 21, top = Y - (lab ? 94 : 47), low = Y + (lab ? 61 : 47); n.sun = { x: (x0 + x1) / 2, y: (top + low) / 2, k: 'group', w: x1 - x0, h: low - top, rx: 47 }; n.stotal = { x: (x0 + x1) / 2, y: top, k: 'meter', w: 132 }; }
    P.forEach((x, i) => {
      if (a.mppt) { [-D, 0, D].forEach((d, j) => { n[`m${i}${j}`] = { x: x + d, y: Y, k: 'small', w: 52, r: 26 }; e[`m${i}${j}`] = d ? `M${x + d} ${Y}V104@21H${x}@21V153` : `M${x} ${Y}V153`; }); n['sub' + i] = { x, y: 153, k: 'meter', w: 76, h: 26 }; }
      else n['pv' + i] = { x, y: Y, k: 'std', pos: 't' };
      const y0 = a.mppt ? 153 : Y, I = n['inv' + i] || n.duo;
      e['pv' + i] = !pile ? `M${x} ${y0}V${I.y}` : i ? `M${x} ${y0}V${I.y - 21}H${C}` : `M${x} ${y0}V183@21H${C - 21}@21V${I.y}`;
      if (a.gen[i]) { n['gen' + i] = { x: gx[i], y: Y, k: 'small', w: 52, r: 26 }; e['gen' + i] = pile ? `M${gx[i]} ${Y}V${I.y - 43}H${C}` : `M${gx[i]} ${Y}V180@21H${i ? x + 34 : x - 34}@21V${I.y}`; }
    });
    n.lmeter = { x: H, y: Gl, k: 'meter', tag: 'LOAD' }; n.home = { x: H, y: Gl + 125, k: 'home', one: true }; e.load = `M${H} ${Gl}V${Gl + 125}`;
    for (let i = 0; i < a.R; i++) { const x = H + (i - (a.R - 1) / 2) * (a.tile ? 140 : 104), y = Gl + 270 + a.mh; n['R' + i] = { x, y, k: 'std', pos: 'b' }; e['R' + i] = x === H ? `M${H} ${Gl + 125}V${y}` : `M${H} ${Gl + 125}V${Gl + 203 + a.mh}@21H${x}@21V${y}`; }
    if (a.resale) { const y = Z + 152, x = arr === 'fusion' ? C - 40 : C; n.rpv = { x: x - 66, y, k: 'mini', pos: 'b' }; n.rac = { x: x + 66, y, k: 'mini', pos: 'b' }; e.sale = `M${x - 66} ${y}H${x + 66}`; }
    return { n, e };
  },
  original(a) {
    const cx = a.tile ? 50 : 64, G = 290, S = a.tile ? 92 : 122, M = a.tile ? 197 : 204, n = {}, e = {};
    n.grid = { x: cx, y: G, k: 'grid', pos: 'b' }; n.meter = { x: M, y: G, k: 'meter', w: a.tile ? 96 : 106 }; e.meter = `M${cx} ${G}H${M}`;
    if (a.co2) { n.co2 = { x: cx, y: G - S, k: 'std', pos: 't' }; e.co2 = `M${cx} ${G - S}V${G}`; }
    split(a.L, (i, up, d) => { const y = up ? G - S * (d + (a.co2 ? 1 : 0)) : G + S * d; n['L' + i] = { x: cx, y, k: 'std', pos: up ? 't' : 'b' }; e['L' + i] = `M${cx} ${G}H138V${y}H${cx}`; });
    n.inv0 = { x: 310, y: 150, k: 'inv' }; n.inv1 = { x: 310, y: 430, k: 'inv' }; e.g0 = `M${M} ${G}V150H310`; e.g1 = `M${M} ${G}V430H310`;
    n.bat = { x: 310, y: G, k: 'std', pos: 'r', in: true, w: 116 }; e.b0 = `M310 150V${G}`; e.b1 = `M310 430V${G}`;
    n.home = { x: 530, y: G, k: 'home', pos: 'b' }; const h = a.double ? 46 : 0;
    e.l0 = `M375 190C435 190 418 ${G - h} 478 ${G - h}H530`; e.l1 = `M375 390C435 390 418 ${G + h} 478 ${G + h}H530`;
    for (let i = 0; i < a.R; i++) { const y = G + (i - (a.R - 1) / 2) * 105, x = a.tile ? 716 : 690; n['R' + i] = { x, y, k: 'std', pos: 'b' }; e['R' + i] = `M530 ${G}H582C635 ${G} 610 ${y} 655 ${y}H${x}`; }
    if (a.mppt) [440, 510, 580].forEach((x, j) => { n[`m0${j}`] = { x, y: 45, k: 'small' }; e[`m0${j}`] = `M${x} 45V115H310`; n[`m1${j}`] = { x, y: 535, k: 'small' }; e[`m1${j}`] = `M${x} 535V465H310`; });
    else { n.pv0 = { x: 530, y: 75, k: 'std', pos: 't' }; n.pv1 = { x: 530, y: 505, k: 'std', pos: 'b' }; e.pv0 = 'M530 75H492C425 75 442 115 375 115H310'; e.pv1 = 'M530 505H492C425 505 442 465 375 465H310'; }
    if (a.gen[0]) { n.gen0 = { x: 206, y: 45, k: 'small' }; e.gen0 = 'M206 45H310V150'; }
    if (a.gen[1]) { n.gen1 = { x: 206, y: 535, k: 'small' }; e.gen1 = 'M206 535H310V430'; }
    if (a.total) n.stotal = { x: 690, y: 45, k: 'meter', w: 126 };
    if (a.resale) { n.rpv = { x: 440, y: 630, k: 'mini', pos: 'l' }; n.rac = { x: 580, y: 630, k: 'mini', pos: 'r' }; e.sale = 'M440 630H580'; }
    if (a.mh) { /* place pour la répartition : tout ce qui est sous la maison descend */
      const Y = v => +v > G + 60 ? +v + a.mh + 20 : +v; for (const k in n) n[k].y = Y(n[k].y);
      for (const k in e) e[k] = e[k].replace(/([MHVC])([^MHVC]+)/g, (_, t, v) => t === 'H' ? _ : t === 'V' ? 'V' + Y(v) : t + v.trim().split(/ +/).map((z, i) => i % 2 ? Y(z) : z).join(' ')); }
    return { n, e };
  },
  face(a) {
    const n = {}, e = {}, Y = 330, S = a.tile ? 142 : 125;
    n.grid = { x: 350, y: 75, k: 'grid', pos: 't' }; n.meter = { x: 350, y: 185, k: 'meter' }; e.meter = 'M350 75V185';
    if (a.co2) { n.co2 = { x: 350 - S, y: 75, k: 'std', pos: 't' }; e.co2 = `M${350 - S} 75H350`; }
    split(a.L, (i, up, d) => { const x = up ? 350 - S * (d + (a.co2 ? 1 : 0)) : 350 + S * d; n['L' + i] = { x, y: 75, k: 'std', pos: 't' }; e['L' + i] = `M350 75V142H${x}V75`; });
    n.inv0 = { x: 195, y: Y, k: 'inv' }; n.inv1 = { x: 505, y: Y, k: 'inv' }; e.g0 = `M350 185H195V${Y}`; e.g1 = `M350 185H505V${Y}`;
    n.home = { x: 350, y: Y, k: 'home', pos: 'b' }; e.l0 = `M195 ${Y}H350`; e.l1 = `M505 ${Y}H350`;
    const per = a.tile ? 2 : 3, rows = Math.ceil(a.R / per);
    for (let i = 0; i < a.R; i++) { const r = Math.floor(i / per), c = Math.min(per, a.R - r * per), x = 350 + (i % per - (c - 1) / 2) * (a.tile ? 138 : 92), y = Y + 190 + a.mh + r * 105; n['R' + i] = { x, y, k: 'std', pos: 'b' }; e['R' + i] = x === 350 ? `M350 ${Y}V${y}` : `M350 ${Y}V${Y + 135 + a.mh}H${x}V${y}`; }
    const B = Y + 185 + a.mh + rows * 120; n.bat = { x: 350, y: B, k: 'std', pos: 'b' }; e.b0 = `M195 ${Y}V${B}H350`; e.b1 = `M505 ${Y}V${B}H350`;
    [0, 1].forEach(i => { const x = i ? 650 : 50, X = i ? 505 : 195, s = i ? 535 : 165;
      if (a.mppt) [-65, 0, 65].forEach((d, j) => { n[`m${i}${j}`] = { x, y: Y + d, k: 'small' }; e[`m${i}${j}`] = `M${x} ${Y + d * .7}H${X}`.replace(`M${x} ${Y + d * .7}`, `M${x} ${Y + d}H${i ? x - 40 : x + 40}C${i ? x - 60 : x + 60} ${Y + d} ${i ? x - 60 : x + 60} ${Y + d * .7} ${i ? 570 : 130} ${Y + d * .7}`); });
      else { n['pv' + i] = { x, y: Y - 25, k: 'std', pos: 't' }; e['pv' + i] = `M${x} ${Y - 25}H${X}`; }
      if (a.gen[i]) { n['gen' + i] = { x, y: Y + 140, k: 'small' }; e['gen' + i] = `M${x} ${Y + 140}H${s}V${Y}`; } });
    if (a.total) n.stotal = { x: 640, y: 185, k: 'meter', w: 126 };
    if (a.resale) { n.rpv = { x: 580, y: B, k: 'mini', pos: 'b' }; n.rac = { x: a.tile ? 712 : 680, y: B, k: 'mini', pos: 'b' }; e.sale = `M580 ${B}H${n.rac.x}`; }
    return { n, e };
  },
  vertical(a) {
    const n = {}, e = {}, G = a.L ? 195 : 65, I = G + 215, H = I + 190, W = 400;
    const row = (p, c, y, from, bus, pos) => { const s = Math.min(130, W / c); for (let i = 0; i < c; i++) { const x = 200 + (i - (c - 1) / 2) * s; n[p + i] = { x, y, k: 'std', pos, w: Math.min(132, s - 6) }; e[p + i] = x === 200 ? `M200 ${from}V${y}` : `M200 ${from}V${bus}H${x}V${y}`; } };
    row('L', a.L, 60, G, 125, 't');
    n.grid = { x: 200, y: G, k: 'grid', pos: 'r' }; n.meter = { x: 200, y: G + 95, k: 'meter' }; e.meter = `M200 ${G}V${G + 95}`;
    if (a.co2) { n.co2 = { x: 62, y: G, k: 'std', pos: 'b', w: 116 }; e.co2 = `M62 ${G}H200`; }
    n.inv0 = { x: 85, y: I, k: 'inv' }; n.inv1 = { x: 315, y: I, k: 'inv' }; e.g0 = `M200 ${G + 95}H85V${I}`; e.g1 = `M200 ${G + 95}H315V${I}`;
    [0, 1].forEach(i => { n['pv' + i] = { x: 200, y: I + (i ? 36 : -32), k: 'small' }; e['pv' + i] = `M200 ${I + (i ? 36 : -32)}H${i ? 315 : 85}`; const x = i ? 366 : 34; if (a.gen[i]) { n['gen' + i] = { x, y: I + 125, k: 'small' }; e['gen' + i] = `M${x} ${I + 125}V${I}`; } });
    n.home = { x: 200, y: H, k: 'home', pos: 'b' }; e.l0 = `M125 ${I}V${H}H200`; e.l1 = `M275 ${I}V${H}H200`;
    if (a.R) row('R', a.R, H + 190 + a.mh, H, H + 137 + a.mh, 'b'); if (a.R > 2) for (let i = 0; i < a.R; i++) { n['R' + i].x = 200 + (i - (a.R - 1) / 2) * 72; e['R' + i] = `M200 ${H}V${H + 137 + a.mh}H${n['R' + i].x}V${H + 190 + a.mh}`; n['R' + i].k = 'mini'; }
    const B = H + a.mh + (a.R ? 310 : 180); n.bat = { x: 200, y: B, k: 'std', pos: 'b' }; e.b0 = `M80 ${I}V${B}H200`; e.b1 = `M320 ${I}V${B}H200`;
    if (a.resale) { n.rpv = { x: 140, y: B + 115, k: 'mini', pos: 'b' }; n.rac = { x: 260, y: B + 115, k: 'mini', pos: 'b' }; e.sale = `M140 ${B + 115}H260`; }
    return { n, e };
  },
  compact(a) {
    const n = {}, e = {}, Y = 262;
    n.grid = { x: 240, y: 48, k: 'grid', pos: 'r' }; n.meter = { x: 240, y: 134, k: 'meter' }; e.meter = 'M240 48V134';
    n.inv0 = { x: 80, y: Y, k: 'inv' }; n.inv1 = { x: 400, y: Y, k: 'inv' }; e.g0 = `M240 134H80V${Y}`; e.g1 = `M240 134H400V${Y}`;
    n.home = { x: 240, y: Y, k: 'home' }; e.l0 = `M80 ${Y}H240`; e.l1 = `M400 ${Y}H240`;
    const B = 420 + a.mh; n.bat = { x: 240, y: B, k: 'std', pos: 'b' }; e.b0 = `M80 ${Y}V${B}H240`; e.b1 = `M400 ${Y}V${B}H240`;
    return { n, e };
  }
};

/* ───────── 1 ou 3 à 16 onduleurs ─────────
   Les onduleurs sont rangés en grille. Chaque liaison est décrite par son trajet complet depuis une même origine ;
   branch() dessine une seule ligne commune tant que les trajets se suivent, puis une ligne par onduleur.
   bus[clé] = numéros des onduleurs servis par une ligne commune. */
const TABLE = rows => [['grid', 'g', 'GRID'], ['pv', 'p', 'PV'], ['output', 'o', 'AC'], ['battery', 'b', 'BAT'], ['load', 'l', 'LOAD']].filter(q => q[0] === 'pv' || (rows || []).includes(q[0]));
const branch = (t, routes, e, bus, out) => { /* out : tracé orienté vers l'origine (LOAD, batterie) */
  let n = 0;
  const emit = (g, p) => { if (p.length < 2) return; const q = out ? [...p].reverse() : p; let d = `M${q[0][0]} ${q[0][1]}`; for (let i = 1; i < q.length; i++) d += (q[i][0] !== q[i - 1][0] ? 'H' + q[i][0] : 'V' + q[i][1]) + '@16'; if (g.length === 1) e[t + g[0].i] = d; else { const k = 'B' + t + n++; e[k] = d; bus[k] = g.map(x => x.i); } };
  const walk = (P, g, path, last) => { for (;;) {
    const by = {}; g.forEach(x => { while (x.q.length && x.q[0][0] === P[0] && x.q[0][1] === P[1]) x.q.shift(); const z = x.q[0], k = z ? Math.sign(z[0] - P[0]) + ',' + Math.sign(z[1] - P[1]) : 'fin'; (by[k] ||= []).push(x); });
    const ks = Object.keys(by); if (ks.length > 1 || ks[0] === 'fin') { emit(g, path); if (ks.length > 1) ks.filter(k => k !== 'fin').forEach(k => walk(P, by[k], [P], null)); return; }
    const [sx, sy] = ks[0].split(',').map(Number), step = Math.min(...g.map(x => Math.abs(x.q[0][0] - P[0]) + Math.abs(x.q[0][1] - P[1]))); P = [P[0] + sx * step, P[1] + sy * step];
    if (last === ks[0]) path[path.length - 1] = P; else path.push(P); last = ks[0]; } };
  const P = routes[0].q[0]; walk(P, routes, [P], null);
};
const many = a => {
  const N = a.n, lay = a.lay, n = {}, e = {}, bus = {}, all = Array.from({ length: N }, (_, i) => i), arr = lay === 'etages' && N > 1 ? a.arr : 'cote', G0 = [], L0 = [], B0 = [];
  const small = (k, x, y, w = 62) => n[k] = { x, y, k: 'small', w, rect: true };
  /* Grille d'onduleurs : arrivée GRID d'un côté, départ LOAD de l'autre (mir inverse), batterie par en dessous. */
  const field = ({ ids, cx, y0, cols, mir, pv = 'case', center }) => {
    const rows = Math.ceil(ids.length / cols), one = cols === 1, s = mir ? -1 : 1, anyGen = ids.some(i => a.gen[i]), px = pv === 'haut' && anyGen ? 243 : 185, py = pv === 'case' ? 238 : 190, hw = (cols - 1) / 2 * px + 65;
    const Tg = cx - s * (hw + 27), Tb = cx - s * (hw + 13), Tl = cx + s * (hw + 27), f = { hw, Tg, Tb, Tl, rows, last: y0 + (rows - 1) * py, at: {} };
    ids.forEach((i, m) => { const w = Math.floor(m / cols), c = Math.min(cols, ids.length - w * cols), x = cx + (m % cols - (c - 1) / 2) * px, y = y0 + w * py, gen = a.gen[i]; f.at[i] = [x, y]; n['inv' + i] = { x, y, k: 'inv', r: 21 };
      let gx = x - 42;
      if (pv === 'case') { const o = gen ? 33 : 0; if (gen) gx = x; small('pv' + i, x - o, y - 111); e['pv' + i] = `M${x - o} ${y - 111}V${y}`; if (gen) { small('gen' + i, x + o, y - 111); e['gen' + i] = `M${x + o} ${y - 111}V${y}`; } }
      f.g = f.g || {}; f.g[i] = one ? [[Tg, y], [x, y]] : [[Tg, y - 79], [gx, y - 79], [gx, y]];
      (f.l ||= {})[i] = one ? [[Tl, y], [x, y]] : [[Tl, y + 79], [x + s * 34, y + 79], [x + s * 34, y]];
      (f.b ||= {})[i] = Z => center && rows === 1 ? (one ? [[x, y]] : [[cx, y + 93], [x, y + 93], [x, y]]) : [[Tb, Z], [Tb, y + 93], [x, y + 93], [x, y]]; });
    return f;
  };
  const wire = () => { branch('g', G0, e, bus); branch('l', L0, e, bus, true); branch('b', B0, e, bus, true); };
  const left = (cx, G, S, bx) => { if (a.co2) { n.co2 = { x: cx, y: G - S, k: 'std', pos: 't' }; e.co2 = `M${cx} ${G - S}V${G}`; }
    split(a.L, (i, up, d) => { const y = up ? G - S * (d + (a.co2 ? 1 : 0)) : G + S * d; n['L' + i] = { x: cx, y, k: 'std', pos: up ? 't' : 'b' }; e['L' + i] = `M${cx} ${G}H${bx}V${y}H${cx}`; }); };
  const sale = (x, y) => { if (a.resale) { n.rpv = { x: x - 66, y, k: 'mini', pos: 'b' }; n.rac = { x: x + 66, y, k: 'mini', pos: 'b' }; e.sale = `M${x - 66} ${y}H${x + 66}`; } };
  const S = a.tile ? 92 : 122;

  if (lay === 'etages' || lay === 'original') {
    const et = lay === 'etages', cx = et ? (a.tile ? 32 : 44) : (a.tile ? 50 : 64), M = et ? 184 : 204, X = M + 87; const gp = et ? a.gp : 0, lp = et ? a.lp : 0, G = 300; let C, x1, bot, Gg = G, Gl = G;
    if (arr === 'rack' || arr === 'fusion') {
      const rack = arr === 'rack', w = rack ? 388 : 102 + 58 * a.tc, h = rack ? 63 * N - 8 : 70 + 24 * N; C = X + w / 2 + (rack ? 34 : 0); const top = G - h / 2; bot = G + h / 2 + (rack ? 34 : 0); x1 = C + w / 2 + (rack ? 34 : 0);
      const amp = rack ? 63 * (N - 1) / 2 : h / 2 - 52; Gg = G + gp * amp; Gl = G + lp * amp;
      if (rack) n.group = { x: C, y: G, k: 'group', w: w + 68, h: h + 68, rx: 50, lx: C - w / 2 + 68 }; else n.duo = { x: C, y: G, k: 'table', w, h };
      all.forEach(i => { const y = rack ? G + (i - (N - 1) / 2) * 63 : G; if (rack) n['inv' + i] = { x: C, y, k: 'inv', flat: true, r: 16, w }; const T = w / 2 + 17;
        G0.push({ i, q: rack ? [[M, Gg], [C - T, Gg], [C - T, y], [C, y]] : [[M, Gg], [C, Gg]] }); L0.push({ i, q: rack ? [[x1 + 87, Gl], [C + T, Gl], [C + T, y], [C, y]] : [[x1 + 87, Gl], [C, Gl]] }); B0.push({ i, q: [[C, bot + 81], [C, y]] }); });
      if (a.total) { const y = top - (rack ? 100 : 66); n.stotal = { x: C, y, k: 'meter', w: 132 }; e.Bp0 = `M${C} ${y}V${top + 27}`; bus.Bp0 = all; }
      if (!rack) n.sync = { x: C - w / 2 + 28, y: top + 19, k: 'sync', len: 0 }; else n.sync = { x: C - w / 2 + 18, y: bot, k: 'sync', len: 0 };
    } else {
      const cols = N === 1 ? 1 : !et || arr === 'pile' ? (N <= 3 ? 1 : N <= 8 ? 2 : 3) : N <= 4 ? N : N <= 6 ? 3 : 4, up = et && Math.ceil(N / cols) === 1, probe = (cols - 1) / 2 * (up && a.gen.some(Boolean) ? 243 : 185) + 65, pad = et ? 48 : 27; C = X + pad + probe;
      const rows = Math.ceil(N / cols), f = field({ ids: all, cx: C, y0: up ? 300 : 300 - (rows - 1) * 119, cols, pv: up ? 'haut' : 'case', center: true }); x1 = C + f.hw + pad; bot = f.last + (rows === 1 && cols === 1 ? 99 : 113);
      const amp = (rows - 1) * 119 + (cols === 1 && N > 1 ? 0 : 79); Gg = G + gp * amp; Gl = G + lp * amp;
      const top = up ? 201 : f.last - (rows - 1) * 238 - 162;
      if (et) { n.group = { x: C, y: (top + bot) / 2, k: 'group', w: 2 * (f.hw + 48), h: bot - top, rx: 55, lx: N > 1 ? C - f.hw + 68 : C - f.hw - 8 }; if (N > 1) n.sync = { x: C - f.hw + 18, y: bot, k: 'sync', len: 0 }; }
      const Z = bot + 81, H = et ? x1 + 87 : x1 + 82;
      all.forEach(i => { G0.push({ i, q: [[M, Gg], [f.Tg, Gg], ...f.g[i]] }); L0.push({ i, q: [[H, Gl], [f.Tl, Gl], ...f.l[i]] }); B0.push({ i, q: [[C, Z], ...f.b[i](Z)] }); });
      if (up) { /* panneaux au-dessus, comme avec deux onduleurs */
        const Y = 30, D = 57, end = a.mppt ? D + (a.tile ? 27 : 26) : a.tile ? 66 : 40, lab = !a.mppt && !a.tile, xs = all.map(i => f.at[i][0]);
        if (a.total) { const p = a.gen[0] ? xs[0] - 143 : xs[0] - end, x0 = p - 21, x2 = xs[N - 1] + end + 21, t = Y - (lab ? 94 : 47), low = Y + (lab ? 61 : 47); n.sun = { x: (x0 + x2) / 2, y: (t + low) / 2, k: 'group', w: x2 - x0, h: low - t, rx: 47 }; n.stotal = { x: (x0 + x2) / 2, y: t, k: 'meter', w: 132 }; }
        xs.forEach((x, i) => {
          if (a.mppt) { [-D, 0, D].forEach((d, j) => { n[`m${i}${j}`] = { x: x + d, y: Y, k: 'small', w: 52, r: 26 }; e[`m${i}${j}`] = d ? `M${x + d} ${Y}V104@21H${x}@21V153` : `M${x} ${Y}V153`; }); n['sub' + i] = { x, y: 153, k: 'meter', w: 76, h: 26 }; } else n['pv' + i] = { x, y: Y, k: 'std', pos: 't', w: 124 };
          e['pv' + i] = `M${x} ${a.mppt ? 153 : Y}V${G}`; if (a.gen[i]) { n['gen' + i] = { x: x - 117, y: Y, k: 'small', w: 52, r: 26 }; e['gen' + i] = `M${x - 117} ${Y}V180@21H${x - 22}@21V${G}`; } });
      } else if (a.total) n.stotal = { x: C, y: et ? top : top - 14, k: 'meter', w: 132 };
    }
    if (!a.sync) delete n.sync;
    n.grid = { x: cx, y: Gg, k: 'grid', pos: 'b' }; n.meter = { x: M, y: Gg, k: 'meter', w: a.tile ? 98 : 106, tag: et ? 'GRID' : '' }; e.meter = `M${cx} ${Gg}H${M}`; left(cx, Gg, S, cx + (a.tile ? 84 : 66));
    n.bat = { x: C, y: bot + 81, k: 'std', pos: 'b', w: 154 };
    if (et) { const H = x1 + 87; n.lmeter = { x: H, y: Gl, k: 'meter', tag: 'LOAD' }; n.home = { x: H, y: Gl + 125, k: 'home', one: true }; e.load = `M${H} ${Gl}V${Gl + 125}`;
      for (let i = 0; i < a.R; i++) { const x = H + (i - (a.R - 1) / 2) * (a.tile ? 140 : 104), y = Gl + 270 + a.mh; n['R' + i] = { x, y, k: 'std', pos: 'b' }; e['R' + i] = x === H ? `M${H} ${Gl + 125}V${y}` : `M${H} ${Gl + 125}V${Gl + 203 + a.mh}@21H${x}@21V${y}`; } }
    else { const H = x1 + 82; n.home = { x: H, y: G, k: 'home', pos: 'b' }; for (let i = 0; i < a.R; i++) { const y = G + (i - (a.R - 1) / 2) * 105, x = H + (a.tile ? 186 : 160); n['R' + i] = { x, y, k: 'std', pos: 'b' }; e['R' + i] = y === G ? `M${H} ${G}H${x}` : `M${H} ${G}H${H + 80}V${y}H${x}`; } }
    sale(C, bot + 233); wire(); return { n, e, bus };
  }

  if (lay === 'vertical') {
    const G = a.L ? 195 : 65, my = G + 95, C = 200, row = (p, c, y, from, b, pos) => { const s = Math.min(130, 400 / c); for (let i = 0; i < c; i++) { const x = C + (i - (c - 1) / 2) * s; n[p + i] = { x, y, k: 'std', pos, w: Math.min(132, s - 6) }; e[p + i] = x === C ? `M${C} ${from}V${y}` : `M${C} ${from}V${b}H${x}V${y}`; } };
    if (a.L) row('L', a.L, 60, G, 125, 't');
    n.grid = { x: C, y: G, k: 'grid', pos: 'r' }; n.meter = { x: C, y: my, k: 'meter' }; e.meter = `M${C} ${G}V${my}`; if (a.co2) { n.co2 = { x: 62, y: G, k: 'std', pos: 'b', w: 116 }; e.co2 = `M62 ${G}H${C}`; }
    const f = field({ ids: all, cx: C, y0: my + 188, cols: N === 1 ? 1 : 2 }), H = f.last + 225, B = H + a.mh + (a.R ? 310 : 190);
    n.home = { x: C, y: H, k: 'home', pos: 'b' }; if (a.R) row('R', a.R, H + 190 + a.mh, H, H + 137 + a.mh, 'b'); n.bat = { x: C, y: B, k: 'std', pos: 'b' }; sale(C, B + 125);
    all.forEach(i => { G0.push({ i, q: [[C, my], [C, my + 36], [f.Tg, my + 36], ...f.g[i]] }); L0.push({ i, q: [[C, H], [f.Tl, H], ...f.l[i]] }); B0.push({ i, q: [[C, B], ...f.b[i](B)] }); });
    wire(); return { n, e, bus };
  }

  /* face et compact : la moitié des onduleurs de chaque côté de la maison */
  const cp = lay === 'compact', C = 350, gy = cp ? 48 : 75, my = cp ? 134 : 185, sides = [all.filter(i => i % 2 === 0), all.filter(i => i % 2)], cols = sides[0].length > 4 ? 2 : 1, off = 52 + 34 + 27 + (cols - 1) / 2 * 185 + 65, y0 = my + (cp ? 105 : 165) + (cols > 1 ? 15 : 0);
  const fs = sides.map((ids, m) => ids.length ? field({ ids, cx: C + (m ? off : -off), y0, cols, mir: !!m, pv: cp ? '' : 'case' }) : null), last = fs[0].last, H = Math.max(my + (cp ? 135 : 150), (y0 + last) / 2);
  n.grid = { x: C, y: gy, k: 'grid', pos: cp ? 'r' : 't' }; n.meter = { x: C, y: my, k: 'meter' }; e.meter = `M${C} ${gy}V${my}`; n.home = { x: C, y: H, k: 'home', pos: cp ? undefined : 'b' };
  let B = Math.max(last + 170, H + 175 + a.mh);
  if (!cp) { const Q = a.tile ? 142 : 125, per = 2, rows = Math.ceil(a.R / per); if (a.co2) { n.co2 = { x: C - Q, y: gy, k: 'std', pos: 't' }; e.co2 = `M${C - Q} ${gy}H${C}`; }
    split(a.L, (i, up, d) => { const x = up ? C - Q * (d + (a.co2 ? 1 : 0)) : C + Q * d; n['L' + i] = { x, y: gy, k: 'std', pos: 't' }; e['L' + i] = `M${C} ${gy}V${my - 43}H${x}V${gy}`; });
    for (let i = 0; i < a.R; i++) { const w = Math.floor(i / per), k = Math.min(per, a.R - w * per), x = C + (i % per - (k - 1) / 2) * (a.tile ? 138 : 86), y = H + 190 + a.mh + w * 105; n['R' + i] = { x, y, k: 'std', pos: 'b' }; e['R' + i] = x === C ? `M${C} ${H}V${y}` : `M${C} ${H}V${y - 52}H${x}V${y}`; }
    if (a.R) B = Math.max(B, H + 190 + a.mh + rows * 105 + 25); if (a.total) n.stotal = { x: C, y: a.tile ? 10 : -22, k: 'meter', w: 132 }; sale(C, B + 135); }
  n.bat = { x: C, y: B, k: 'std', pos: 'b' };
  fs.forEach(f => f && Object.keys(f.at).forEach(i => { i = +i; G0.push({ i, q: [[C, my], [f.Tg, my], ...f.g[i]] }); L0.push({ i, q: [[C, H], [f.Tl, H], ...f.l[i]] }); B0.push({ i, q: [[C, B], ...f.b[i](B)] }); }));
  wire(); return { n, e, bus };
};

/* ───────── Designs : forme des éléments et feuille de style ───────── */
const DESIGNS = {
  verre: { shape: 'rond', css: 'ha-card{background:linear-gradient(135deg,color-mix(in srgb,#7cc4ff 34%,var(--bg)),color-mix(in srgb,#c9a7ff 30%,var(--bg)) 55%,color-mix(in srgb,#ffc58f 32%,var(--bg)))!important}.bx{fill:color-mix(in srgb,var(--bg) 96%,transparent);stroke:color-mix(in srgb,var(--bg) 95%,transparent);stroke-width:1.5;filter:drop-shadow(0 3px 5px #1b2a5530)}.zone{fill:color-mix(in srgb,var(--bg) 42%,transparent);stroke:color-mix(in srgb,var(--bg) 90%,transparent)}.s{stroke:none}.chip.btn{background:color-mix(in srgb,var(--bg) 60%,transparent)}' },
  relief: { shape: 'rond', css: ':host{--bg:light-dark(#e9edf3,#262b34)}ha-card{border:0;background:var(--bg)!important}.bx{stroke:none;filter:drop-shadow(-3px -3px 4px light-dark(#fff,#353c48)) drop-shadow(3px 4px 5px light-dark(#a9b4c6,#12151a))}.zone{stroke:none;fill:color-mix(in srgb,var(--txt) 4%,var(--bg))}' },
  degrade: { shape: 'disque', css: '.disc{fill:var(--c);stroke:color-mix(in srgb,var(--c) 25%,transparent);stroke-width:9}.inv .bx{fill:var(--bg);stroke:none;filter:drop-shadow(0 4px 9px #22315a2e)}.inv .hd{fill:color-mix(in srgb,var(--c) 16%,var(--bg))}.inv .hd~* .ic:not([data-i]){fill:var(--c)!important}.meter .bx{fill:color-mix(in srgb,var(--c) 14%,var(--bg));stroke:none}.zone{stroke:none}' },
  carbone: { shape: 'rond', css: ':host{--bg:#101214;--txt:#f4f5f6;--mut:#949aa1}ha-card{background:#000!important;border-color:#26292d}.s,.halo{stroke:#000}.bx{fill:#101214;stroke-width:1.6}.zone{fill:#17191c;stroke:#2b2f34}.btn{color:#f4f5f6}' },
  plan: { shape: 'rond', css: ':host{--bg:#16478a;--txt:#fff;--mut:#bcd3f5}ha-card{background:repeating-linear-gradient(0deg,#ffffff14 0 1px,transparent 1px 21px),repeating-linear-gradient(90deg,#ffffff14 0 1px,transparent 1px 21px),#16478a!important;border-color:#0f3468}.bx{fill:#16478a;stroke:#fff;stroke-width:1.4}.ln{stroke:#fff;stroke-opacity:.6}.ic{fill:#fff}.zone{fill:#ffffff0d;stroke:#fff;stroke-dasharray:6 5}.ball,.disc{fill:#ffd84d}.arrow,.da{stroke:#ffd84d}.v{fill:#fff}.btn{color:#fff}.chip.btn{background:#ffffff1f}.ci{fill:#fff}' },
  synoptique: { shape: 'tuile', rr: 3, css: ':host{--bg:#fff;--txt:#10181f;--mut:#4a5761}ha-card{background:#d5dade!important}.bx{fill:#f7f9fa;stroke:#5a6872;stroke-width:1.3;rx:3px}.zone{fill:#c5ccd1;stroke:#8a969e;rx:4px}.inv .hd{fill:#5a6872}.inv .b{fill:#fff}.tp{fill:#ffffffd0}.inv .hd~* .ic:not([data-i]){fill:#fff}.s{stroke:none;fill:#10181f}.chip.btn{border-radius:3px;background:#f7f9fa}.btn{color:#10181f}' },
  contraste: { shape: 'rond', css: ':host{--mut:var(--txt)}.bx{stroke:var(--txt);stroke-width:3}.zone{fill:var(--bg);stroke:var(--txt);stroke-width:2}.grp~.inv .bx{stroke-width:3}.v,.b{font-weight:700}.x,.s{font-size:13px}' },
  classique: { shape: 'rond', css: '' },
  doux: { shape: 'rond', css: '.bx{stroke:none;fill:color-mix(in srgb,var(--c) 15%,var(--bg))}.inv .bx{fill:color-mix(in srgb,var(--c) 11%,var(--bg))}.grp~.inv .bx,.insun .bx{fill:var(--bg)}.ln{stroke-opacity:.3;stroke-width:calc(var(--wire) + 3px);stroke-linecap:round}' },
  plein: { shape: 'disque', css: '.disc{fill:var(--c);stroke:none}.inv .bx{stroke:none;fill:color-mix(in srgb,var(--txt) 6%,var(--bg))}.grp~.inv .bx{fill:var(--bg)}.inv .hd{fill:var(--c)}.tp{fill:#ffffffd0}.inv .hd~* .b,.inv .b{fill:#fff}.meter .bx{fill:var(--c);stroke:none}.meter text{fill:#fff}' },
  tuiles: { shape: 'tuile', css: '.bx{stroke:color-mix(in srgb,var(--txt) 16%,var(--bg));stroke-width:1}.zone{fill:color-mix(in srgb,var(--c) 10%,var(--bg))}' },
  nuit: { shape: 'rond', css: ':host{--bg:#111a30;--txt:#f2f5ff;--mut:#9fabc9}ha-card{background:radial-gradient(120% 90% at 50% 0,#1b2850,#0a0f1f)!important;border-color:#22305a}.bx{fill:#111a30}.ln{filter:drop-shadow(0 0 3px var(--c))}.ball{stroke:var(--c);stroke-opacity:.3;stroke-width:5}.btn{color:#f2f5ff}' },
  minimal: { shape: 'rond', css: '.bx{stroke:none}.inv .bx{stroke:color-mix(in srgb,var(--txt) 20%,var(--bg));stroke-width:1}.meter .bx{stroke:color-mix(in srgb,var(--txt) 20%,var(--bg));stroke-width:1}.zone{fill:var(--bg);stroke-dasharray:3 4}.ln{stroke-width:max(1px,calc(var(--wire) - .8px))}' }
};
const BASE_CSS = `:host{display:block;--bg:var(--ha-card-background,var(--card-background-color,#fff));--txt:var(--primary-text-color,#212121);--mut:var(--secondary-text-color,#666)}
ha-card{display:flex;flex-direction:column;justify-content:center;height:100%;box-sizing:border-box;padding:12px;background:var(--bg);border-radius:var(--ha-card-border-radius,12px)}
h2{margin:0 4px 8px;font:500 18px/1.3 var(--primary-font-family,Roboto,system-ui,sans-serif);color:var(--txt)}
svg:not(.ci){display:block;width:100%;margin:auto;font-family:var(--primary-font-family,Roboto,system-ui,sans-serif);overflow:visible}
.bx{fill:var(--bg);stroke:var(--c);stroke-width:2.2}.ln{fill:none;stroke:var(--c);stroke-width:var(--wire);stroke-linejoin:round}.ball{fill:var(--c)}.ic{fill:var(--ic,var(--txt))}.disc{fill:var(--bg)}
svg.pw .ln{stroke-opacity:.38;transition:stroke-width .6s}
.zone{fill:color-mix(in srgb,var(--c) 9%,var(--bg));stroke:color-mix(in srgb,var(--c) 45%,var(--bg));stroke-width:1}.grp~.inv .bx{stroke-width:1.5}.sync path:not(.ic){fill:none;stroke:var(--c);stroke-width:2;stroke-dasharray:3 3}.sync .bx{stroke-width:1.5;stroke:var(--c)}.seg{fill:none;stroke-width:4.5}
text{fill:var(--txt);font-size:13px}.v{font-weight:500;font-size:14px;fill:var(--vc,var(--txt))}.sm{font-size:12.5px}.b{font-weight:500;font-size:15px}.s{fill:var(--mut);font-size:13px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round}.x{fill:var(--mut);font-size:11.5px}.m{text-anchor:middle}.e{text-anchor:end}.halo{paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round}
.tap{cursor:pointer;outline:none}.tap:focus-visible .bx,.tap:focus-visible .disc{stroke:var(--primary-color,#03a9f4);stroke-width:3.5}
.chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.chip.btn{border:0;background:color-mix(in srgb,var(--c) 13%,var(--bg));padding:4px 14px 4px 10px;text-align:start;gap:9px}.chip small{display:block;font-size:11px;font-weight:400;line-height:1.2;color:var(--mut)}.chip b{display:block;font-size:14px;font-weight:500;line-height:1.25}.ci{width:20px;height:20px;fill:var(--c);flex:none}
.da{fill:none;stroke:var(--c);stroke-width:calc(var(--wire) + 1px);stroke-dasharray:9 12;stroke-linecap:round}.idle .da{display:none}.arrow{fill:none;stroke:var(--c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.t1{opacity:.5}.t2{opacity:.28}.t3{opacity:.14}.fs-tirets .ln,.fs-fleches .ln{stroke-opacity:.3}
@keyframes al{50%{stroke-width:7;stroke-opacity:.45}}.al .bx,.al .disc{stroke:#e5484d;stroke-width:3;animation:al 1.2s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.al .bx,.al .disc{animation:none}}
.exm{margin-top:6px;text-align:center;font:13px var(--primary-font-family,Roboto,system-ui,sans-serif);color:var(--mut)}.btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}.btn{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:1px solid color-mix(in srgb,var(--txt) 20%,transparent);border-radius:20px;background:none;color:var(--txt);font:500 14px var(--primary-font-family,Roboto,system-ui,sans-serif);cursor:pointer}`;

/* ───────── Exemple : montré dans le sélecteur de cartes, et tant qu'aucune entité n'est choisie ───────── */
const EX_BASE = Object.fromEntries(Object.entries({ grid: [1180, 'W'], meter_grid: [-1120, 'W'], meter_load: [6380, 'W'], clim: [900, 'W'], ve: [1400, 'W'], ecs: [1800, 'W'], co2: [5, '%'], volt: [53.1, 'V'], gen: [900, 'W'], etat: ['Normal'],
  d1_grid: [-600, 'W'], d1_out: [4300, 'W'], d1_bat: [-1000, 'W'], d1_soc: [62, '%'], d1_temp: [44, '°C'], d1_pv1: [1800, 'W'], d1_pv2: [1650, 'W'], d1_pv3: [950, 'W'],
  d2_grid: [-500, 'W'], d2_out: [3200, 'W'], d2_bat: [-800, 'W'], d2_soc: [62, '%'], d2_temp: [41, '°C'], d2_pv1: [1600, 'W'], d2_pv2: [1500, 'W'], d2_pv3: [900, 'W'] }).map(([k, [v, u]]) => ['exemple.' + k, { entity_id: 'exemple.' + k, state: String(v), attributes: u ? { unit_of_measurement: u } : {} }]));
/* Totaux de l'exemple recalculés pour le nombre d'onduleurs choisi. */
const exStates = n => { const o = { ...EX_BASE }, set = (k, v) => o['exemple.' + k] = { ...(o['exemple.' + k] || { attributes: { unit_of_measurement: 'W' } }), entity_id: 'exemple.' + k, state: String(v) }; let g = 0, l = 0;
  for (let i = 1; i <= n; i++) { const b = i % 2 ? 1 : 2, a = x => +EX_BASE[`exemple.d${b}_${x}`].state; for (const x of ['soc', 'temp']) o[`exemple.d${i}_${x}`] = EX_BASE[`exemple.d${b}_${x}`]; for (const x of ['grid', 'out', 'bat', 'pv1', 'pv2', 'pv3']) set(`d${i}_${x}`, a(x)); g += a('grid'); l += a('grid') + a('out'); }
  set('meter_grid', g - 20); set('meter_load', l - 20); set('grid', g - 20 + 2300); return o; };
const exInv = i => ({ grid: `exemple.d${i}_grid`, output: `exemple.d${i}_out`, battery: `exemple.d${i}_bat`, soc: `exemple.d${i}_soc`, temperature: `exemple.d${i}_temp`, pv1: `exemple.d${i}_pv1`, pv2: `exemple.d${i}_pv2`, pv3: `exemple.d${i}_pv3`, generator: { entity: i === 1 ? 'exemple.gen' : '' } });
const EXAMPLE = { grid: { entity: 'exemple.grid', meter: 'exemple.meter_grid' }, home: { meter: 'exemple.meter_load', subtract_devices: true }, co2: { entity: 'exemple.co2' },
  battery: { state_of_charge: 'exemple.d1_soc', voltage: 'exemple.volt', fill: true }, sync: { entity: ['exemple.etat'] },
  devices: [{ entity: 'exemple.clim', name: 'Clim', icon: 'mdi:hvac', color: '#26a69a' }, { entity: 'exemple.ve', name: 'Borne VE', icon: 'mdi:ev-station', color: '#00acc1' }, { entity: 'exemple.ecs', name: 'Chauffe-eau', icon: 'mdi:water-boiler', color: '#ef6c00', side: 'home' }] };
const ENTITY = /^[a-z_]+\.[a-z0-9_]+$/;
const hasEntity = cfg => { let y = false; JSON.stringify(cfg, (k, v) => { if (typeof v === 'string' && k !== 'type' && ENTITY.test(v)) y = true; return v; }); return y; };
/* Les réglages d'apparence sont gardés, seuls les capteurs manquants viennent de l'exemple. */
const withExample = (cfg, l) => { const o = { ...cfg };
  for (const k of ['grid', 'home', 'co2', 'battery', 'sync']) { o[k] = { ...cfg[k] }; for (const q in EXAMPLE[k]) if (o[k][q] == null || o[k][q] === '' || Array.isArray(o[k][q]) && !o[k][q].length) o[k][q] = EXAMPLE[k][q]; }
  o.inverters = Array.from({ length: countOf(cfg) }, (_, k) => k + 1).map(i => { const a = (cfg.inverters || [])[i - 1] || {}, e = exInv(i); return { ...a, ...e, generator: { ...a.generator, ...e.generator } }; });
  if (!(cfg.devices || []).length) o.devices = EXAMPLE.devices.map(d => ({ ...d, name: tr(d.name, l) })); o.clickable_entities = false; return o; };

/* ───────── Carte ───────── */
class DeyeDualFlowCard extends HTMLElement {
  setConfig(cfg) {
    this.cfg = cfg; const lg = this.lg = langOf(cfg, this._h);
    this.example = !hasEntity(cfg); if (this.example) this.ex = exStates(countOf(cfg)); const c = full(this.example ? withExample(cfg, lg) : cfg, lg);
    if (!LAYOUTS[c.layout]) throw new Error('layout : ' + Object.keys(LAYOUTS).join(', '));
    if (!DESIGNS[c.design]) throw new Error('design : ' + Object.keys(DESIGNS).join(', '));
    for (const [k, l] of [['inverter_layout', ['cote', 'pile', 'fusion', 'rack']], ['grid_position', ['haut', 'milieu', 'bas']], ['load_position', ['haut', 'milieu', 'bas']], ['inverter_style', ['liste', 'barres', 'jauge', 'ports']], ['flow_style', ['boules', 'tirets', 'fleches', 'cometes']]]) if (!l.includes(c[k])) throw new Error(k + ' : ' + l.join(', '));
    if (c.home.mix !== 'aucun' && !MIX[c.home.mix]) throw new Error('home.mix : aucun, ' + Object.keys(MIX).join(', '));
    if (!(c.max_power > 0) || !(c.max_speed >= 0)) throw new Error('max_power > 0, max_speed >= 0');
    this.c = c; this.sig = null; this.ids = null; this.unsubscribe(); this.tpl = {};
    const ids = new Set(); JSON.stringify(c, (k, v) => { if (typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v)) ids.add(v); return v; }); this.ids = [...ids];
    if (this._h) { this.subscribe(); this.update(); }
  }
  set hass(h) {
    const old = this._h; this._h = h; if (!this.c) return;
    if (langOf(this.cfg, h) !== this.lg) return this.setConfig(this.cfg);
    if (!old) this.subscribe();
    if (!old || old.locale !== h.locale || this.ids.some(i => old.states[i] !== h.states[i])) this.update();
  }
  get states() { return this.example ? this.ex : this._h.states; }
  getCardSize() { return { vertical: 16, compact: 8 }[this.c?.layout] || 10; }
  getGridOptions() { return { columns: ['vertical', 'compact'].includes(this.c?.layout) ? 12 : 18, rows: 'auto', min_columns: 6 }; }
  static getConfigElement() { return document.createElement(TYPE + '-editor'); }
  static getStubConfig() { return { layout: 'etages', design: 'degrade', inverter_style: 'barres', solar_mode: 'detail', wire_width_mode: 'puissance', kilo_decimals: 1 }; }

  /* ── Templates des infos secondaires ── */
  subscribe() {
    const conn = this._h?.connection; if (!conn?.subscribeMessage || this.subs || !this.isConnected) return;
    this.subs = []; const all = new Set();
    JSON.stringify(this.c, (k, v) => { if (k === 'template' && typeof v === 'string' && v.trim()) all.add(v); return v; });
    all.forEach(t => this.subs.push(conn.subscribeMessage(r => { this.tpl[t] = r.error ? '' : String(r.result ?? ''); if (this.c) this.update(); }, { type: 'render_template', template: t }).catch(() => null)));
  }
  unsubscribe() { (this.subs || []).forEach(p => p.then(u => u && u()).catch(() => {})); this.subs = null; }

  /* ── Lecture et mise en forme ── */
  num(id) {
    if (Array.isArray(id)) return sum(...id.map(x => this.num(x)), null);
    const s = id && this.states[id]; if (!s) return null; const v = parseFloat(s.state); if (!isFinite(v)) return null;
    return v * ({ kW: 1000, MW: 1e6 }[s.attributes.unit_of_measurement] || 1);
  }
  nf(v, d, keep = this.c.keep_trailing_zeros) { const l = LANGS[this.c.language] ? this.c.language : this._h.locale?.language || this._h.language || 'fr'; return new Intl.NumberFormat(l, { minimumFractionDigits: keep ? d : 0, maximumFractionDigits: d }).format(Object.is(Math.round(v * 10 ** d), -0) ? 0 : v); }
  power(w, o = {}) {
    if (w == null) return '–'; const c = this.c, sp = (o.unit_white_space ?? c.unit_white_space) ? '\u00a0' : '', u = o.unit_of_measurement;
    if (u && !['W', 'kW', 'MW'].includes(u)) return this.nf(w, o.decimals ?? 0) + sp + u;
    const k = u ? u === 'kW' : Math.abs(w) >= c.kilo_threshold; if (u === 'MW') return this.nf(w / 1e6, o.decimals ?? 2) + sp + 'MW';
    return this.nf(k ? w / 1000 : w, o.decimals ?? (k ? c.kilo_decimals : c.base_decimals)) + sp + (k ? 'kW' : 'W');
  }
  secondary(raw) {
    if (!raw) return ''; const s = merge(SECONDARY, raw);
    if (s.template && s.template.trim()) return (this.tpl[s.template] || '').trim();
    const st = s.entity && this.states[s.entity]; if (!st) return ''; let v = parseFloat(st.state); const unit = s.unit_of_measurement || st.attributes.unit_of_measurement || '';
    if (!isFinite(v) || !/^[-+\d.eE]+$/.test(st.state)) return ['unavailable', 'unknown'].includes(st.state) ? '' : this._h.formatEntityState?.(st) || st.state;
    if (!s.accept_negative) v = Math.abs(v);
    if (Math.abs(v) <= s.display_zero_tolerance && !(v === 0 && s.display_zero)) return '';
    if (v === 0 && !s.display_zero) return '';
    if (!s.unit_of_measurement && ['W', 'kW'].includes(unit)) return this.power(unit === 'kW' ? v * 1000 : v, { decimals: raw.decimals, unit_white_space: s.unit_white_space });
    return this.nf(v, s.decimals, raw.decimals != null) + (unit ? (s.unit_white_space ? '\u00a0' : '') + unit : '');
  }
  chipSum(q) { const v = q.entity.map(i => parseFloat(this.states[i]?.state)).filter(isFinite); return v.length ? this.nf(v.reduce((a, b) => a + b, 0), q.decimals) + '\u00a0' + (q.unit_of_measurement || this.states[q.entity[0]]?.attributes.unit_of_measurement || '') : ''; }
  visible(list) {
    const one = c => { const s = this.states[c.entity]?.state, a = v => [].concat(v).map(String), k = c.condition || (c.entity ? 'state' : '');
      if (k === 'and') return (c.conditions || []).every(one); if (k === 'or') return (c.conditions || []).some(one); if (k === 'not') return !(c.conditions || []).some(one);
      if (k === 'state') return c.state != null ? a(c.state).includes(s) : c.state_not != null ? !a(c.state_not).includes(s) : true;
      if (k === 'numeric_state') { const n = parseFloat(s); return isFinite(n) && (c.above == null || n > +c.above) && (c.below == null || n < +c.below); }
      if (k === 'screen') return !c.media_query || matchMedia(c.media_query).matches; if (k === 'user') return (c.users || []).includes(this._h.user?.id);
      return true; };
    return !Array.isArray(list) || list.every(one);
  }

  /* Convention Deye : sortie > 0 = l'onduleur fournit ; batterie > 0 = décharge ; réseau > 0 = soutirage. */
  model() {
    const c = this.c, N = i => this.num(i), cut = (v, t) => v != null && Math.abs(v) <= (t || 0) ? 0 : v;
    const d = c.inverters.map(x => { const raw = neg(N(x.grid), x.invert_grid), g = raw == null ? null : raw * (x.grid_scale || 1), o = N(x.output), p = [N(x.pv1), N(x.pv2), N(x.pv3)];
      return { g, o, l: c.load_source === 'entite' || g == null || o == null ? N(x.load) : g + o, bat: neg(N(x.battery), x.invert_battery), soc: N(x.soc), pv: N(x.pv) ?? sum(...p), p, gen: N(x.generator.entity) }; });
    const m = { d, mG: N(c.grid.meter), mL: N(c.home.meter), dG: total(d, 'g'), dL: total(d, 'l') };
    if (c.load_source === 'compteur' && m.mL != null && m.dL != null) { const k = (m.mL - m.dL) / d.length; d.forEach(x => { if (x.l != null) x.l += k; }); }
    m.grid = cut(neg(N(c.grid.entity) ?? m.mG ?? m.dG, c.grid.invert_state), c.grid.display_zero_tolerance);
    m.bat = cut(neg(N(c.battery.entity) ?? total(d, 'bat'), c.battery.invert_state), c.battery.display_zero_tolerance);
    m.soc = N(c.battery.state_of_charge) ?? d.find(x => x.soc != null)?.soc ?? null;
    m.dev = c.devices.map((x, i) => { let v = N(x.entity); if (v != null && !x.accept_negative) v = Math.abs(v); if (v != null && x.secondary_info?.sum_total) v += N(x.secondary_info.entity) || 0;
      const zero = v == null || Math.abs(v) <= x.display_zero_tolerance; return { x, i, v, zero, show: this.visible(x.visibility) && (x.display_zero || !zero) }; });
    if (c.home.subtract_devices) { const s = m.dev.filter(q => q.x.side === 'home').reduce((a, q) => a + (q.v || 0), 0); m.hD = m.dL == null ? null : Math.max(0, m.dL - s); m.hM = m.mL == null ? null : Math.max(0, m.mL - s); } else { m.hD = m.dL; m.hM = m.mL; }
    const f = N(c.co2.entity); m.clean = f == null ? null : c.co2.invert_state ? f : 100 - f; m.co2 = m.clean == null || m.grid == null ? null : Math.max(0, m.grid) * m.clean / 100;
    m.rpv = N(c.resale.entity); m.rac = N(c.resale.output);
    const po = c.grid.power_outage; m.out = !!po.entity && this.states[po.entity]?.state === String(po.state_alert);
    return m;
  }

  /* ── Construction du dessin ── */
  build(m, L, R) {
    const c = this.c, D = DESIGNS[c.design], tile = D.shape === 'tuile', disc = D.shape === 'disque', lay = LAYOUTS[c.layout];
    const dbl = c.home.display === 'double', mppt = c.solar_mode === 'detail' && ['etages', 'original', 'face'].includes(c.layout);
    const N = c.inverters.length, args = { n: N, tc: TABLE(c.inverters[0].rows).length, lay: c.layout, L: L.length, R: R.length, co2: !!c.co2.entity, gen: c.inverters.map(x => !!x.generator.entity), mppt, resale: !!(c.resale.entity || c.resale.output), total: c.solar_total.show, sync: c.sync.show, arr: c.inverter_layout, gp: SIDE[c.grid_position], lp: SIDE[c.load_position], mh: MIX[c.home.mix] ? MIX[c.home.mix][1] + 6 + (c.home.secondary_info ? 18 : 0) + (dbl && c.layout !== 'etages' && c.home.autonomy && !c.home.secondary_info ? 18 : 0) : 0, double: dbl, tile }, { n, e, bus = {} } = N === 2 ? lay(args) : many(args); this.bus = bus;
    const gC = hex(c.grid.color.consumption), hC = hex(c.home.color), bC = hex(c.battery.color.consumption), iv = c.inverters;
    this.info = {}; /* clé -> { cfg, ent } pour les actions */
    const node = { grid: [c.grid, c.grid.entity || c.grid.meter, gC], co2: [c.co2, c.co2.entity, hex(c.co2.color)], bat: [c.battery, c.battery.entity || c.battery.state_of_charge || iv[0].soc, bC],
      rpv: [{ ...c.resale, icon: 'mdi:solar-power', color_icon: true }, c.resale.entity, hex(c.resale.color)], rac: [{ ...c.resale, name: c.resale.output_name, icon: 'mdi:currency-eur', color_icon: true }, c.resale.output, hex(c.resale.output_color)] };
    L.forEach((q, i) => node['L' + i] = [q.x, q.x.entity, hex(q.x.color)]); R.forEach((q, i) => node['R' + i] = [q.x, q.x.entity, hex(q.x.color)]);
    iv.forEach((x, i) => { node['pv' + i] = [x.solar, [].concat(x.pv)[0] || x.pv1, hex(x.solar.color)]; node['gen' + i] = [x.generator, x.generator.entity, hex(x.generator.color)]; [1, 2, 3].forEach(j => node[`m${i}${j - 1}`] = [{ name: 'PV' + j }, x['pv' + j], hex(x.solar.color)]); });
    const col = k => /^B?g[s\d]/.test(k) || k === 'meter' ? gC : /^(B?l[s\d]|load)/.test(k) ? hC : /^B?b[s\d]/.test(k) ? bC : /^Bp/.test(k) ? hex(c.solar_total.color) : k === 'sale' ? node.rpv[2] : /^L/.test(k) && c.line_color === 'source' ? gC : /^R/.test(k) && c.line_color === 'source' ? hC : node[k]?.[2] || gC;

    const T = (id, x, y, cls, txt = '', max) => `<text data-t="${id}" ${max ? `data-max="${max}"` : ''} x="${x}" y="${y}" class="${cls}">${txt}</text>`;
    const icon = (id, name, x, y, s, extra = '') => `<path class="ic" ${id ? `data-i="${id}"` : ''} data-icon="${esc(name)}" data-s="${s}" transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})" d="${MDI[name] || ''}" ${extra}/>`;
    const box = [1e9, 1e9, -1e9, -1e9], grow = (x0, y0, x1, y1) => { box[0] = Math.min(box[0], x0); box[1] = Math.min(box[1], y0); box[2] = Math.max(box[2], x1); box[3] = Math.max(box[3], y1); };
    const open = (k, cfg, ent, color, cls = '') => { ent = [].concat(ent)[0]; this.info[k] = { cfg, ent }; const act = c.clickable_entities && (ent || cfg.tap_action); return `<g data-k="${k}" class="${cls} ${act ? 'tap' : ''}" ${act ? `tabindex="0" role="button" aria-label="${esc(cfg.name)}"` : ''} style="--c:${esc(color)};${cfg.color_icon !== false ? '--ic:var(--c);' : ''}${cfg.color_value ? '--vc:var(--c);' : ''}">`; };
    const ring = (x, y, r) => c.home.ring ? ['s', 'g', 'b'].map(q => `<circle class="seg" data-seg="${q}" cx="${x}" cy="${y}" r="${r}" pathLength="100" stroke="${esc({ s: hex(iv[0].solar.color), g: gC, b: bC }[q])}" stroke-dasharray="0 100" transform="rotate(-90 ${x} ${y})"/>`).join('') : '';
    let back = '', edges = '', nodes = '', later = '';
    for (const k in e) edges += `<g data-e="${k}" style="--c:${esc(col(k))}"><path class="ln" d="${curve(e[k])}"/>${c.flow_style === 'tirets' ? `<path class="da" d="${curve(e[k])}"/>` : ''}<g data-b></g></g>`;

    for (const k in n) {
      const { x, y, k: kind, pos } = n[k];
      if (kind === 'group') {
        const { w, h } = n[k], gr = k === 'sun' ? { color: c.solar_total.color, name: '' } : c.inverter_group; if (k !== 'sun' && !gr.show) continue;
        back += `<g class="${k === 'sun' ? 'gsun' : 'grp'}" style="--c:${esc(hex(gr.color))}"><rect class="zone" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${n[k].rx || 34}"/><text x="${n[k].lx ?? x}" y="${y + h / 2 + 18}" class="s" ${gr.name.length > 10 ? 'data-max="68"' : ''}>${esc(gr.name)}</text></g>`;
        grow(x - w / 2, y - h / 2, x + w / 2, y + h / 2 + (gr.name ? 22 : 0));
      } else if (kind === 'sync') {
        const q = c.sync; this.info[k] = { cfg: {}, ent: [].concat(q.entity)[0] };
        const l = n[k].len, qr = l && l < 20 ? 8 : 10.5;
        later += `<g data-k="sync" class="sync ${c.clickable_entities && this.info[k].ent ? 'tap' : ''}" style="--c:${esc(hex(q.color))};--ic:var(--c)"><title>${esc(q.name)}</title>${l ? `<path d="${n[k].v ? `M${x} ${y - l}V${y + l}` : `M${x - l} ${y}H${x + l}`}"/>` : ''}<circle class="bx" cx="${x}" cy="${y}" r="${qr}"/>${icon(k, 'mdi:link-variant', x, y, qr * 1.35)}</g>`;
      } else if (kind === 'inv') {
        const i = parseInt(k.slice(3)), q = iv[i], rr = D.rr || n[k].r || 14, x0 = x - 65, y0 = y - 65, g = [], rows = q.rows || [];
        const row = (id, lab, color, yy, ent) => { this.info[k + id] = { cfg: {}, ent }; return `<g data-k="${k + id}" class="${ent && c.clickable_entities ? 'tap' : ''}"><rect x="${x0 + 3}" y="${yy - 13}" width="124" height="${18}" fill="transparent"/><circle cx="${x0 + 13}" cy="${yy - 4}" r="4" fill="${esc(color)}"/><text x="${x0 + 22}" y="${yy}" class="x" style="font-size:12.5px">${lab}</text>${T(k + id, x0 + 120, yy, 'v e')}</g>`; };
        const list = [['grid', 'g', 'GRID', gC, q.grid], ['pv', 'p', 'PV', node['pv' + i][2], node['pv' + i][1]], ['output', 'o', 'AC', hex(q.color), q.output], ['battery', 'b', 'BAT', bC, q.battery], ['load', 'l', 'LOAD', hC, q.load || q.output]].filter(r => rows.includes(r[0]) || (r[0] === 'pv' && (c.layout === 'compact' || n[k].flat && n[k].w)));
        const body = (w, h, head) => `<rect class="bx" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${rr}"/>` + (head ? `<path class="hd" fill="none" d="M${x0} ${y0 + 34}V${y0 + rr}a${rr} ${rr} 0 0 1 ${rr} ${-rr}H${x0 + 130 - rr}a${rr} ${rr} 0 0 1 ${rr} ${rr}V${y0 + 34}Z"/>` : '');
        const tap = (id, ent, inner) => { ent = [].concat(ent)[0]; this.info[k + id] = { cfg: {}, ent }; return `<g data-k="${k + id}" class="${ent && c.clickable_entities ? 'tap' : ''}">${inner}</g>`; };
        const grp = inner => nodes += `<g class="inv" style="--c:${esc(hex(q.color))};--ic:var(--c)">${inner}</g>`, style = c.inverter_style;
        if (n[k].flat) { /* rack : une ligne par onduleur */
          const fw = n[k].w || 322, xl = x - fw / 2, cols = list.slice(0, n[k].w || c.inverter_solar ? 4 : 3), cw = (fw - 106) / Math.max(1, cols.length);
          grp(body(fw, 55) + open(k, q, q.output || q.grid, hex(q.color)) + `<rect x="${xl}" y="${y - 27}" width="100" height="54" fill="transparent"/>${icon('', q.icon, xl + 20, y - (q.temperature ? 7 : 0), 18)}<text x="${xl + 34}" y="${y + (q.temperature ? -2 : 5)}" class="bn" style="font-size:14px;font-weight:500" data-max="62">${esc(q.name)}</text>${q.temperature ? T(k + 't', xl + 34, y + 14, 'x') : ''}</g>`
            + cols.map((r, m) => tap(r[1], r[4], `<rect x="${xl + 102 + cw * m}" y="${y - 24}" width="${cw}" height="48" fill="transparent"/><circle cx="${xl + 110 + cw * m}" cy="${y - 10}" r="3.5" fill="${esc(r[3])}"/><text x="${xl + 118 + cw * m}" y="${y - 6}" class="x">${r[2]}</text>${T(k + r[1], xl + 106 + cw * m, y + 14, 'v', '', cw - 8)}`)).join(''));
          grow(xl, y - 28, xl + fw, y + 28); continue;
        }
        const st = Math.min(26, 84 / Math.max(1, list.length)), top = y0 + 38 + (84 - st * list.length) / 2;
        const bar = (id, yy, color) => `<rect x="${x0 + 13}" y="${yy}" width="107" height="3" rx="1.5" fill="var(--mut)" fill-opacity=".18"/><rect data-bar="${k + id}" x="${x0 + 13}" y="${yy}" width="0" height="3" rx="1.5" fill="${esc(color)}"/>`;
        const cell = (id, lab, color, ent, tx, yy, a) => tap(id, ent, `<text x="${tx}" y="${yy - 13}" class="x ${a}" style="fill:${esc(color)};font-weight:500">${lab}</text>${T(k + id, tx, yy + 1, 'v sm ' + a, '', 58)}`);
        if (style === 'barres') list.forEach((r, m) => g.push(row(r[1], r[2], r[3], top + st * (m + .5) + 1, r[4]) + bar(r[1], top + st * (m + .5) + 6, r[3])));
        else if (style === 'jauge') { const pv = rows.includes('pv'), by = y0 + (pv ? 84 : 92), vy = y0 + (pv ? 121 : 117), arc = `M${x - 40} ${by}A40 40 0 0 1 ${x + 40} ${by}`;
          g.push(tap('l', q.load || q.output, `<path d="${arc}" fill="none" stroke="var(--mut)" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/><path data-gauge="${k}" pathLength="100" stroke-dasharray="0 200" d="${arc}" fill="none" stroke="${esc(hC)}" stroke-width="8" stroke-linecap="round"/>${T(k + 'l', x, by - 4, 'v m', '', 58)}<text x="${x}" y="${by - 21}" class="x m">LOAD</text>`),
            tap('g', q.grid, `<circle cx="${x0 + 13}" cy="${vy - 4}" r="3.5" fill="${esc(gC)}"/>${T(k + 'g', x0 + 20, vy, 'v sm', '', 42)}`), tap('b', q.battery, `<circle cx="${x0 + 71}" cy="${vy - 4}" r="3.5" fill="${esc(bC)}"/>${T(k + 'b', x0 + 78, vy, 'v sm', '', 44)}`));
          if (pv) g.push(tap('p', node['pv' + i][1], `<circle cx="${x - 34}" cy="${y0 + 100}" r="3.5" fill="${esc(node['pv' + i][2])}"/><text x="${x - 27}" y="${y0 + 104}" class="x">PV</text>${T(k + 'p', x - 8, y0 + 104, 'v sm', '', 52)}`)); }
        else if (style === 'ports') g.push(cell('p', 'PV', node['pv' + i][2], node['pv' + i][1], x, y0 + 57, 'm'), cell('g', 'GRID', gC, q.grid, x0 + 10, y0 + 87, ''), cell('l', 'LOAD', hC, q.load || q.output, x0 + 120, y0 + 87, 'e'), cell('b', 'BAT', bC, q.battery, x, y0 + 117, 'm'));
        else list.forEach((r, m) => g.push(row(r[1], r[2], r[3], top + st * (m + .5) + 4, r[4])));
        grp(body(130, 130, true) + open(k, q, q.output || q.grid, hex(q.color)) + `<rect x="${x0}" y="${y0}" width="130" height="34" fill="transparent"/>${icon('', q.icon, x0 + 20, y0 + 19, 20, disc ? 'style="fill:#fff"' : '')}<text x="${x0 + 36}" y="${y0 + 24}" class="b" data-max="${q.temperature ? 50 : 88}">${esc(q.name)}</text>${q.temperature ? T(k + 't', x0 + 120, y0 + 23, 'x e tp') : ''}</g>` + g.join(''));
        grow(x0, y0, x0 + 130, y0 + 130);
      } else if (kind === 'table') { /* tableau : une ligne par onduleur, puis le total */
        const all = TABLE(iv[0].rows).map(q => [...q, { g: gC, p: node.pv0[2], o: hex(iv[0].color), b: bC, l: hC }[q[1]]]), { w, h } = n[k], x0 = x - w / 2, y0 = y - h / 2, rr = D.rr || 21, cx = m => x0 + 96 + 58 * (m + 1) - 6;
        const val = (id, ent, vx, yy) => { ent = [].concat(ent)[0]; this.info[id] = { cfg: {}, ent }; return `<g data-k="${id}" class="${ent && c.clickable_entities ? 'tap' : ''}"><rect x="${vx - 54}" y="${yy - 16}" width="56" height="23" fill="transparent"/>${T(id, vx, yy, 'v sm e', '', 52)}</g>`; }, yt = y0 + 36 + 24 * N;
        nodes += `<g class="inv" style="--c:${esc(hex(iv[0].color))};--ic:var(--c)"><rect class="bx" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="${rr}"/><path class="hd" fill="none" d="M${x0} ${y0 + 36}V${y0 + rr}a${rr} ${rr} 0 0 1 ${rr} ${-rr}H${x0 + w - rr}a${rr} ${rr} 0 0 1 ${rr} ${rr}V${y0 + 36}Z"/><rect x="${x0 + 6}" y="${yt + 5}" width="${w - 12}" height="25" rx="10" fill="var(--c)" fill-opacity=".09"/>
          ${all.map((q, m) => `<circle cx="${cx(m) - q[2].length * 7.6 - 8}" cy="${y0 + 20}" r="3.5" fill="${esc(q[3])}"/><text x="${cx(m)}" y="${y0 + 24}" class="b e" style="font-size:12px" data-max="34">${q[2]}</text>`).join('')}
          ${iv.map((v, i) => { const yy = y0 + 36 + 24 * i + 18; return open('inv' + i, v, v.output || v.grid, hex(v.color)) + `<rect x="${x0 + 6}" y="${yy - 16}" width="88" height="23" fill="transparent"/><text x="${x0 + 16}" y="${yy}" class="x" style="font-size:12.5px" data-max="78">${esc(v.name)}</text></g>` + all.map((q, m) => val('inv' + i + q[1], q[0] === 'load' ? v.load || v.output : q[0] === 'pv' ? v.pv || v.pv1 : v[q[0]] || '', cx(m), yy)).join(''); }).join('')}
          <text x="${x0 + 16}" y="${yt + 22}" class="b" style="font-size:12.5px">${esc(tr('Total', this.lg))}</text>${all.map((q, m) => T('duo' + q[1], cx(m), yt + 22, 'v sm e', '', 52)).join('')}</g>`;
        grow(x0, y0, x0 + w, y0 + h);
      } else if (kind === 'duo') { /* tuile unique : une colonne par onduleur et le total */
        const w = 246, x0 = x - w / 2, y0 = y - 65, cx = [118, 176, 234].map(v => x0 + v), all = [['grid', 'g', 'GRID', gC, 'grid'], ['pv', 'p', 'PV', node.pv0[2], 'pv'], ['output', 'o', 'AC', hex(iv[0].color), 'output'], ['battery', 'b', 'BAT', bC, 'battery'], ['load', 'l', 'LOAD', hC, 'load']].filter(q => (iv[0].rows || []).includes(q[0]));
        const st = Math.min(28, 90 / Math.max(1, all.length)), top = y0 + 36 + (90 - st * all.length) / 2, rr = D.rr || 21;
        const val = (id, ent, vx, yy) => { ent = [].concat(ent)[0]; this.info[id] = { cfg: {}, ent }; return `<g data-k="${id}" class="${ent && c.clickable_entities ? 'tap' : ''}"><rect x="${vx - 54}" y="${yy - 14}" width="54" height="20" fill="transparent"/>${T(id, vx, yy, 'v sm e', '', 52)}</g>`; };
        nodes += `<g class="inv" style="--c:${esc(hex(iv[0].color))};--ic:var(--c)"><rect class="bx" x="${x0}" y="${y0}" width="${w}" height="130" rx="${rr}"/><path class="hd" fill="none" d="M${x0} ${y0 + 36}V${y0 + rr}a${rr} ${rr} 0 0 1 ${rr} ${-rr}H${x0 + w - rr}a${rr} ${rr} 0 0 1 ${rr} ${rr}V${y0 + 36}Z"/><rect x="${cx[2] - 56}" y="${y0 + 40}" width="62" height="84" rx="10" fill="var(--c)" fill-opacity=".09"/>
          ${iv.map((q, i) => `<text x="${cx[i]}" y="${y0 + 25}" class="b e" style="font-size:12.5px" data-max="48">${esc(q.name)}</text>`).join('')}<text x="${cx[2]}" y="${y0 + 25}" class="b e" style="font-size:12.5px">${esc(tr('Total', this.lg))}</text>
          ${all.map((q, m) => { const yy = top + st * (m + .5) + 5; return `<circle cx="${x0 + 14}" cy="${yy - 4}" r="4" fill="${esc(q[3])}"/><text x="${x0 + 23}" y="${yy}" class="x" style="font-size:12.5px">${q[2]}</text>` + iv.map((v, i) => val('inv' + i + q[1], q[4] === 'load' ? v.load || v.output : v[q[4]] || '', cx[i], yy)).join('') + T('duo' + q[1], cx[2], yy, 'v sm e', '', 50); }).join('')}</g>`;
        grow(x0, y0, x0 + w, y0 + 130);
      } else if (kind === 'meter') {
        const ld = k === 'lmeter', sun = k === 'stotal' || /^sub/.test(k), src = ld ? c.home : c.grid, two = !sun && src.display === 'double', w = n[k].w || 106, h = n[k].h || (two ? 40 : 28);
        const mc = sun ? hex(k === 'stotal' ? c.solar_total.color : iv[+k.slice(3)].solar.color) : ld ? hC : gC;
        this.info[k] = { cfg: {}, ent: [].concat(k === 'stotal' ? c.solar_total.entity || iv[0].pv || iv[0].pv1 : sun ? iv[+k.slice(3)].pv || iv[+k.slice(3)].pv1 : src.meter || (ld ? iv[0].load || iv[0].output : iv[0].grid))[0] };
        if (n[k].tag) nodes += `<text x="${x}" y="${y - h / 2 - 9}" class="s m">${n[k].tag}</text>`;
        nodes += `<g data-k="${k}" class="meter ${c.clickable_entities && this.info[k].ent ? 'tap' : ''}" style="--c:${esc(mc)}"><rect class="bx" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(14, h / 2)}"/>${T(k, x, two ? y - 3 : y + 5, 'v m sm', '', w - 8)}${two ? T(k + '_2', x, y + 13, 'x m', '', w - 8) : ''}</g>`;
        grow(x - w / 2, y - h / 2, x + w / 2, y + h / 2);
      } else if (kind === 'home') {
        const h = c.home, one = n[k].one, dbl = !one && h.display === 'double', part = (id, cy, ent, lab) => { const r = dbl ? 44 : 50, up = one && h.autonomy ? 7 : 0;
          let g = open(id, { ...h, tap_action: h.tap_action }, ent, hC);
          if (tile) g += `<rect class="bx" x="${x - 66}" y="${cy - 23}" width="132" height="46" rx="12"/><circle cx="${x - 45}" cy="${cy}" r="15" fill="var(--c)" fill-opacity=".16"/>${icon('', h.icon, x - 45, cy, 18)}${id !== 'homeM' ? ring(x - 45, cy, 15) : ''}<text x="${x - 24}" y="${cy - 5}" class="x">${esc(lab)}</text>${T(id, x - 24, cy + 12, 'v')}${id === 'homeT' ? T('aut', x + 60, cy + 12, 'x e', '', 34) : ''}`;
          else if (disc && one) { g += `<circle class="disc" cx="${x}" cy="${cy}" r="26"/>${ring(x, cy, 30)}${icon('', h.icon, x, cy, 27, 'style="fill:#fff"')}${T(id, x + 38, cy - 1, 'v halo')}<text x="${x + 38}" y="${cy + 15}" class="s" style="font-size:12px">${esc(lab)}</text>${T('aut', x + 38, cy + 30, 'x halo')}`; grow(x, cy, x + 100, cy); }
          else if (disc) g += `<circle class="disc" cx="${x}" cy="${cy - 16}" r="20"/>${id !== 'homeM' ? ring(x, cy - 16, 23) : ''}${icon('', h.icon, x, cy - 16, 22, 'style="fill:#fff"')}${T(id, x, cy + 23, 'v m')}<text x="${x}" y="${cy + 37}" class="x m">${esc(lab)}</text>`;
          else g += `<circle class="bx" cx="${x}" cy="${cy}" r="${r}"/>${id !== 'homeM' ? ring(x, cy, r) : ''}${icon('', h.icon, x, cy - 18 - up, 22)}${T(id, x, cy + 11 - up, 'v m', '', r * 1.75)}<text x="${x}" y="${cy + 26 - up}" class="x m" data-max="${r * 1.4}">${esc(lab)}</text>${up ? T('aut', x, cy + 34, 'x m', '', 58) : ''}`;
          return g + '</g>'; };
        const oy = tile ? 27 : 46, hw = tile ? 73 : 52, hh = dbl ? (tile ? 57 : 98) : (tile ? 23 : 50);
        if (dbl) nodes += `<g style="--c:${esc(hC)}"><rect class="zone" x="${x - hw}" y="${y - hh}" width="${2 * hw}" height="${2 * hh}" rx="${tile ? 18 : 52}"/></g>${part('homeD', y - oy, iv[0].load || iv[0].output, h.inverter_name)}${part('homeM', y + oy, h.meter, h.meter_name)}`;
        else if (one) nodes += part('homeT', y, h.meter || iv[0].load || iv[0].output, h.name);
        else nodes += h.display === 'compteur' ? part('homeM', y, h.meter, tile ? h.name : h.meter_name) : part('homeD', y, iv[0].load || iv[0].output, tile ? h.name : h.inverter_name);
        if (pos && !(tile && !dbl)) nodes += `<text x="${x}" y="${y + hh + 17}" class="s m">${esc(h.name)}</text>`;
        if (h.secondary_info || (h.autonomy && !one)) nodes += T('home2', x, y + hh + (pos && !(tile && !dbl) ? 32 : 16), 'x m halo');
        const mx = MIX[h.mix]; if (mx) {
          const [w, hgt, draw] = mx, base = one && disc && !tile ? 34 : hh, y0 = y + base + (pos && !(tile && !dbl) ? 26 : 8) + (h.secondary_info || (h.autonomy && !one) ? 18 : 0), x0 = x - w / 2;
          nodes += `<g class="mix"><rect x="${x0}" y="${y0}" width="${w}" height="${hgt}" rx="${D.rr || 10}" fill="var(--bg)" ${['pourcentages', 'pastilles', 'icones'].includes(h.mix) ? '' : 'stroke="var(--mut)" stroke-opacity=".25"'}/>${draw([['s', tr('Solaire', this.lg), esc(hex(iv[0].solar.color)), 'mdi:solar-power'], ['g', tr('Réseau', this.lg), esc(gC), 'mdi:transmission-tower'], ['b', tr('Batterie', this.lg), esc(bC), 'mdi:battery']], x0, y0, T, icon)}</g>`; grow(x0, y0, x0 + w, y0 + hgt + 2);
        }
        grow(x - hw, y - hh, x + hw, y + hh + (pos ? 38 : 4));
      } else {
        const [cfg, ent, color] = node[k], nm = esc(cfg.name || (this.states[[].concat(ent)[0]]?.attributes.friendly_name ?? '')), ic = cfg.icon || 'mdi:battery-50', two = cfg.display_state === 'two_way';
        const small = kind === 'small', mini = kind === 'mini', r = small ? n[k].r || 28 : mini ? 30 : kind === 'grid' ? 44 : 40, has2 = !!cfg.secondary_info || k === 'bat';
        let g = open(k, cfg, ent, color, c.layout === 'etages' && c.solar_total.show && /^(pv|m\d|gen)/.test(k) ? 'insun' : '');
        const lab = (p, r0) => { const [lx, ly, a] = { t: [x, y - r0 - 8, 'm'], b: [x, y + r0 + 17, 'm'], r: [x + r0 + 8, y + 5, ''], l: [x - r0 - 8, y + 5, 'e'] }[p]; const w = nm.replace(/&#\d+;/g, '_').length * 6.6; grow(a === 'm' ? lx - w / 2 : a ? lx - w : lx, ly - 13, a === 'm' ? lx + w / 2 : a ? lx : lx + w, ly + 4); return `<text x="${lx}" y="${ly}" class="s ${a}">${nm}</text>`; };
        if (small) {
          g += tile || n[k].rect ? `<rect class="bx" x="${x - (n[k].w || 66) / 2}" y="${y - 20}" width="${n[k].w || 66}" height="40" rx="10"/>` : `<circle class="bx" cx="${x}" cy="${y}" r="${r}"/>`;
          grow(x - r, y - r, x + r, y + r); g += `<text x="${x}" y="${y - 4}" class="x m" data-max="${tile || n[k].rect ? (n[k].w || 66) - 8 : 46}">${/^pv/.test(k) ? 'PV ' + (+k.slice(2) + 1) : nm}</text>${T(k, x, y + 12, 'v m sm', '', tile || n[k].rect ? (n[k].w || 66) - 6 : 50)}`; 
        } else if (tile) {
          const w = mini ? 108 : n[k].w || 132, x0 = x - w / 2, s2 = has2 && w > 114;
          g += `<rect class="bx" x="${x0}" y="${y - 23}" width="${w}" height="46" rx="12"/>`;
          if (w > 84) g += `<circle cx="${x0 + 21}" cy="${y}" r="15" fill="var(--c)" fill-opacity=".16"/>${icon(k, ic, x0 + 21, y, 18)}`;
          const tx = w > 84 ? x0 + 42 : x0 + 8, room = x0 + w - 7 - tx;
          g += `<text x="${tx}" y="${y - 5}" class="x" data-max="${s2 ? room - 32 : room}">${nm}</text>${T(k, tx, y + 12, 'v sm', '', two ? room / 2 : room)}${s2 ? T(k + '_2', x0 + w - 7, y - 5, 'x e', '', 30) : ''}${two ? T(k + 'w', x0 + w - 7, y + 12, 'v sm e', '', room / 2 - 4) : ''}`;
          grow(x0, y - 23, x0 + w, y + 23);
        } else if (disc) {
          const r0 = mini ? 20 : 25, p = pos || 'b'; g += `<circle class="disc" cx="${x}" cy="${y}" r="${r0}"/>${icon(k, ic, x, y, mini ? 20 : 25, 'style="fill:#fff"')}`;
          const [tx, y1, y2, y3, a] = { b: [x, y + r0 + 17, y + r0 + 32, y + r0 + 46, 'm'], t: [x, y - r0 - 23, y - r0 - 8, y - r0 - 38, 'm'], r: [x + r0 + 7, y - 9, y + 6, y + 20, ''], l: [x - r0 - 7, y - 9, y + 6, y + 20, 'e'] }[p];
          const name = `<text x="${tx}" y="${p === 't' ? y1 : y2}" class="s ${a}" style="font-size:12px" ${p === 'r' && n[k].in ? 'data-max="42"' : ''}>${nm}</text>`;
          g += name + T(k, tx, p === 't' ? y2 : y1, `v halo ${a}`, '', n[k].in ? 44 : 0) + (has2 || two ? T(k + (two ? 'w' : '_2'), tx, y3, `x halo ${a}`, '', n[k].in ? 44 : 0) : '');
          grow(x - r0, y - r0, x + r0, y + r0); grow(p === 'l' ? tx - 80 : a === 'm' ? tx - 42 : tx, Math.min(y1, y2, has2 ? y3 : y1) - 13, p === 'r' ? tx + 80 : a === 'm' ? tx + 42 : tx, Math.max(y1, y2, has2 ? y3 : y2) + 4);
        } else {
          g += `<circle class="bx" cx="${x}" cy="${y}" r="${r}"/>`; const sz = mini ? 16 : 21;
          if (mini) g += icon(k, ic, x, y - 9, sz) + T(k, x, y + 13, 'v m sm', '', 54);
          else if (two) g += T(k + '_2', x, y - 25, 'x m', '', 44) + icon(k, ic, x, y - 12, 18) + T(k, x, y + 12, 'v m sm', '', r * 1.8) + T(k + 'w', x, y + 26, 'v m sm', '', r * 1.5);
          else g += has2 ? T(k + '_2', x, y - 17, 'x m', '', r * 1.6) + icon(k, ic, x, y - 1, sz) + T(k, x, y + 25, 'v m', '', r * 1.6) : icon(k, ic, x, y - 11, sz) + T(k, x, y + 17, 'v m', '', r * 1.8);
          grow(x - r, y - r, x + r, y + r); if (pos && !n[k].in) g += lab(pos, r);
        }
        if (k === 'bat' && c.battery.fill) {
          const w = n[k].w || 132, [bx, by, bw, bh, shape] = tile ? [x - w / 2, y - 23, w, 46, `<rect x="${x - w / 2 + 1}" y="${y - 22}" width="${w - 2}" height="44" rx="${D.rr || 11}"/>`] : disc ? [x - 25, y - 25, 50, 50, `<circle cx="${x}" cy="${y}" r="25"/>`] : [x - r, y - r, 2 * r, 2 * r, `<circle cx="${x}" cy="${y}" r="${r - 1}"/>`];
          g = g.replace(/(<(?:circle|rect) class="(?:bx|disc)"[^>]*)(\/>)/, (_, a, b) => `${a} ${disc ? 'style="fill:color-mix(in srgb,var(--c) 45%,var(--bg))"' : ''}${b}<clipPath id="bc">${shape}</clipPath><rect data-fill="${tile ? 'h' : 'v'}" data-p="${tile ? bx : by}" data-l="${tile ? bw : bh}" clip-path="url(#bc)" x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="var(--c)" fill-opacity="${disc ? 1 : tile ? .16 : .22}"/>`);
        }
        if (k === 'bat' && (c.battery.voltage || c.battery.capacity) && !two) {
          const mid = !n[k].in, vy = y + (tile ? 38 : disc ? 25 + 60 : r + 32);
          if (tile && !mid) g += T('batv', x + (n[k].w || 132) / 2 - 7, y + 12, 'x e', '', 38);
          else if (mid && pos === 'b') { g += T('batv', x, vy, 'x m halo'); grow(x - 30, y, x + 30, vy + 4); }
        }
        nodes += g + '</g>';
      }
    }
    if (N !== 2) for (const k in e) { let X = 0, Y = 0; for (const [, t, a, b] of e[k].matchAll(/([MHV])(-?[\d.]+)(?: (-?[\d.]+))?/g)) { if (t === 'V') Y = +a; else X = +a; if (t === 'M') Y = +b; if (t !== 'M') grow(X - 8, Y - 8, X + 8, Y + 8); } }
    const P = 6, W = box[2] - box[0] + 2 * P, H = box[3] - box[1] + 2 * P;
    const btn = c.buttons.map((b, i) => { this.info['btn' + i] = { cfg: b, ent: b.entity }; return `<button class="btn" data-k="btn${i}">${b.icon ? `<ha-icon icon="${esc(b.icon)}" style="--mdc-icon-size:20px"></ha-icon>` : ''}${esc(b.name || (b.icon ? '' : this.states[b.entity]?.attributes.friendly_name || tr('Ouvrir', this.lg)))}</button>`; }).join('');
    const chips = c.chips.length ? `<div class="chips">${c.chips.map((q, i) => { this.info['chip' + i] = { cfg: q, ent: [].concat(q.entity)[0] }; return `<button class="chip btn" data-k="chip${i}" style="--c:${esc(hex(q.color))}">${q.icon ? `<svg class="ci" viewBox="0 0 24 24"><path data-icon="${esc(q.icon)}" d="${MDI[q.icon] || ''}"/></svg>` : ''}<span><small>${esc(q.name || this.states[[].concat(q.entity)[0]]?.attributes.friendly_name || '')}</small><b></b></span></button>`; }).join('')}</div>` : '';
    this.stop(); if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${BASE_CSS}${D.css}</style><ha-card>${c.title ? `<h2>${esc(c.title)}</h2>` : ''}${c.chips_position === 'haut' ? chips : ''}<svg class="${c.wire_width_mode === 'puissance' ? 'pw' : ''} fs-${c.flow_style}" style="--wire:${+c.wire_width}px;max-width:${Math.round(W * 1.3)}px" viewBox="${box[0] - P} ${box[1] - P} ${W} ${H}" role="group" aria-label="${esc(tr("Flux d'énergie des onduleurs", this.lg))}">${back}<g>${edges}</g>${nodes}${later}</svg>${c.chips_position === 'haut' ? '' : chips}${btn ? `<div class="btns">${btn}</div>` : ''}${this.example ? `<div class="exm">${esc(tr('Valeurs d’exemple', this.lg))}</div>` : ''}</ha-card>`;
    const root = this.shadowRoot, card = root.querySelector('ha-card'), svg = root.querySelector('svg:not(.ci)');
    if (c.style_ha_card) card.style.cssText += ';' + c.style_ha_card; if (c.style_card_content) svg.style.cssText += ';' + c.style_card_content;
    this.t = {}; root.querySelectorAll('[data-t]').forEach(x => this.t[x.dataset.t] = x); this.nd = {};
    for (const k in node) { const s = node[k][0].secondary_info, x = this.t[k + '_2']; if (x && s && (s.tap_action || s.hold_action || s.double_tap_action)) { x.dataset.k = k + '_2'; x.classList.add('tap'); this.info[k + '_2'] = { cfg: s, ent: s.entity }; } }
    root.querySelectorAll('[data-k]').forEach(x => { this.nd[x.dataset.k] = x; this.bind(x); });
    this.ic = {}; root.querySelectorAll('[data-i]').forEach(x => this.ic[x.dataset.i] = x); this.sg = {}; root.querySelectorAll('[data-seg]').forEach(x => this.sg[x.dataset.seg] = x);
    this.ed = {}; root.querySelectorAll('[data-e]').forEach(x => this.ed[x.dataset.e] = { g: x, line: x.querySelector('.ln'), da: x.querySelector('.da'), off: 0, box: x.querySelector('[data-b]'), balls: [], phase: Math.random(), rate: 0, dir: 1 });
    root.querySelectorAll('text[data-max]:not([data-t])').forEach(x => this.fit(x)); root.querySelectorAll('[data-icon]').forEach(p => this.loadIcon(p));
    this.still = c.disable_dots || matchMedia('(prefers-reduced-motion: reduce)').matches; this.start();
  }
  /* Icône hors de la liste intégrée : son tracé est lu dans un ha-icon caché. */
  loadIcon(p) {
    const name = p.dataset.icon; if (MDI[name]) { p.setAttribute('d', MDI[name]); return; }
    const el = document.createElement('ha-icon'); el.icon = name; el.style.display = 'none'; this.shadowRoot.append(el); let n = 0;
    const look = () => { const d = el.shadowRoot?.querySelector('ha-svg-icon')?.path; if (d && p.dataset.icon === name) p.setAttribute('d', d); if (d || ++n > 50) el.remove(); else setTimeout(look, 100); }; look();
  }
  setIcon(k, name) { const p = this.ic[k]; if (p && p.dataset.icon !== name) { p.dataset.icon = name; this.loadIcon(p); } }
  /* Réduit un texte trop long pour sa place. */
  fit(x) { x.style.fontSize = ''; const max = +x.dataset.max; if (!max || !x.textContent) return; const l = x.getComputedTextLength?.() || 0; if (l > max) { const f = parseFloat(getComputedStyle(x).fontSize) || 13; x.style.fontSize = Math.max(8.5, f * max / l) + 'px'; } }
  set(k, v) { const x = this.t[k]; if (x && x.textContent !== v) { x.textContent = v; if (x.dataset.max) this.fit(x); } }

  /* ── Clic, appui long, double clic ── */
  bind(el) {
    const { cfg, ent } = this.info[el.dataset.k] || {}; if (!cfg || (!this.c.clickable_entities && !el.classList.contains('btn'))) return;
    let hold, held = false, wait;
    const fire = a => { const act = cfg[a + '_action'] || (a === 'tap' && ent ? { action: 'more-info' } : null); if (!act || act.action === 'none') return;
      this.dispatchEvent(new CustomEvent('hass-action', { bubbles: true, composed: true, detail: { config: { ...cfg, entity: ent, [a + '_action']: act }, action: a } })); };
    el.addEventListener('pointerdown', ev => { ev.stopPropagation(); held = false; clearTimeout(hold); if (cfg.hold_action) hold = setTimeout(() => { held = true; fire('hold'); }, 500); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => el.addEventListener(t, () => clearTimeout(hold)));
    el.addEventListener('click', ev => { ev.stopPropagation(); if (held) { held = false; return; } if (!cfg.double_tap_action) return fire('tap'); if (wait) { clearTimeout(wait); wait = 0; fire('double_tap'); } else wait = setTimeout(() => { wait = 0; fire('tap'); }, 250); });
    if (!el.classList.contains('btn')) el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); fire('tap'); } });
  }

  /* Part de la puissance max, avec la même progression pour les boules et l'épaisseur. */
  share(w) { const c = this.c, q = Math.min(1, Math.abs(w) / c.max_power); return c.speed_curve === 'lineaire' ? q : Math.sqrt(q); }
  /* ── Boules : chaque liaison a son propre débit ── */
  rate(w) { return this.c.max_speed * this.share(w); }
  flow(k, w, cfg = {}) { /* w > 0 : sens du tracé */
    const x = this.ed[k]; if (!x) return; const z = this.c.display_zero_lines, idle = w == null || Math.abs(w) < this.c.threshold;
    if (idle !== x.idle) { x.idle = idle; x.g.classList.toggle('idle', idle); if (idle) x.g.parentNode.prepend(x.g);
      const grey = ['grey_out', 'custom'].includes(z.mode), s = x.line.style; s.stroke = idle && grey ? hex(z.grey_color) : ''; s.opacity = idle && ['transparency', 'custom'].includes(z.mode) ? 1 - z.transparency / 100 : ''; s.strokeWidth = idle && grey ? '1.2px' : ''; s.filter = idle ? 'none' : ''; x.g.style.display = idle && z.mode === 'hide' ? 'none' : ''; }
    x.r = +this.c.dot_size;
    if (this.c.wire_width_mode === 'puissance' && !idle) { const a = +this.c.wire_width, t = a + Math.max(0, this.c.wire_width_max - a) * this.share(w); x.line.style.strokeWidth = t.toFixed(1) + 'px'; x.r = Math.max(x.r, t / 2 + .5); }
    const dir = (w < 0) !== !!cfg.inverted_animation ? -1 : 1; if (idle || dir !== x.dir) { x.box.replaceChildren(); x.balls = []; x.warm = false; }
    const f = cfg.calculate_flow_rate; x.dir = dir; x.rate = idle ? 0 : typeof f === 'number' ? f : f === false ? 1 : this.rate(w);
  }
  connectedCallback() {
    if (window.IntersectionObserver) { this.io = new IntersectionObserver(v => { this.hid = !v[v.length - 1].isIntersecting; this.hid ? this.stop() : this.start(); }); this.io.observe(this); }
    if (this.c && this._h) { this.subscribe(); this.update(); this.shadowRoot?.querySelectorAll('text[data-max]').forEach(x => this.fit(x)); } this.start();
  }
  disconnectedCallback() { this.io?.disconnect(); this.hid = false; this.stop(); this.unsubscribe(); }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
  start() {
    if (this.raf || this.still || this.hid || !this.isConnected || !this.ed) return; let last = 0;
    const tick = t => { const dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; for (const k in this.ed) this.move(this.ed[k], dt); this.raf = requestAnimationFrame(tick); }; this.raf = requestAnimationFrame(tick);
  }
  move(x, dt) {
    if (!x.rate) return;
    if (!x.pts) { const len = x.line.getTotalLength(); if (!len) return; x.len = len; x.pts = Array.from({ length: Math.ceil(len) + 1 }, (_, i) => { const p = x.line.getPointAtLength(i); return [p.x, p.y]; }); }
    const v = 40 + 50 * x.rate, fs = this.c.flow_style;
    if (x.da) { x.off = (x.off - (12 + 55 * x.rate) * dt * x.dir) % 21; x.da.style.strokeDashoffset = x.off; return; }
    const mk = (t, cls, a) => { const el = document.createElementNS('http://www.w3.org/2000/svg', t); el.setAttribute('class', cls); for (const k in a) el.setAttribute(k, a[k]); x.box.append(el); return el; };
    const add = d => { const q = x.r / 4.5; x.balls.push({ d, el: fs === 'fleches' ? [mk('path', 'arrow', { d: `M${-3.5 * q} ${-4.5 * q}L${2.5 * q} 0L${-3.5 * q} ${4.5 * q}` })] : fs === 'cometes' ? [mk('circle', 'ball t3', { r: x.r * .55 }), mk('circle', 'ball t2', { r: x.r * .7 }), mk('circle', 'ball t1', { r: x.r * .85 }), mk('circle', 'ball', { r: x.r })] : [mk('circle', 'ball', { r: x.r })] }); };
    if (!x.warm) { x.warm = true; for (let d = x.phase * v / x.rate; d < x.len; d += v / x.rate) add(d); }
    x.phase += x.rate * dt; if (x.phase >= 1) { x.phase %= 1; add(0); }
    const at = d => x.pts[Math.max(0, Math.min(x.pts.length - 1, Math.round(x.dir > 0 ? d : x.len - d)))];
    x.balls = x.balls.filter(b => { b.d += v * dt; if (b.d >= x.len) { b.el.forEach(q => q.remove()); return false; }
      b.el.forEach((q, i) => { const p = at(b.d - (b.el.length - 1 - i) * x.r * 1.5); let t = `translate(${p[0]} ${p[1]})`; if (fs === 'fleches') { const u = at(b.d - 2), w = at(b.d + 2); t += ` rotate(${Math.atan2(w[1] - u[1], w[0] - u[0]) * 57.3})`; } q.setAttribute('transform', t); }); return true; });
  }

  /* ── Mise à jour des valeurs ── */
  update() {
    const c = this.c, m = this.model(), d = m.d; let dev = m.dev.filter(q => q.show); if (c.sort_devices) dev = [...dev].sort((a, b) => (b.v || 0) - (a.v || 0));
    const L = dev.filter(q => q.x.side !== 'home'), R = dev.filter(q => q.x.side === 'home'), sig = L.map(q => q.i) + '|' + R.map(q => q.i);
    if (sig !== this.sig) { this.sig = sig; this.build(m, L, R); }
    const P = (k, v, o) => this.set(k, this.power(v, o)), tint = (k, col) => { if (this.nd[k]) this.nd[k].style.setProperty('--c', col); }, z = c.display_zero_lines, grey = z.grey_out_circles && ['grey_out', 'custom'].includes(z.mode) ? hex(z.grey_color) : '';
    /* Réseau et batterie : deux sens, deux couleurs */
    const two = (k, v, o, inA, outA) => { const A = hex(o.color.consumption), B = hex(o.color.production), idle = !v, back = v < 0;
      tint(k, idle && (hex(o.color.idle) || grey) || (o.color_circle === 'dynamique' ? (back ? B : A) : o.color_circle === 'production' ? B : A));
      if (o.display_state === 'two_way') { this.set(k, inA + ' ' + this.power(v == null ? null : Math.max(v, 0), o)); this.set(k + 'w', outA + ' ' + this.power(v == null ? null : Math.max(-v, 0), o)); }
      else this.set(k, v == null ? '–' : idle ? (o.display_state === 'one_way_no_zero' ? '' : this.power(0, o)) : (back ? outA : inA) + ' ' + this.power(Math.abs(v), o)); };
    two('grid', m.grid, c.grid, '→', '←'); this.set('grid_2', this.secondary(c.grid.secondary_info));
    const po = c.grid.power_outage; this.setIcon('grid', m.out ? po.icon_alert : c.grid.icon); if (m.out) { tint('grid', hex(po.color_alert)); this.set('grid', po.label_alert); this.set('gridw', ''); }
    two('bat', m.bat, c.battery, '↑', '↓'); const soc = m.soc == null ? '' : this.nf(m.soc, c.battery.state_of_charge_decimals) + '\u00a0%', b2 = c.battery.secondary_info && this.secondary(c.battery.secondary_info); const bv = this.num(c.battery.voltage), volt = bv == null ? '' : this.nf(bv, c.battery.voltage_decimals, true) + '\u00a0V';
    const cap = typeof c.battery.capacity === 'string' && c.battery.capacity.includes('.') && this.states[c.battery.capacity] ? parseFloat(this.states[c.battery.capacity].state) : +c.battery.capacity; let left = '';
    if (cap > 0 && m.soc != null && Math.abs(m.bat) > 100) { const hrs = (m.bat > 0 ? Math.max(0, m.soc - c.battery.reserve) : 100 - m.soc) / 100 * cap * 1000 / Math.abs(m.bat); left = hrs > 99 ? '> 99\u00a0h' : Math.floor(hrs) + '\u00a0h' + (hrs < 10 ? '\u00a0' + String(Math.floor(hrs % 1 * 60)).padStart(2, '0') : ''); }
    this.set('batv', this.t.batv?.classList.contains('e') ? left || volt : [volt, left].filter(Boolean).join(' · '));
    const fl = this.shadowRoot.querySelector('[data-fill]'); if (fl && m.soc != null) { const L = +fl.dataset.l, h = L * Math.min(100, Math.max(0, m.soc)) / 100; if (fl.dataset.fill === 'h') fl.setAttribute('width', h); else { fl.setAttribute('height', h); fl.setAttribute('y', +fl.dataset.p + L - h); } } this.set('bat_2', (b2 || soc) + (volt && !this.t.batv ? ' · ' + volt : ''));
    const sy = [].concat(c.sync.entity || []).map(i => this.states[i]?.state); if (this.nd.sync && sy.length) { const ok = sy.every(x => x === String(c.sync.ok_state)); tint('sync', ok ? '#2e9e5b' : '#e5484d'); this.setIcon('sync', ok ? 'mdi:link-variant' : 'mdi:link-variant-off'); }
    if (m.soc != null) { if (!c.battery.icon) { const s = Math.round(m.soc / 10) * 10; this.setIcon('bat', s >= 100 ? 'mdi:battery' : 'mdi:battery-' + Math.max(10, s)); } if (this.t.bat_2) this.t.bat_2.style.fill = m.soc < c.battery.severity_red ? '#e53935' : m.soc < c.battery.severity_yellow ? '#c98a00' : ''; }
    [...L.map((q, i) => ['L' + i, q]), ...R.map((q, i) => ['R' + i, q])].forEach(([k, q]) => { this.set(k, q.zero && !q.x.display_zero_state ? '' : this.power(q.v, q.x)); this.set(k + '_2', this.secondary(q.x.secondary_info)); this.nd[k]?.classList.toggle('al', q.x.alert_above > 0 && q.v >= q.x.alert_above); tint(k, q.zero && (hex(q.x.color_idle) || grey) || hex(q.x.color)); this.flow(k, q.v, q.x); });
    if (c.co2.state_type === 'percentage') this.set('co2', m.clean == null ? '–' : this.nf(m.clean, c.co2.decimals ?? 0) + '\u00a0%'); else P('co2', m.co2, c.co2); this.set('co2_2', this.secondary(c.co2.secondary_info));
    P('homeD', m.hD, c.home); P('homeM', m.hM, c.home); P('homeT', m.hM ?? m.hD, c.home); const La = m.mL ?? m.dL, aut = c.home.autonomy && La > 0 && m.dG != null ? Math.round((1 - Math.min(Math.max(m.dG, 0), La) / La) * 100) : null, autT = aut == null ? '' : (this.t.aut && DESIGNS[c.design].shape === 'tuile' ? '' : tr('auto.', this.lg) + ' ') + aut + '\u00a0%';
    this.set('aut', autT); this.set('home2', this.secondary(c.home.secondary_info) || (this.t.aut ? '' : autT));
    const hd = c.home.display; if (hd === 'double') { this.set('lmeter', c.home.meter_name + ' ' + this.power(m.mL)); this.set('lmeter_2', c.home.inverter_name + ' ' + this.power(m.dL)); } else P('lmeter', hd === 'deye' ? m.dL : m.mL ?? m.dL); this.flow('load', m.mL ?? m.dL);
    const gd = c.grid.display, M = m.mG ?? m.dG; if (gd === 'double') { this.set('meter', c.grid.meter_name + ' ' + this.power(m.mG)); this.set('meter_2', c.home.inverter_name + ' ' + this.power(m.dG)); } else P('meter', gd === 'deye' ? m.dG : M);
    d.forEach((x, i) => { const k = 'inv' + i, q = c.inverters[i]; P(k + 'g', x.g); P(k + 'l', x.l); P(k + 'o', x.o); P(k + 'p', x.pv); P(k + 'b', x.bat); P('pv' + i, x.pv, q.solar); this.set(`pv${i}_2`, this.secondary(q.solar.secondary_info)); P('gen' + i, x.gen, q.generator);
      x.p.forEach((v, j) => { P(`m${i}${j}`, v); this.flow(`m${i}${j}`, v); });
      this.flow('g' + i, x.g); this.flow('l' + i, x.l); this.flow('b' + i, x.bat == null ? null : -x.bat); this.flow('pv' + i, x.pv, q.solar); this.flow('gen' + i, x.gen); });
    P('rpv', m.rpv); P('rac', m.rac); this.flow('sale', m.rac ?? m.rpv); this.flow('meter', m.out ? null : M); this.flow('co2', m.co2, c.co2);
    d.forEach((x, i) => P('sub' + i, x.pv));
    const st = c.solar_total, sun = this.num(st.entity) ?? sum(total(d, 'pv'), st.include_generator ? total(d, 'gen') : null, st.include_resale ? m.rpv : null); this.set('stotal', (st.name ? st.name + ' ' : '') + this.power(sun));
    c.inverters.forEach((q, i) => { if (q.temperature) this.set(`inv${i}t`, this.num(q.temperature) == null ? '' : this.nf(this.num(q.temperature), 0) + '\u00a0°C'); });
    if (this.ed.gs) { const sb = total(d, 'bat'); this.flow('gs', m.dG); this.flow('ls', m.dL); this.flow('bs', sb == null ? null : -sb); P('duog', m.dG); P('duol', m.dL); P('duob', sb); }
    if (this.t.duog || this.t.duol || this.t.duob || this.t.duop || this.t.duoo) { P('duog', m.dG); P('duol', m.dL); P('duob', total(d, 'bat')); P('duop', total(d, 'pv')); P('duoo', total(d, 'o')); }
    /* Lignes communes : somme des onduleurs desservis */
    for (const k in this.bus) { const v = total(this.bus[k].map(i => d[i]), { g: 'g', l: 'l', b: 'bat', p: 'pv' }[k[1]]); this.flow(k, k[1] === 'b' && v != null ? -v : v); }
    this.shadowRoot.querySelectorAll('[data-bar]').forEach(b => { const id = b.dataset.bar, i = parseInt(id.slice(3)), v = { g: d[i].g, l: d[i].l, o: d[i].o, p: d[i].pv, b: d[i].bat }[id.at(-1)]; b.setAttribute('width', 107 * Math.min(1, Math.abs(v || 0) / (c.inverters[i].rated_power || 12000))); });
    this.shadowRoot.querySelectorAll('[data-gauge]').forEach(b => { const i = parseInt(b.dataset.gauge.slice(3)), p = 100 * Math.min(1, Math.max(0, d[i].l || 0) / (c.inverters[i].rated_power || 12000)); b.setAttribute('stroke-dasharray', `${p} 200`); b.style.display = p < .5 ? 'none' : ''; b.style.stroke = p > 90 ? '#e5484d' : p > 70 ? '#f59e0b' : ''; });
    c.chips.forEach((q, i) => { const el = this.nd['chip' + i]; if (!el) return; const st = this.states[[].concat(q.entity)[0]]?.state, v = q.template ? (this.tpl[q.template] || '').trim() : Array.isArray(q.entity) ? this.chipSum(q) : this.secondary({ ...q, unit_of_measurement: q.unit_of_measurement || undefined }); el.querySelector('b').textContent = v || '–';
      const k = q.colors && Object.keys(q.colors).find(x => x.toLowerCase() === String(st).toLowerCase()); el.style.setProperty('--c', hex(k ? q.colors[k] : q.color)); });
    /* Anneau : part du solaire, du réseau et de la batterie dans ce qui entre */
    const src = { s: Math.max(0, sum(total(d, 'pv'), total(d, 'gen')) || 0), g: Math.max(0, m.dG || 0), b: Math.max(0, m.bat || 0) }, tot = src.s + src.g + src.b; let o = 0;
    if (this.t.mxs) { /* pourcentages entiers dont la somme fait 100 */
      const ks = ['s', 'g', 'b'], ex = ks.map(k => tot > 0 ? src[k] / tot * 100 : 0), pc = ex.map(Math.floor); let miss = tot > 0 ? 100 - pc[0] - pc[1] - pc[2] : 0;
      ks.map((_, i) => i).sort((a, b) => ex[b] % 1 - ex[a] % 1).forEach(i => { if (miss > 0) { pc[i]++; miss--; } }); let acc = 0;
      ks.forEach((k, i) => { this.set('mx' + k, tot > 0 ? pc[i] + '\u00a0%' : '–'); this.shadowRoot.querySelectorAll(`[data-mx="${k}"]`).forEach(x => { const l = +x.dataset.l * ex[i] / 100, b = +x.dataset.o;
        if (x.dataset.m === 'w') x.setAttribute('width', l); else if (x.dataset.m === 'x') { x.setAttribute('x', b + acc); x.setAttribute('width', l); acc += l; } else if (x.dataset.m === 'h') { x.setAttribute('y', b - l); x.setAttribute('height', l); } else { x.setAttribute('stroke-dasharray', `${ex[i]} 200`); x.style.display = ex[i] < .5 ? 'none' : ''; } }); });
    }
    for (const q in this.sg) { const p = tot > 0 ? src[q] / tot * 100 : 0; this.sg[q].setAttribute('stroke-dasharray', `${p} ${100 - p}`); this.sg[q].setAttribute('stroke-dashoffset', -o); this.sg[q].style.display = p < .5 ? 'none' : ''; o += p; }
  }
}
/* ───────── Éditeur visuel, par pages ───────── */
const F = {
  text: name => ({ name, selector: { text: {} } }), css: name => ({ name, selector: { text: { multiline: true } } }), bool: name => ({ name, selector: { boolean: {} } }),
  ent: (name, multiple) => ({ name, selector: { entity: multiple ? { domain: ['sensor', 'input_number', 'number'], multiple: true } : { domain: ['sensor', 'input_number', 'number'] } } }), any: name => ({ name, selector: { entity: {} } }),
  icon: name => ({ name, selector: { icon: {} } }), color: name => ({ name, selector: { color_rgb: {} } }), tpl: name => ({ name, selector: { template: {} } }), obj: name => ({ name, selector: { object: {} } }), act: name => ({ name, selector: { ui_action: {} } }),
  num: (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'box', unit_of_measurement: unit } } }),
  sel: (name, o, multiple) => ({ name, selector: { select: { mode: multiple ? 'list' : 'dropdown', multiple: !!multiple, options: Object.entries(o).map(([value, label]) => ({ value, label })) } } }),
  row: (...schema) => ({ type: 'grid', name: '', schema }), box: (name, title, icon, ...schema) => ({ type: 'expandable', name, title, icon, schema }), flat: (title, icon, ...schema) => ({ type: 'expandable', name: '', flatten: true, title, icon, schema })
};
const LOOK = [F.text('name'), F.icon('icon')], TINT = F.row(F.bool('color_icon'), F.bool('color_value'));
const NUMBERS = F.flat('Format de la valeur', 'mdi:decimal', F.row(F.num('decimals', 0, 4, 1), F.text('unit_of_measurement'), F.bool('unit_white_space')));
const INFO = F.box('secondary_info', 'Info secondaire', 'mdi:information-outline', F.any('entity'), F.tpl('template'), F.row(F.text('unit_of_measurement'), F.num('decimals', 0, 4, 1), F.bool('unit_white_space'), F.bool('display_zero'), F.bool('accept_negative'), F.num('display_zero_tolerance', 0, 1e6, .1)));
const ACTIONS = F.flat('Actions au clic', 'mdi:gesture-tap', F.act('tap_action'), F.act('hold_action'), F.act('double_tap_action'));
const DUO = F.box('color', 'Couleurs', 'mdi:palette', F.row(F.color('consumption'), F.color('production'), F.color('idle')));
const STATE = { one_way: 'Sens actif seulement', one_way_no_zero: 'Sens actif, rien à zéro', two_way: 'Les deux sens' }, CIRCLE = { consumption: 'Consommation', production: 'Production', dynamique: 'Selon le sens' };
const invPage = [F.text('name'), F.row(F.icon('icon'), F.color('color')), F.sel('rows', { grid: 'GRID', pv: 'PV', output: 'AC', battery: 'BAT', load: 'LOAD' }, true),
  F.flat('Mesures', 'mdi:flash', F.ent('grid'), F.ent('output'), F.ent('load'), F.ent('battery'), F.ent('soc'), F.ent('temperature'), F.num('rated_power', 500, 100000, 100, 'W'), F.row(F.num('grid_scale', .001, 1000, .001), F.bool('invert_grid'), F.bool('invert_battery'))),
  F.flat('Panneaux solaires', 'mdi:solar-panel', F.ent('pv', true), F.ent('pv1'), F.ent('pv2'), F.ent('pv3')), F.box('solar', 'Cercle PV', 'mdi:solar-power', ...LOOK, F.color('color'), TINT, INFO, ACTIONS),
  F.box('generator', 'Port GEN', 'mdi:engine', F.ent('entity', true), F.text('name'), F.color('color'), ACTIONS)];
const COUNT = [{ name: 'inverter_count', selector: { number: { min: 1, max: 16, step: 1, mode: 'slider' } } }];
const LANGUAGE = [F.sel('language', { auto: 'Automatique (langue de Home Assistant)', ...LANGS })];
const PAGES = [
  ['', 'Nombre de Deye', 'mdi:counter', COUNT],
  ['', 'Apparence', 'mdi:palette-outline', [F.flat('Lignes et boules', 'mdi:vector-line', F.sel('wire_width_mode', { fixe: 'Fixe', puissance: 'Selon la puissance' }), F.row(F.num('wire_width', .5, 8, .1, 'px'), F.num('wire_width_max', 1, 30, .5, 'px'), F.num('dot_size', 1, 10, .5, 'px')), F.sel('line_color', { appareil: 'De l’appareil', source: 'De la source' })),
    F.box('display_zero_lines', 'Lignes sans courant', 'mdi:minus', F.sel('mode', { show: 'Normales', grey_out: 'Grises', transparency: 'Transparentes', custom: 'Grises et transparentes', hide: 'Masquées' }), F.num('transparency', 0, 100, 1, '%'), F.color('grey_color'), F.bool('grey_out_circles')),
    F.box('inverter_group', 'Bulle des onduleurs', 'mdi:shape-rectangle-plus', F.bool('show'), F.text('name'), F.color('color')), F.flat('CSS avancé', 'mdi:code-braces', F.css('style_ha_card'), F.css('style_card_content'))], ['design', 'layout', 'inverter_layout', 'grid_position', 'load_position', 'inverter_style', 'flow_style']],
  ['', 'Valeurs et affichage', 'mdi:view-dashboard-outline', [F.text('title'), F.bool('inverter_solar'), F.sel('solar_mode', { total: 'Total par onduleur', detail: 'Détail PV1, PV2, PV3' }), F.sel('load_source', { calcul: 'Calculée : GRID + sortie AC', entite: 'Entité LOAD', compteur: 'Calée sur le compteur' }),
    F.row(F.bool('clickable_entities'), F.bool('sort_devices'), F.sel('chips_position', { bas: 'En bas', haut: 'En haut' })), F.flat('Format des nombres', 'mdi:decimal', F.row(F.num('kilo_threshold', 0, 1e5, 1, 'W'), F.num('kilo_decimals', 0, 3, 1), F.num('base_decimals', 0, 3, 1), F.bool('keep_trailing_zeros'), F.bool('unit_white_space')))]],
  ['', 'Boules et vitesse', 'mdi:speedometer', [F.num('max_power', 100, 1e6, 100, 'W'), F.num('max_speed', 0, 10, .1, 'boules/s'), F.sel('speed_curve', { douce: 'Douce', lineaire: 'Proportionnelle' }), F.num('threshold', 0, 1000, 1, 'W'), F.bool('disable_dots')]],
  ['', 'Langue', 'mdi:translate', LANGUAGE],
  ['grid', 'Réseau', 'mdi:transmission-tower', [F.ent('entity'), F.ent('meter'), F.text('meter_name'), F.sel('display', { double: 'Compteur et Deye', compteur: 'Compteur', deye: 'Deye' }), ...LOOK, DUO, F.sel('color_circle', CIRCLE), TINT, F.sel('display_state', STATE), F.row(F.bool('invert_state'), F.num('display_zero_tolerance', 0, 1000, 1, 'W')), INFO,
    F.box('power_outage', 'Coupure de courant', 'mdi:transmission-tower-off', F.any('entity'), F.text('state_alert'), F.text('label_alert'), F.icon('icon_alert'), F.color('color_alert')), NUMBERS, ACTIONS]],
  ['solar_total', 'Total solaire', 'mdi:solar-power', [F.bool('show'), F.row(F.text('name'), F.color('color')), F.ent('entity', true), F.row(F.bool('include_generator'), F.bool('include_resale'))]],
  ['co2', 'CO₂', 'mdi:leaf', [F.ent('entity'), F.sel('state_type', { power: 'Puissance bas carbone', percentage: 'Pourcentage bas carbone' }), F.bool('invert_state'), ...LOOK, F.color('color'), TINT, INFO, NUMBERS, ACTIONS]],
  ['home', 'Maison', 'mdi:home', [F.ent('meter'), F.row(F.text('meter_name'), F.text('inverter_name')), F.sel('display', { double: 'Doublée : Deye et compteur', deye: 'Deye', compteur: 'Compteur' }), F.row(F.bool('ring'), F.bool('autonomy'), F.bool('subtract_devices')), ...LOOK, F.color('color'), TINT, INFO, NUMBERS, ACTIONS], ['mix']],
  ...Array.from({ length: 16 }, (_, i) => ['inverters.' + i, inverter(i + 1).name, 'mdi:current-ac', invPage]),
  ['battery', 'Batterie', 'mdi:battery-high', [F.ent('entity'), F.ent('state_of_charge'), F.row(F.ent('voltage'), F.num('voltage_decimals', 0, 3, 1)), F.row(F.bool('fill'), F.text('capacity'), F.num('reserve', 0, 100, 1, '%')), ...LOOK, DUO, F.sel('color_circle', CIRCLE), TINT, F.sel('display_state', STATE), F.row(F.bool('invert_state'), F.num('display_zero_tolerance', 0, 1000, 1, 'W'), F.num('state_of_charge_decimals', 0, 2, 1), F.num('severity_yellow', 0, 100, 1, '%'), F.num('severity_red', 0, 100, 1, '%')), INFO, NUMBERS, ACTIONS]],
  ['sync', 'Liaison entre les Deye', 'mdi:link-variant', [F.bool('show'), { name: 'entity', selector: { entity: { multiple: true } } }, F.text('ok_state'), F.text('name'), F.color('color')]],
  ['resale', 'Onduleur de revente', 'mdi:currency-eur', [F.ent('entity'), F.ent('output'), F.row(F.text('name'), F.text('output_name'), F.color('color'), F.color('output_color')), ACTIONS]]
];
/* Choix en images de la page Apparence : valeur -> [nom, vignette]. */
const sw = (bg, node, stroke, line, sq, ink = stroke) => `<rect width="84" height="46" rx="7" fill="${bg}"/><path d="M20 23H64" stroke="${line}" stroke-width="3"/>${sq ? `<rect x="8" y="14" width="25" height="18" rx="${sq}" fill="${node}" stroke="${stroke}" stroke-width="1.6"/><rect x="51" y="14" width="25" height="18" rx="${sq}" fill="${node}" stroke="${stroke}" stroke-width="1.6"/>` : `<circle cx="20" cy="23" r="11" fill="${node}" stroke="${stroke}" stroke-width="1.8"/><circle cx="64" cy="23" r="11" fill="${node}" stroke="${stroke}" stroke-width="1.8"/>`}<circle cx="43" cy="23" r="3.4" fill="${ink}"/>`;
const dg = d => `<rect width="84" height="46" rx="7" fill="var(--secondary-background-color,#eef1f6)"/><g fill="none" stroke="var(--primary-text-color,#222)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
const box2 = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`, dot = (x, y, r = 2.6, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--primary-text-color,#222)" stroke="none" opacity="${o}"/>`;
const PICKS = {
  design: ['Style', { degrade: ['Halo', sw('#fff', '#26a69a', '#26a69a55', '#26a69a66', 0, '#26a69a')], tuiles: ['Tuiles', sw('#fff', '#fff', '#c3cad6', '#26a69a88', 5, '#26a69a')], verre: ['Verre', sw('#dcd9fb', '#ffffffdd', '#fff', '#26a69a88', 0, '#26a69a')], nuit: ['Nuit', sw('#131d3d', '#111a30', '#3fd0c0', '#3fd0c088')], carbone: ['Carbone', sw('#000', '#101214', '#26a69a', '#26a69a88')],
    doux: ['Doux', sw('#fff', '#d6efec', '#d6efec', '#26a69a66', 0, '#26a69a')], classique: ['Classique', sw('#fff', '#fff', '#26a69a', '#26a69a')], plein: ['Plein', sw('#fff', '#26a69a', '#26a69a', '#26a69a')], relief: ['Relief', sw('#e4e9f0', '#eef2f7', '#cbd3df', '#26a69a88', 0, '#26a69a')], synoptique: ['Synoptique GTC', sw('#d5dade', '#f7f9fa', '#5a6872', '#26a69a', 1, '#26a69a')], plan: ['Plan', sw('#16478a', '#16478a', '#fff', '#ffffff99', 0, '#ffd84d')], minimal: ['Minimal', sw('#fff', '#fff', '#fff', '#26a69a88', 0, '#26a69a')], contraste: ['Contraste', sw('#fff', '#fff', '#111', '#26a69a', 0, '#111')] }],
  layout: ['Disposition', { etages: ['Par étages', dg(`${dot(34, 8)}${dot(50, 8)}${box2(27, 17, 12, 11)}${box2(45, 17, 12, 11)}<path d="M10 23H27M57 23H74M34 11V17M50 11V17M42 38V33"/>${dot(8, 23)}${dot(76, 23)}${dot(42, 40)}`)], original: ['Original', dg(`${dot(10, 23)}${box2(34, 6, 13, 12)}${box2(34, 28, 13, 12)}<path d="M12 23H24V12H34M24 23V34H34M47 12H60V20M47 34H60V26"/>${dot(60, 23, 4)}`)], face: ['Face à face', dg(`${dot(42, 7)}${box2(18, 20, 13, 13)}${box2(53, 20, 13, 13)}<path d="M42 9V13H24V20M42 13H60V20M31 27H38M53 27H46"/>${dot(42, 27, 4)}`)], vertical: ['Verticale', dg(`${dot(42, 6)}${box2(30, 13, 10, 9)}${box2(44, 13, 10, 9)}<path d="M35 22V30H40M49 22V30H44"/>${dot(42, 30, 3.4)}${dot(42, 41)}`)], compact: ['Compacte', dg(`${dot(42, 9)}${box2(18, 19, 14, 12)}${box2(52, 19, 14, 12)}<path d="M32 25H52"/>${dot(42, 25, 4)}${dot(42, 39)}`)] }],
  inverter_layout: ['Placement des Deye', { cote: ['Côte à côte', dg(box2(18, 13, 20, 20) + box2(46, 13, 20, 20))], pile: ['L’un sur l’autre', dg(box2(31, 4, 22, 17) + box2(31, 25, 22, 17))], rack: ['Rack', dg(box2(14, 11, 56, 10) + box2(14, 25, 56, 10))], fusion: ['Tuile unique', dg(box2(16, 9, 52, 28) + '<path d="M16 17H68M34 17V37M51 17V37"/>')] }],
  mix: ['Répartition sous la maison (solaire, réseau, batterie)', (() => { const C = [AMBER, RED, PINK], f = (d, p = '') => `fill="${d}" stroke="none" ${p}`, rc = (x, y, w, h, c, r = 2, p = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${f(c, p)}/>`, ci = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" ${f(c)}/>`, tx = (x, y, w = 11) => `<path d="M${x} ${y}H${x + w}"/>`;
    return { aucun: ['Aucune', dg(`${dot(42, 23, 9)}`)], pourcentages: ['Pourcentages', dg(C.map((c, i) => ci(10 + i * 25, 23, 3, c) + tx(16 + i * 25, 23)).join(''))], pastilles: ['Pastilles', dg(C.map((c, i) => rc(6 + i * 25, 16, 22, 14, c, 7)).join(''))], icones: ['Icônes', dg(C.map((c, i) => ci(17 + i * 25, 17, 6, c) + tx(12 + i * 25, 33)).join(''))],
      liste: ['Liste', dg(C.map((c, i) => ci(17, 12 + i * 11, 3, c) + tx(24, 12 + i * 11, 18) + tx(56, 12 + i * 11)).join(''))], barre: ['Barre unique', dg(rc(10, 12, 38, 8, C[0], 0) + rc(48, 12, 18, 8, C[1], 0) + rc(66, 12, 8, 8, C[2], 0) + C.map((c, i) => ci(13 + i * 23, 32, 2.6, c) + tx(18 + i * 23, 32, 9)).join(''))], jauges: ['Jauges', dg(C.map((c, i) => rc(12, 9 + i * 11, 44, 5, c, 2.5, 'opacity=".25"') + rc(12, 9 + i * 11, [34, 18, 8][i], 5, c, 2.5) + tx(63, 11.5 + i * 11, 9)).join(''))],
      anneaux: ['Anneaux', dg(C.map((c, i) => `<circle cx="${17 + i * 25}" cy="19" r="8" stroke="${c}" stroke-width="3.5" opacity=".25"/><circle cx="${17 + i * 25}" cy="19" r="8" stroke="${c}" stroke-width="3.5" stroke-linecap="butt" pathLength="100" stroke-dasharray="${[65, 35, 15][i]} 100"/>` + tx(12 + i * 25, 37)).join(''))], colonnes: ['Colonnes', dg(C.map((c, i) => rc(12 + i * 25, 8, 10, 30, c, 3, 'opacity=".25"') + rc(12 + i * 25, 38 - [22, 13, 6][i], 10, [22, 13, 6][i], c, 3)).join(''))] }; })()],
  grid_position: ['Arrivée GRID (par étages)', Object.fromEntries([['haut', 'En haut', 9], ['milieu', 'Au milieu', 23], ['bas', 'En bas', 37]].map(([k, l, y]) => [k, [l, dg(`${box2(38, 5, 34, 36)}<path d="M14 ${y}H38"/>${dot(12, y, 5)}<path d="M29 ${y - 4}L34 ${y}L29 ${y + 4}"/>`)]]))],
  load_position: ['Départ LOAD (par étages)', Object.fromEntries([['haut', 'En haut', 9], ['milieu', 'Au milieu', 23], ['bas', 'En bas', 37]].map(([k, l, y]) => [k, [l, dg(`${box2(12, 5, 34, 36)}<path d="M46 ${y}H70"/>${dot(72, y, 5)}<path d="M54 ${y - 4}L59 ${y}L54 ${y + 4}"/>`)]]))],
  inverter_style: ['Contenu des tuiles Deye', { barres: ['Barres', dg('<path d="M20 12H64M20 23H64M20 34H64" opacity=".22"/><path d="M20 12H34M20 23H28M20 34H52"/>')], liste: ['Liste', dg('<path d="M28 12H40M52 12H62M28 23H40M50 23H62M28 34H40M48 34H62"/>' + dot(20, 12) + dot(20, 23) + dot(20, 34))], jauge: ['Jauge', dg('<path d="M24 33A18 18 0 0 1 60 33" stroke-width="5" opacity=".22"/><path d="M24 33A18 18 0 0 1 42 15" stroke-width="5"/>')], ports: ['Ports', dg('<rect x="26" y="8" width="32" height="30" rx="4"/><path d="M38 13H46M30 23H35M49 23H54M38 33H46"/>')] }],
  flow_style: ['Animation des lignes', { boules: ['Boules', dg('<path d="M10 23H74" opacity=".3"/>' + dot(22, 23, 4) + dot(42, 23, 4) + dot(62, 23, 4))], fleches: ['Flèches', dg('<path d="M10 23H74" opacity=".3"/><path d="M19 18L24 23L19 28M39 18L44 23L39 28M59 18L64 23L59 28"/>')], cometes: ['Comètes', dg('<path d="M10 23H74" opacity=".3"/>' + dot(30, 23, 4) + dot(24, 23, 3.4, .5) + dot(19, 23, 2.8, .3) + dot(62, 23, 4) + dot(56, 23, 3.4, .5) + dot(51, 23, 2.8, .3))], tirets: ['Tirets', dg('<path d="M10 23H74" stroke-dasharray="8 7"/>')] }]
};
const DEV_PAGE = [F.ent('entity'), F.sel('side', { grid: 'Côté réseau (avant les Deye)', home: 'Côté maison (LOAD)' }), F.row(F.text('name'), F.icon('icon'), F.color('color'), F.color('color_idle')), TINT, INFO,
  F.flat('Affichage à zéro', 'mdi:numeric-0-box-outline', F.row(F.bool('display_zero'), F.bool('display_zero_state'), F.num('display_zero_tolerance', 0, 1000, 1, 'W'))), F.flat('Animation', 'mdi:motion-play-outline', F.row(F.bool('inverted_animation'), F.bool('accept_negative')), F.num('calculate_flow_rate', 0, 10, .1, 'boules/s')), F.num('alert_above', 0, 100000, 50, 'W'), F.flat('Conditions de visibilité', 'mdi:eye-outline', F.obj('visibility')), NUMBERS, ACTIONS];
const CHIP_PAGE = [F.ent('entity', true), F.text('name'), F.row(F.icon('icon'), F.color('color')), F.tpl('template'), F.row(F.num('decimals', 0, 4, 1), F.text('unit_of_measurement')), F.obj('colors'), ACTIONS];
const BTN_PAGE = [F.text('name'), F.icon('icon'), F.any('entity'), F.act('tap_action'), F.act('hold_action'), F.act('double_tap_action')];
const LABELS = { language: 'Langue de la carte', inverter_solar: 'Afficher le solaire (PV) dans les Deye', grid_position: 'Arrivée GRID', load_position: 'Départ LOAD', inverter_count: 'Nombre d’onduleurs Deye (1 à 16)', inverter_layout: 'Placement des Deye (par étages)', inverter_style: 'Contenu des tuiles Deye', flow_style: 'Animation', temperature: 'Température', rated_power: 'Puissance nominale', autonomy: 'Afficher l’autonomie (%)', fill: 'Remplir selon la charge', capacity: 'Capacité (kWh ou entité)', reserve: 'Réserve non utilisée', alert_above: 'Alerte au-dessus de', chips_position: 'Position du bandeau', colors: 'Couleur selon l’état (YAML)', voltage: 'Tension', voltage_decimals: 'Décimales de la tension', ok_state: 'État normal', show: 'Afficher', title: 'Titre', layout: 'Disposition', solar_mode: 'Panneaux', load_source: 'Valeur LOAD des Deye', clickable_entities: 'Éléments cliquables', sort_devices: 'Trier les appareils par puissance', kilo_threshold: 'Passer en kW à partir de', kilo_decimals: 'Décimales en kW', base_decimals: 'Décimales en W', keep_trailing_zeros: 'Garder les zéros finaux', unit_white_space: 'Espace avant l’unité',
  design: 'Design', line_color: 'Couleur des lignes d’appareil', wire_width_mode: 'Épaisseur des lignes', wire_width_max: 'Épaisseur à la puissance max', include_generator: 'Compter le port GEN', include_resale: 'Compter le PV de revente', wire_width: 'Épaisseur (minimum)', dot_size: 'Taille des boules', mode: 'Affichage', transparency: 'Transparence', grey_color: 'Gris', grey_out_circles: 'Griser aussi les cercles', style_ha_card: 'CSS de la carte', style_card_content: 'CSS du dessin',
  max_power: 'Puissance qui donne la vitesse max', max_speed: 'Vitesse max', speed_curve: 'Progression', threshold: 'Aucune boule en dessous de', disable_dots: 'Désactiver les boules', entity: 'Entité', meter: 'Entité du compteur (Shelly)', meter_name: 'Nom du compteur', inverter_name: 'Nom de la valeur Deye', display: 'Valeurs affichées', name: 'Nom', icon: 'Icône', color: 'Couleur',
  consumption: 'Soutirage / décharge', production: 'Injection / charge', idle: 'Au repos', color_idle: 'Couleur au repos', color_circle: 'Couleur du cercle', color_icon: 'Colorer l’icône', color_value: 'Colorer la valeur', display_state: 'Sens affichés', invert_state: 'Inverser le signe', display_zero_tolerance: 'Compter comme zéro jusqu’à', state_alert: 'État pendant la coupure', label_alert: 'Texte affiché', icon_alert: 'Icône affichée', color_alert: 'Couleur',
  state_type: 'Valeur affichée', ring: 'Anneau solaire, réseau, batterie', subtract_devices: 'Soustraire les appareils côté maison', rows: 'Lignes affichées', grid: 'GRID', output: 'Sortie AC', load: 'LOAD', battery: 'Puissance batterie', soc: 'Charge batterie (%)', grid_scale: 'Facteur sur GRID', invert_grid: 'Inverser GRID', invert_battery: 'Inverser la batterie', pv: 'PV total (une ou plusieurs entités)', pv1: 'PV1', pv2: 'PV2', pv3: 'PV3',
  state_of_charge: 'Entité de charge (%)', state_of_charge_decimals: 'Décimales de la charge', severity_yellow: 'Jaune en dessous de', severity_red: 'Rouge en dessous de', output_name: 'Nom de la sortie', output_color: 'Couleur de la sortie', side: 'Raccordement', display_zero: 'Afficher à zéro', display_zero_state: 'Afficher la valeur 0', inverted_animation: 'Inverser le sens des boules', accept_negative: 'Garder le signe négatif',
  calculate_flow_rate: 'Débit fixe (vide = selon la puissance)', visibility: 'Conditions (YAML)', decimals: 'Décimales', unit_of_measurement: 'Unité', template: 'Template', tap_action: 'Clic', hold_action: 'Appui long', double_tap_action: 'Double clic' };
const HELP = { language: 'Les noms que tu as saisis toi-même ne sont pas traduits.', inverter_solar: 'Ajoute la puissance PV à GRID, BAT et LOAD, dans chaque onduleur.', inverter_count: 'Les réglages d’un Deye retiré sont gardés : ils reviennent si tu augmentes de nouveau le nombre.', capacity: 'Sert à estimer le temps restant.', rated_power: 'Échelle des barres et de la jauge.', alert_above: 'Le cercle clignote en rouge ; 0 pour désactiver.', colors: 'Exemple : Rouge: "#e5484d"', ok_state: 'Vert si toutes les entités ont cet état, rouge sinon. Sans entité, la liaison est neutre.', wire_width_max: 'La puissance max se règle dans « Boules et vitesse ».', include_resale: '', max_speed: 'Boules par seconde à cette puissance ; 0 W donne 0.', grid_scale: '1 si la valeur est juste, 10 si elle est remontée dix fois trop petite.' };

/* Couleurs #hex <-> [r, v, b], puis suppression de ce qui est égal au réglage d'origine. */
const walk = (schema, v, f) => { const o = { ...v }; for (const s of schema) { if (s.schema) { if (s.name) o[s.name] = walk(s.schema, o[s.name] || {}, f); else Object.assign(o, walk(s.schema, o, f)); } else if (s.selector?.color_rgb) o[s.name] = f(o[s.name]); } return o; };
const listFields = (schema, v, f) => { const o = { ...v }; for (const s of schema) { if (s.schema) { if (s.name) o[s.name] = listFields(s.schema, o[s.name] || {}, f); else Object.assign(o, listFields(s.schema, o, f)); } else if (s.selector?.entity?.multiple) o[s.name] = f(o[s.name]); } return o; };
const toForm = (schema, v) => listFields(schema, walk(schema, v, c => rgb(hex(c))), x => x ? [].concat(x) : []);
const same = (a, b) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '');
const prune = (v, def) => { const o = {}; for (const k in v) { let x = v[k]; const d = def?.[k];
  if (isObj(x) && !/_action$/.test(k)) { x = prune(x, k === 'secondary_info' ? SECONDARY : d || {}); if (!Object.keys(x).length) continue; }
  else if (x === undefined || x === null || x === '') { if (d === undefined || d === '' || d === null) continue; if (typeof d !== 'string') continue; x = ''; }
  else if (same(x, d) || (Array.isArray(x) && !x.length && !(Array.isArray(d) && d.length))) continue;
  o[k] = x; } return o; };
const fromForm = (schema, v, def) => prune(listFields(schema, walk(schema, v, hex), x => Array.isArray(x) && x.length === 1 ? x[0] : x), def);

/* Titres, choix et unités d'un formulaire dans la langue demandée. */
const trSchema = (schema, l) => schema.map(x => { const o = { ...x }; if (x.title) o.title = tr(x.title, l); if (x.schema) o.schema = trSchema(x.schema, l);
  const q = x.selector; if (q?.select) o.selector = { select: { ...q.select, options: q.select.options.map(p => ({ ...p, label: tr(p.label, l) })) } }; if (q?.number?.unit_of_measurement) o.selector = { number: { ...q.number, unit_of_measurement: tr(q.number.unit_of_measurement, l) } }; return o; });

class DeyeDualFlowCardEditor extends HTMLElement {
  L(s) { return tr(s, langOf(this.c, this._h)); }
  setConfig(c) { this.c = c; this._h && this.draw(); }
  set hass(h) { const first = !this._h; this._h = h; if (this.f) this.f.hass = h; if (first && this.c) this.draw(); }
  emit(c) { this.c = c; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: c }, bubbles: true, composed: true })); }
  go(p) { this.page = p; this.key = null; this.draw(); }

  /* Page ouverte : { path, title, icon, schema, def } ; path vide = racine de la configuration. */
  current() {
    const p = this.page, D = defaults(langOf(this.c, this._h)); if (p == null) return null;
    if (typeof p === 'number') { const [path, title, icon, schema, picks] = PAGES[p], i = path.startsWith('inverters.') ? +path.slice(10) : -1; return { path, title: this.L(title), icon, schema, picks, def: !path ? D : i >= 0 ? inverter(i + 1) : D[path] }; }
    const [list, i] = p, item = (this.c[list] || [])[i]; if (!item) return null;
    return { list, i, title: item.name || this.L({ devices: 'Appareil', chips: 'Info', buttons: 'Bouton' }[list]) + ' ' + (i + 1), icon: item.icon || { devices: DEVICE.icon, chips: 'mdi:information-outline', buttons: 'mdi:gesture-tap-button' }[list], schema: { devices: DEV_PAGE, chips: CHIP_PAGE, buttons: BTN_PAGE }[list], def: { devices: DEVICE, chips: CHIP, buttons: {} }[list] };
  }
  raw(q) { return q.list ? this.c[q.list][q.i] : !q.path ? this.c : q.path.startsWith('inverters.') ? (this.c.inverters || [])[+q.path.slice(10)] || {} : this.c[q.path] || {}; }
  save(q, form) {
    const names = new Set(), scan = s => s.forEach(x => x.schema && !x.name ? scan(x.schema) : names.add(x.name)); scan(q.schema);
    const old = this.raw(q), next = { ...old }, picked = {}; names.forEach(k => { picked[k] = form[k]; delete next[k]; }); Object.assign(next, fromForm(q.schema, picked, q.def));
    const c = { ...this.c };
    if (q.list) { c[q.list] = [...c[q.list]]; c[q.list][q.i] = next; }
    else if (!q.path) { for (const k of names) delete c[k]; Object.assign(c, next); }
    else if (q.path.startsWith('inverters.')) { const k = countOf(c), a = Array.from({ length: Math.max(k, (c.inverters || []).length) }, (_, i) => (c.inverters || [])[i] || {}); a[+q.path.slice(10)] = next; if (a.some(x => Object.keys(x).length)) c.inverters = a; else delete c.inverters; if (k !== countOf({ inverters: c.inverters })) c.inverter_count = k; }
    else if (Object.keys(next).length) c[q.path] = next; else delete c[q.path];
    this.emit(c);
  }
  list(key, fn) { const c = { ...this.c }, a = [...(c[key] || [])]; fn(a); if (a.length) c[key] = a; else delete c[key]; this.emit(c); this.key = null; this.draw(); }

  draw() {
    const q = this.current(); if (this.page != null && !q) this.page = null;
    const key = JSON.stringify([langOf(this.c, this._h), this.page ?? null, q ? 0 : [this.c.devices, this.c.chips, this.c.buttons]]);
    if (key !== this.key) { this.key = key; this.f = null; q ? this.drawPage(q) : this.drawMenu(); }
    if (q?.picks) this.marks();
    if (this.f && q) { this.f.hass = this._h; this.f.data = { ...toForm(q.schema, merge(q.def, this.raw(q))), ...(q.schema === COUNT ? { inverter_count: countOf(this.c) } : {}) }; }
  }
  drawMenu() {
    const line = (attr, icon, title, sub = '', tools = '') => `<div class="r"><button class="o" ${attr}><ha-icon icon="${esc(icon)}"></ha-icon><span>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${tools ? '' : '<ha-icon icon="mdi:chevron-right"></ha-icon>'}</button>${tools}</div>`;
    const items = (key, icon, word) => (this.c[key] || []).map((d, i, a) => { const t = (n, ic, l, off) => `<button class="t" data-do="${n}" data-l="${key}" data-i="${i}" aria-label="${esc(l)}" title="${esc(l)}" ${off ? 'disabled' : ''}><ha-icon icon="${ic}"></ha-icon></button>`;
      return line(`data-l="${key}" data-i="${i}"`, d.icon || icon, d.name || `${this.L(word)} ${i + 1}`, key === 'devices' ? this.L(d.side === 'home' ? 'Côté maison' : 'Côté réseau') : '', t('up', 'mdi:arrow-up', this.L('Monter'), !i) + t('down', 'mdi:arrow-down', this.L('Descendre'), i === a.length - 1) + t('copy', 'mdi:content-copy', this.L('Dupliquer')) + t('del', 'mdi:delete-outline', this.L('Supprimer'))); }).join('');
    this.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed"><h4>${esc(this.L('Carte'))}</h4>${PAGES.slice(0, 5).map((p, i) => line(`data-p="${i}"`, p[2], this.L(p[1]), p[3] === COUNT ? String(countOf(this.c)) : p[3] === LANGUAGE ? LANGS[this.c.language] || `${this.L('Automatique')} (${LANGS[langOf(this.c, this._h)]})` : '')).join('')}<h4>${esc(this.L('Éléments'))}</h4>${PAGES.map((p, i) => i < 5 || p[0].startsWith('inverters.') && +p[0].slice(10) >= countOf(this.c) ? '' : line(`data-p="${i}"`, p[2], p[0].startsWith('inverters.') ? (this.c.inverters || [])[+p[0].slice(10)]?.name || p[1] : this.L(p[1]))).join('')}
      <h4>${esc(this.L('Appareils'))}</h4>${items('devices', DEVICE.icon, 'Appareil')}<button class="add" data-add="devices"><ha-icon icon="mdi:plus"></ha-icon>${esc(this.L('Ajouter un appareil'))}</button><h4>${esc(this.L('Bandeau d’infos'))}</h4>${items('chips', 'mdi:information-outline', 'Info')}<button class="add" data-add="chips"><ha-icon icon="mdi:plus"></ha-icon>${esc(this.L('Ajouter une info'))}</button><h4>${esc(this.L('Boutons'))}</h4>${items('buttons', 'mdi:gesture-tap-button', 'Bouton')}<button class="add" data-add="buttons"><ha-icon icon="mdi:plus"></ha-icon>${esc(this.L('Ajouter un bouton'))}</button></div>`;
    this.firstElementChild.nextElementSibling.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; const { p, l, i, add } = b.dataset, act = b.dataset.do;
      if (p != null) this.go(+p); else if (add) { const n = (this.c[add] || []).length; this.list(add, a => a.push({ name: this.L({ devices: 'Appareil', chips: 'Info', buttons: 'Bouton' }[add]) + ' ' + (n + 1) })); this.go([add, n]); }
      else if (act) this.list(l, a => { const k = +i; if (act === 'del') a.splice(k, 1); else if (act === 'copy') a.splice(k + 1, 0, JSON.parse(JSON.stringify(a[k]))); else { const [x] = a.splice(k, 1); a.splice(k + (act === 'up' ? -1 : 1), 0, x); } });
      else if (l) this.go([l, +i]);
    });
  }
  marks() {
    const c = merge(DEFAULTS, this.c), hide = { inverter_layout: c.layout !== 'etages', grid_position: c.layout !== 'etages', load_position: c.layout !== 'etages', inverter_style: c.layout === 'etages' && ['fusion', 'rack'].includes(c.inverter_layout) };
    this.querySelectorAll('[data-g]').forEach(g => { g.hidden = !!hide[g.dataset.g]; g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === (b.dataset.k === 'mix' ? c.home.mix : c[b.dataset.k]))); });
  }
  drawPage(q) {
    this.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed"><div class="h"><button class="t" aria-label="${esc(this.L('Retour'))}" title="${esc(this.L('Retour'))}"><ha-icon icon="mdi:arrow-left"></ha-icon></button><ha-icon icon="${esc(q.icon)}"></ha-icon><b>${esc(q.title)}</b></div></div>`;
    this.querySelector('.h button').addEventListener('click', () => this.go(null));
    if (q.picks) {
      const w = document.createElement('div'); w.innerHTML = q.picks.map(k => `<fieldset data-g="${k}"><legend>${esc(this.L(PICKS[k][0]))}</legend><div class="pk">${Object.entries(PICKS[k][1]).map(([v, [l, svg]]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="false"><svg viewBox="0 0 84 46" aria-hidden="true">${svg}</svg>${esc(this.L(l))}</button>`).join('')}</div></fieldset>`).join('');
      w.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; const c = { ...this.c }, { k, v } = b.dataset; if (k === 'mix') { const h = { ...c.home }; if (v === DEFAULTS.home.mix) delete h.mix; else h.mix = v; if (Object.keys(h).length) c.home = h; else delete c.home; } else if (v === DEFAULTS[k]) delete c[k]; else c[k] = v; this.emit(c); this.draw(); }); this.querySelector('.ed').append(w);
    }
    const f = this.f = document.createElement('ha-form'); f.schema = trSchema(q.schema, langOf(this.c, this._h)); f.computeLabel = s => s.title || this.L(LABELS[s.name] || s.name); f.computeHelper = s => HELP[s.name] ? this.L(HELP[s.name]) : '';
    f.addEventListener('value-changed', ev => { ev.stopPropagation(); this.save(q, ev.detail.value); if (this.f === f) f.data = ev.detail.value; });
    this.querySelector('.ed').append(f);
  }
}
const EDITOR_CSS = `.ed fieldset{border:0;padding:0;margin:0 0 18px}.ed legend{padding:0;margin-bottom:8px;font-weight:500}.ed .pk{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.ed .pk button{display:grid;gap:5px;justify-items:center;align-content:start;padding:7px;border:1px solid var(--divider-color,#ddd);border-radius:10px;font-size:13px;line-height:1.2}.ed .pk svg{width:100%;border-radius:7px;outline:1px solid var(--divider-color,#ddd);outline-offset:-1px}.ed .pk button[aria-pressed=true]{border-color:var(--primary-color);box-shadow:inset 0 0 0 1.5px var(--primary-color);color:var(--primary-color);font-weight:500}
.ed h4{margin:20px 0 8px;font-size:14px;font-weight:500;color:var(--secondary-text-color)}.ed h4:first-child{margin-top:4px}.ed button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}.ed button:focus-visible{outline:2px solid var(--primary-color);outline-offset:-2px}.ed .r{display:flex;align-items:center;border:1px solid var(--divider-color,#ddd);border-radius:10px;margin-bottom:6px}
.ed .o{flex:1;min-width:0;display:flex;align-items:center;gap:14px;min-height:48px;padding:6px 14px;text-align:start}.ed .o span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.ed .o small{display:block;color:var(--secondary-text-color)}.ed ha-icon{color:var(--secondary-text-color)}.ed .t{width:40px;height:44px;padding:0;flex:none}.ed .t:disabled{opacity:.3;cursor:default}
.ed .add{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;color:var(--primary-color);font-weight:500}.ed .add ha-icon{color:inherit}.ed .h{display:flex;align-items:center;gap:10px;margin-bottom:14px;font-size:17px}`;
if (!customElements.get(TYPE + '-editor')) customElements.define(TYPE + '-editor', DeyeDualFlowCardEditor);
if (!customElements.get(TYPE)) customElements.define(TYPE, DeyeDualFlowCard);
(window.customCards = window.customCards || []).push({ type: TYPE, name: 'Deye Dual Flow Card', get description() { return tr('Flux d’énergie de 1 à 16 onduleurs Deye : réseau, solaire, batterie, maison et appareils', langOf(null, document.querySelector('home-assistant')?.hass)); }, preview: true, documentationURL: 'https://github.com/AnAnAs57/deye-dual-flow-card' });
console.info(`%c ${TYPE} %c ${VERSION} `, 'background:#5b7fa6;color:#fff', 'background:#eee;color:#222');
})();
