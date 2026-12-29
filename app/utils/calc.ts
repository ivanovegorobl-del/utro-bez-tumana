export type Drink = { id: string; icon: string; name: string; ml: number; abv: number };

export const MENU: Drink[] = [
  { id: "champagne", icon: "🥂", name: "Шампанское (бокал)", ml: 150, abv: 12 },
  { id: "vodka", icon: "🥃", name: "Водка / Коньяк / Виски", ml: 50, abv: 40 },
  { id: "wine", icon: "🍷", name: "Вино сухое (бокал)", ml: 150, abv: 13 },
  { id: "beer", icon: "🍺", name: "Пиво светлое (кружка)", ml: 500, abv: 4.8 },
  { id: "strong_beer", icon: "🍻", name: "Пиво крепкое / Сидр", ml: 500, abv: 7 },
  { id: "liqueur", icon: "🍸", name: "Ликёр / Вермут / Коктейль", ml: 100, abv: 18 },
];

export function getFunnyStage(p: number) {
  if (p < 0.2) {
    return {
      label: "🥒 Свежий огурчик под ёлкой",
      desc: "Глаз-алмаз, речь чёткая, можно хоть в шахматы играть, хоть подарки развозить.",
      color: "bg-emerald-500",
      text: "text-emerald-400",
    };
  }
  if (p < 0.6) {
    return {
      label: "✨ Мандариновое настроение",
      desc: "Шутки кажутся гениальными, хочется обнять кота и включить «Иронию судьбы». За руль уже нельзя!",
      color: "bg-lime-400",
      text: "text-lime-300",
    };
  }
  if (p < 1.3) {
    return {
      label: "🕺 Танцор диско у оливье",
      desc: "Включился режим «Я сейчас покажу, как надо танцевать» и тяга позвонить бывшим коллегам.",
      color: "bg-amber-400",
      text: "text-amber-300",
    };
  }
  if (p < 2.2) {
    return {
      label: "🎅 Душа компании на автопилоте",
      desc: "Гравитация усилилась вдвое, тосты длятся по 15 минут. Срочно стакан воды и подушку!",
      color: "bg-orange-500",
      text: "text-orange-400",
    };
  }
  return {
    label: "🛸 Космонавт в салате",
    desc: "Связь с Землёй потеряна до обеда 2 января. Никаких подвигов — только вода, сон и забота близких!",
    color: "bg-rose-600",
    text: "text-rose-400",
  };
}
