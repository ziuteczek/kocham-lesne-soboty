type actionType = "WALK" | "FIGHT" | "TALK" | "INTERACT";

interface InputSelectGo {
	type: "GO";
	locale: string;
}

interface InputSelectFight {
	type: "FIGHT";
	character: string;
}

interface InputSelectTalk {
	type: "TALK";
	character: string;
}

interface InputSelectInteract {
	type: "INTERACT";
	character: string;
}

type InputSelect = InputSelectGo | InputSelectFight | InputSelectTalk | InputSelectInteract;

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
	characters: string[];
};

interface actionRecordWalk {
	type: "walk";
	locate: string;
}

type actionRecord = actionRecordWalk;

interface GameData {
	state: actionType;
	locale: string;
	exit: boolean;
	actionHistory: actionRecord[];
	inputHistory: InputSelect[];
	character: Character["name"] | null;
}

type GameMap = Locale[];
