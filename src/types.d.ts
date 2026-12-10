type actionType = "walk" | "fight" | "talk";

interface InputSelectGo {
	type: "GO";
	locale: string;
}

type InputSelect = InputSelectGo;

type Character = {
	name: string;
	health: number;
	attack: number;
	fightable: boolean;
	talkable: boolean;
};
type Locale = {
	name: string;
	paths: string[];
	characters: Character["name"][];
};

interface actionRecordWalk {
	type: "walk";
	locate: string;
}

type actionRecord = actionRecordWalk;

interface GameData {
	state: actionType;
	locale: Locale;
	exit: boolean;
	actionHistory: actionRecord[];
	inputHistory: InputSelect[];
}

type GameMap = Locale[];
