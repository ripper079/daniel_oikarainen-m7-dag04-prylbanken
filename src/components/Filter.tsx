// Steg 2 · Kontrollerade inputs: värdet i fältet kommer från state (props), inte från webbläsaren.
// UPPGIFT: Bygg ett <form className="filter" aria-label="Filtrera prylar" onSubmit={(e) => e.preventDefault()}> med:
//   - <label>Sök <input type="text" ...></label>             → onChange: onChange({ ...filter, sok: e.target.value })
//   - <label>Kategori <select> med <option value="Alla">Alla</option> och en <option> per kategori (map + key)</select></label>
//   - <label>Max pris per dag <input type="number" min={0} ...></label>
//        värde: filter.maxPris ?? ""     ändring: tom text = null, annars Number(text)
//   - <label className="filter__check"><input type="checkbox" checked={...}> Bara lediga</label>   (använd e.target.checked)
//   - <button type="button"> Rensa filter </button>          → onChange(tomtFilter)
// Varje input ska ha value (eller checked) från filter, och onChange som anropar onChange med ett NYTT objekt.
// Typer: ChangeEvent<HTMLInputElement> och ChangeEvent<HTMLSelectElement> (importera type ChangeEvent från react).
import type { Filter as FilterTyp, Kategori } from "../types.ts";
import type { ChangeEvent } from "react";

import { kategorier } from "../data/kategorier.ts";
import { tomtFilter } from "../utils/filter.ts";

type FilterProps = {
  filter: FilterTyp;
  onChange: (filter: FilterTyp) => void;
};

export default function Filter({ filter, onChange }: FilterProps) {


  function hanteraSok(e: ChangeEvent<HTMLInputElement>){
    onChange({...filter, sok: e.target.value});
  }

  function hanterKategori(e: ChangeEvent<HTMLSelectElement>){
    onChange({...filter, kategori: e.target.value as Kategori | "Alla" })  
  }

  function hanteraMaxPris(e: ChangeEvent<HTMLInputElement>){
    const text = e.target.value;
    onChange({...filter, maxPris: text === "" ? null : Number(text)})
  }

  function hanteraLedig(e: ChangeEvent<HTMLInputElement>){
    onChange({ ...filter, baraLediga:e.target.checked});
  }


  return (
    <form className="filter" aria-label="Filtrera prylar" onSubmit={(e) => e.preventDefault()}>
      <label>Sök
        <input type="text" value={filter.sok} onChange={hanteraSok} />
      </label>
      <label>Kategori
        <select value={filter.kategori} onChange={hanterKategori}>
          <option value="Alla">Alla</option>
          { kategorier.map((enKategori) => <option key={enKategori} value={enKategori}>{enKategori}</option>)}
        </select>
      </label>
      <label>Max pris per dag <input type="number" min={0} value={filter.maxPris ?? ""} onChange={hanteraMaxPris} /></label>
      <label className="filter__check">Bara lediga <input type="checkbox" checked={filter.baraLediga} onChange={hanteraLedig} /> </label>
      <button type="button" onClick={() => onChange(tomtFilter)}> Rensa filter </button>
    </form>
  );
}
