import mapDataRaw from "./assets/map.json" with { type: "json" };
import characterDataRaw from "./assets/characters.json" with { type: "json" };

const mapData: { [key: string]: Locale } = mapDataRaw;
const charactersData: { [key: string]: Character } = characterDataRaw;

export { mapData, charactersData };
