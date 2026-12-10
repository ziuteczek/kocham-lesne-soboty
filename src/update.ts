import { outro } from "@clack/prompts";
import { mapData } from "./assets.data.js";

export default async function update(gameObj: GameData) {
	const inputHistory = gameObj.inputHistory;
	const inputHistoryRecord = inputHistory[inputHistory.length - 1];

	if (!inputHistoryRecord) {
		return;
	}

	const { type, locale } = inputHistoryRecord;

	switch (type) {
		case "GO":
			// NAPRAWIC TO GOWNO
			const locateToGo = mapData[locale];

			if (!locateToGo) {
				throw new Error(`Undefined location: ${locale}`);
			}

			gameObj.locale = locateToGo;
			outro();
			break;
	}
}
