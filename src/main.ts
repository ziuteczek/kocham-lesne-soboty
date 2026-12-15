import display from "./display.js";
import input from "./input/input.js";
import menu from "./menu.js";
import update from "./update.js";

async function main() {
	const gameObj: GameData = await menu();

	while (!gameObj.exit) {
		await display(gameObj);
		await input(gameObj);
		await update(gameObj);
	}
}
main();
