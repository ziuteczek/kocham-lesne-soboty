import { outro } from "@clack/prompts";
import { mapData } from "./assets.data.js";

export default async function update(gameObj: GameData) {
	const inputHistory = gameObj.inputHistory;
	const lastHistoryInput = inputHistory[inputHistory.length - 1];

	if (!lastHistoryInput) {
		return;
	}

	const { type } = lastHistoryInput;

	switch (type) {
		case "GO":
			gameObj.state = "WALK";
			// NAPRAWIC TO GOWNO
			const { locale } = lastHistoryInput;
			const locateToGo = mapData[locale];

			if (!locateToGo) {
				throw new Error(`Undefined location: ${locale}`);
			}

			gameObj.locale = locateToGo.name;
			outro();
			break;
		case "INTERACT":
			gameObj.character = lastHistoryInput.character;
			gameObj.state = "INTERACT";
			break;
		case "FIGHT":
			gameObj.state = "FIGHT";
			break;
		case "TALK":
			gameObj.state = "TALK";
			break;
		default:
			throw new Error(`Unknown action type: ${type}`);
	}
}
