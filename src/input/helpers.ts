import { charactersData, mapData } from "../assets.data.js";

export const getCharactersFromLocale = async (
	locale: string,
): Promise<Character[]> => {
	const currLocation = mapData[locale];

	if (!currLocation) {
		throw new Error(`Location ${locale} not defined`);
	}

	// Getting data of characters from current location
	const presentCharacetrs = currLocation.characters.map(
		(characterName) => charactersData[characterName],
	) as Character[];

	const anyCharactersUndefined = presentCharacetrs.every(
		(character) => !!character,
	);

	if (!anyCharactersUndefined) {
		throw new Error("Postacie niezdefiniowane");
	}

	return presentCharacetrs;
};
