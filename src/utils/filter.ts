// Steg 1 · Härledd data: lista ut resultatet av filtret varje gång, lagra det inte.
import type { Filter, Pryl } from "../types.ts";

// Ett filter som inte filtrerar bort något. Används som startvärde och vid "Rensa filter".
export const tomtFilter: Filter = { sok: "", kategori: "Alla", baraLediga: false, maxPris: null };

// UPPGIFT: Returnera de prylar som matchar ALLA delar av filtret (tips: prylar.filter(...)):
//   - namn: innehåller söktexten, oavsett stor/liten bokstav (tips: toLowerCase och includes). Tom text matchar allt.
//   - kategori: "Alla" matchar alla, annars måste kategorin vara samma
//   - baraLediga: om true, visa bara prylar där ledig är true
//   - maxPris: null = ingen gräns, annars prisPerDag <= maxPris
export function filtreraPrylar(prylar: Pryl[], filter: Filter): Pryl[] {

  const sokOrd = filter.sok.trim().toLocaleLowerCase();
  
  const filtrering = prylar.filter((enPryl) => {
    //Kom ihåg, denna pil funktion ska retunera true när enPryl matchar ALLA fällt

    //En flagga per fält...

    //Fritext Sök - Observera att denna tar även "mask" och matchar med Borrmaskin :D
    const matcharNamn = enPryl.namn.toLocaleLowerCase().includes(sokOrd);
    //Kategori, 
    const matcharKategori = filter.kategori === "Alla" || enPryl.kategori === filter.kategori;
    //Ett maxpris
    const matcharPris = filter.maxPris === null || enPryl.prisPerDag <= filter.maxPris;
    //Ledig flagg
    const matchLedig = enPryl.ledig || !filter.baraLediga

    return matcharNamn && matcharKategori && matcharPris && matchLedig;
  });
     
  return filtrering;
}
