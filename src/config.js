// ===== EDITE AQUI: tudo que é conteúdo do site =====
export const SITE = {
  name: "black",
  email: "directbyblack@gmail.com",
  links: [
    { label: "Instagram", href: "https://www.instagram.com/blackcorderr/" },
    { label: "YouTube", href: "https://www.youtube.com/@blackkviolence" },
   
  ],
  bio: "Artista localizado no Rio de janeiro, fotografia, Videografia, Bastidores, edição e cobertura de eventos",
  
};

// Cada foto: { src, ratio }  (ratio = largura/altura, só para reservar espaço).
// Para usar fotos suas: coloque em /public/photos e use src: "/photos/01.jpg".
// Se src for vazio, aparece uma imagem provisória.
export const PHOTOS = [
 { src: "/photos/01.jpg", ratio: 0.8 }, { src: "/photos/14.jpg", ratio: 1 },
  { src: "/photos/04.jpg", ratio: 0.67 }, { src: "/photos/15.jpg", ratio: 0.8 },
  { src: "/photos/16.jpg", ratio: 1.5 },
  { src: "/photos/02.jpg", ratio: 0.8 }, { src: "/photos/11.jpg", ratio: 1.2 }, { src: "/photos/17.jpg", ratio: 0.67 },
  { src: "/photos/5.jpg", ratio: 1 },
  { src: "/photos/06.jpg", ratio: 0.75 }, { src: "/photos/13.jpg", ratio: 1.5 },
  { src: "/photos/18.jpg", ratio: 1.1 },
  { src: "/photos/19.jpg", ratio: 0.8 },
  { src: "/photos/20.jpg", ratio: 1.3 },
];

// Cada filme: use "youtube" (ID do vídeo) OU "file" (ex.: "/films/clip.mp4").
// thumb vazio = miniatura provisória.
export const FILMS = [
  { title: "Prévia de música lucien", year: "2026", thumb: "https://img.youtube.com/vi/NHdsQWEYGrM/maxresdefault.jpg", youtube: "NHdsQWEYGrM", file: "" },
  { title: "Não tenho nada contra emo", year: "2026", thumb: "https://img.youtube.com/vi/6d_iv-NO9kk/maxresdefault.jpg", youtube: "6d_iv-NO9kk", file: "" },
  { title: "crime rola, escuto djavan", year: "2026", thumb: "https://img.youtube.com/vi/6SNdD-IngIM/maxresdefault.jpg", youtube: "6SNdD-IngIM", file: "" },
  { title: "slaxxer x gaifer", year: "2026", thumb: "https://img.youtube.com/vi/M9frS5kEjWw/maxresdefault.jpg", youtube: "M9frS5kEjWw ", file: "" },
   { title: "Gluvcon ", year: "2026", thumb: "https://img.youtube.com/vi/QcKbiLkPEmY/maxresdefault.jpg", youtube: "QcKbiLkPEmY", file: "" },
  { title: "Vlog D$ Luqi audição", year: "2026", thumb: "https://img.youtube.com/vi/Dgx2jfhnRjw/maxresdefault.jpg", youtube: "Dgx2jfhnRjw", file: "" },
  { title: "Visualizer Goth", year: "2026", thumb: "https://img.youtube.com/vi/ZWtwmTh84Ak/maxresdefault.jpg", youtube: "ZWtwmTh84Ak", file: "" },
];
