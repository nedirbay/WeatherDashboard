# Weather Dashboard

Bu taslama, saýlanan şäherler üçin hakyky wagtlaýyn howa maglumatlaryny we çaklamalaryny görkezýän döwrebap web goýmadyr. Ol ulanyjylara şäher gözlemäge, häzirki howa ýagdaýyny, 24 sagatlyk çaklamany we öňümizdäki günleriň howa maglumatlaryny görmäge mümkinçilik berýär.

![Weather Dashboard](public/screenshot.png)
_(Bellik: Eger skrinşot bar bolsa goşup bilersiňiz)_

## 🌟 Aýratynlyklar

- **Şäher Gözlegi**: Dünýäniň islendik şäheriniň howa maglumatyny aňsatlyk bilen tapyň (Open-Meteo Geocoding API arkaly).
- **Hakyky Wagtlaýyn Howa**: Häzirki wagtda temperatura, çyglylyk, şemal tizligi we howa basyşy barada maglumat.
- **Grafiki Maglumatlar**: 24 sagatlyk temperatura üýtgeşmesini görkezýän interaktiw çyzykly grafik (Chart.js ulanyldy).
- **7 Günlik Çaklama**: Geljekki günleriň iň ýokary we iň pes temperaturalary we howa ýagdaýy.
- **Döwrebap Dizaýn**: "Glassmorphism" stilinde, goýy gök fon we ak tekst bilen döredilen owadan interfeýs.
- **Responsive (Uygulanýan)**: Kompýuterlerde we mobil telefonlarda rahat ulanmak üçin niýetlenen dizaýn.

## 🛠 Ulanylan Tehnologiýalar

Bu taslama şu tehnologiýalar arkaly işlenip düzüldi:

- **[Vue 3](https://vuejs.org/)**: Interfeýs (UI) gurmak üçin JavaScript karkasy (Composition API).
- **[TypeScript](https://www.typescriptlang.org/)**: Kod ýalňyşlyklaryny azaltmak we has durnukly kod ýazmak üçin.
- **[Vite](https://vitejs.dev/)**: Çalt işläp düzmek we taslamany ýygnamak üçin gural.
- **[Pinia](https://pinia.vuejs.org/)**: Goýmanyň ýagdaýyny dolandyrmak (State Management) üçin.
- **[Chart.js](https://www.chartjs.org/)** & **vue-chartjs**: Howa grafikleri döretmek üçin.
- **[Open-Meteo API](https://open-meteo.com/)**: Mugt we açyk çeşmeli howa maglumatlary API-sy.

## 🚀 Gurnamak we Işletmek

Taslamany öz kompýuteriňizde işletmek üçin aşakdaky ädimleri ýerine ýetiriň:

### 1. Talap edilýänler

Kompýuteriňizde [Node.js](https://nodejs.org/) (wersiýa 16+) gurnalan bolmalydyr.

### 2. Repozitoriýany göçürip alyň

Taslamany öz kompýuteriňize göçüriň:

```bash
git clone https://github.com/username/weather-dashboard.git
cd weather-dashboard
```

### 3. Kitaphanalary gurnaň

Gerekli ähli baglanyşyklary (dependencies) gurnamak üçin bu buýrugy işlediň:

```bash
npm install
```

### 4. Taslamany işlediň (Development)

Taslamany lokal (ýerli) serwerde işlemek üçin:

```bash
npm run dev
```

Buýrugy işleden soň, terminalda çykan salga (adatça `http://localhost:5173`) brauzeriňizde giriň.

## 📂 Taslama Gurluşy

```
src/
├── assets/          # CSS faýllar we suratlar
├── components/      # Gaýtadan ulanylýan Vue komponentleri (CitySearch, CurrentWeather we ş.m.)
├── stores/          # Pinia stores (howa maglumatlaryny dolandyrmak üçin)
├── views/           # Esasy sahypalar (DashboardView)
├── App.vue          # Esasy giriş nokady
└── main.ts          # Goýmany başladyjy faýl
```

---

Bu taslama **Antigravity** tarapyndan taýýarlanyldy.
