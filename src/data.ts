export interface Artwork {
  id: number;
  title: string;
  year: string;
  tech: string;
  dim: string;
  price: string;
  image: string;
  desc: string;
}

export const artworks: Artwork[] = [
  { id: 1, title: "Quando il cuore si fa cenere...", year: "2025", tech: "Base gesso a spatola e olio su tela", dim: "50×70 cm", price: "€ 600", image: "https://www.artegante.it/opera/16644.jpg", desc: "Opera realizzata in un periodo personale di forte emotività. Quando il dolore rende il cuore cenere ed i ricordi bruciano, di un grande amore resta un fuoco che continua ad ardere: l’amore non muore, resta. La fenice, simbolo di rinascita: rinascere senza dimenticare." },
  { id: 2, title: "Sospesa nel tempo... in attesa di tutto e di niente", year: "2025", tech: "Olio, rilievi in gesso e colore oro brillante su tela", dim: "50×70 cm", price: "€ 400", image: "https://www.artegante.it/opera/16366.jpg", desc: "Figura femminile sospesa nel tempo indefinito, in un’attesa infinita di tutto e di niente, senza un futuro certo, in bilico. Rilievi in gesso, olio e colore oro brillante su tela di qualità." },
  { id: 3, title: "Provaci", year: "2025", tech: "Olio su tela", dim: "30×30 cm", price: "€ 210", image: "https://www.artegante.it/opera/16506.jpg", desc: "Olio su tela realizzato a pennelli e spatola. Pezzo unico e originale, firmato e corredato di certificato di autenticità. Visibile a Firenze e spedibile in tutta Italia." },
  { id: 4, title: "Neve", year: "2024", tech: "Olio su tela", dim: "40×60 cm", price: "€ 300", image: "https://www.artegante.it/opera/15927.jpg", desc: "Opera unica realizzata a mano, olio su tela montata su telaio in legno di qualità. Firma per esteso sul retro e monogramma frontale. Con certificato di autenticità." },
  { id: 5, title: "Young Body", year: "2023", tech: "Olio su tela", dim: "50×50 cm", price: "€ 220", image: "https://www.artegante.it/opera/16289.jpg", desc: "Opera realizzata ad olio con utilizzo di pennelli e spatola su tela di qualità. Corredato di certificato di autenticità. Ritiro a Firenze e recapitabile in tutta Italia." },
  { id: 6, title: "Anima", year: "2023", tech: "Olio su tela", dim: "70×100 cm", price: "€ 600", image: "https://www.artegante.it/opera/16069.jpg", desc: "Opera realizzata con olio su tela di alta qualità. Corredata di certificato di autenticità. Esplorazione pittorica della profondità dell’animo femminile." },
  { id: 7, title: "Rispetto, bellezza, intelligenza, indipendenza", year: "2023", tech: "Olio su tela", dim: "40×40 cm", price: "€ 400", image: "https://www.artegante.it/opera/16018.jpg", desc: "Opera unica ed originale 40×40, dipinta anche sui bordi. Olio a pennello e spatola su tela di qualità. Firma per esteso sul retro e monogramma frontale. Un manifesto in quattro parole sull’identità femminile." },
  { id: 8, title: "Incanto", year: "2023", tech: "Olio su tela", dim: "40×60 cm", price: "€ 300", image: "https://www.artegante.it/opera/15979.jpg", desc: "Opera unica, originale, realizzata interamente a mano con colori ad olio, pennelli e spatola su tela di qualità. Firma per esteso sul retro e monogramma frontale. Con certificato di autenticità." },
  { id: 9, title: "Sguardo indietro", year: "2023", tech: "Olio su tela e tecniche miste", dim: "50×70 cm", price: "€ 500", image: "https://www.artegante.it/opera/15968.jpg", desc: "Olio su tela di qualità, realizzato con pennelli, spatola e tecniche miste. Con certificato di autenticità. Visibile a Firenze e spedibile in tutta Italia." },
  { id: 10, title: "Coraggio... la forza del coraggio", year: "2023", tech: "Olio su tela", dim: "50×50 cm", price: "€ 550", image: "https://www.artegante.it/opera/15962.jpg", desc: "Olio su tela di qualità, dipinto a mano con pennelli e spatola. Con certificato di autenticità. Un’opera che celebra la forza silenziosa che permette di andare avanti e resistere." },
  { id: 11, title: "Screenshot", year: "2023", tech: "Acrilico e gesso su tela", dim: "40×60 cm", price: "€ 300", image: "https://www.artegante.it/opera/15930.jpg", desc: "Opera raffigurante il David con i simboli dei maggiori Social. Acrilico e gesso su tela di qualità. Un dialogo tra il classico e il contemporaneo. Con certificato di autenticità." },
  { id: 12, title: "Sola", year: "2023", tech: "Olio su tela", dim: "50×50 cm", price: "€ 300", image: "https://www.artegante.it/opera/15913.jpg", desc: "Opera unica, realizzata a pennello e spatola. Olio su tela di qualità. Firma per esteso sul retro e monogramma frontale. Con certificato di autenticità." },
  { id: 13, title: "Roses", year: "2023", tech: "Olio e foglia oro su tela", dim: "30×30 cm", price: "€ 160", image: "https://www.artegante.it/opera/15909.jpg", desc: "Opera raffigurante tre rose, ognuna diversa, avvolgenti e vere: un’esplosione di petali e foglie. Luminose e profonde. Olio e foglia oro su tela di qualità." },
  { id: 14, title: "Forever Marilyn", year: "2022", tech: "Olio su tela", dim: "40×40 cm", price: "€ 400", image: "https://www.artegante.it/opera/16144.jpg", desc: "L’immortalità esiste: la figura di Marilyn Monroe è immortale. Un’icona, una donna eccezionale ancora presente. Opera unica 40×40 olio a pennello e spatola." },
  { id: 15, title: "Impari", year: "2022", tech: "Olio e foglia oro su tela", dim: "80×100 cm", price: "€ 700", image: "https://www.artegante.it/opera/15941.jpg", desc: "Opera realizzata interamente a mano, olio e foglia oro su tela di grandi dimensioni. Con certificato di autenticità. Visibile a Firenze e spedibile con corriere specializzato." },
  { id: 16, title: "Il David", year: "2022", tech: "Olio e foglia oro su tela", dim: "50×70 cm", price: "€ 300", image: "https://www.artegante.it/opera/15924.jpg", desc: "Opera unica realizzata a mano, olio e foglia oro su tela. Omaggio al David di Michelangelo, icona assoluta di Firenze. Corredata di certificato di autenticità." },
  { id: 17, title: "Ocean", year: "2022", tech: "Olio su tela", dim: "70×100 cm", price: "€ 600", image: "https://www.artegante.it/opera/15910.jpg", desc: "Acqua, soltanto acqua? Quanta forza l’acqua racchiude, capace di devastare e distruggere ma di una bellezza immensa. Mare profondo, infinito. Olio su tela con pennelli e spatola." },
  { id: 18, title: "Morgana", year: "2021", tech: "Olio su tela", dim: "40×40 cm", price: "€ 400", image: "https://www.artegante.it/opera/16124.jpg", desc: "Morgana la fata, misteriosa dal nome magico, racchiude un fascino coinvolgente che immobilizza, ipnotizza, paralizza. Ci lasciamo ammaliare dal suo sguardo: ci rende forti e vincenti." },
  { id: 19, title: "Come un uragano", year: "2021", tech: "Olio su tela", dim: "50×50 cm", price: "€ 200", image: "https://www.artegante.it/opera/15922.jpg", desc: "Opera unica realizzata ad olio su tela di alta qualità. Completa di certificato di autenticità. Firma per esteso sul retro e monogramma frontale. Spedibile in tutta Italia." }
];

export const exhibitions = [
  { title: "“Outside Your Window”", location: "Art Space Milano", year: "2021" },
  { title: "Esposizione MundoArti", location: "Valencia, Spagna", year: "2022" },
  { title: "Spazio San Marco", location: "Firenze", year: "2022" },
  { title: "“Fiori d’Autunno”", location: "Milano", year: "2022–23" },
  { title: "Arte in Vetrina", location: "Roma Frascati", year: "2023" },
  { title: "Personale “Il mio viaggio senza meta”", location: "Soc. Canottieri Firenze", year: "2024" },
  { title: "Ri-Composizioni (catalogata)", location: "Palazzo Rospigliosi", year: "2025" },
  { title: "Expo Donna Creativa", location: "Firenze", year: "Maggio 2025" },
  { title: "Freedom Art · ML Show Lab", location: "Roma", year: "2025" },
  { title: "Donna Oggi #5", location: "Galleria Gadarte, Firenze", year: "2026" },
  { title: "VisionArte · Onart Gallery", location: "Firenze", year: "Apr 2026" },
  { title: "Pubblicazione catalogo critico", location: "ISBN 979-12-81993-12-9", year: "" }
];
