import { masodfoku } from "./fuggvenyek.js";

export function teszt() {
  const tesztEsetLista = [
    {
      a: 1,
      b: -3,
      c: 2,
      vart: "2 megoldás: x1 = 2, x2 = 1",
      szoveg: "Két különböző valós gyök",
    },
    {
      a: 1,
      b: -2,
      c: 1,
      vart: "1 megoldás: x = 1",
      szoveg: "Kettős gyök",
    },
    {
      a: 1,
      b: 2,
      c: 5,
      vart: "Nincs valós megoldás",
      szoveg: "Negatív diszkrimináns",
    },
    {
      a: 0,
      b: 2,
      c: -4,
      vart: "1 megoldás: x = 2",
      szoveg: "",
    },
    {
      a: 0,
      b: 0,
      c: 0,
      vart: "Minden valós szám megoldás",
      szoveg: "",
    },
  ];

  tesztEsetLista.forEach((eset, index) => {
    const eredmeny = masodfoku(eset.a, eset.b, eset.c);

    console.assert(
      JSON.stringify(eredmeny) === JSON.stringify(eset.vart),
      `${index + 1}.
      teszt hiba: ${eset.szoveg}
      Várt: ${JSON.stringify(eset.vart)}
      Kapott: ${JSON.stringify(eredmeny)}`,
    );
  });
  console.log("Minden teszt lefutott");
}
teszt();
