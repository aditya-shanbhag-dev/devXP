// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	const statusBar = vscode.window.createStatusBarItem(
		vscode.StatusBarAlignment.Left,
		100
	);

	statusBar.tooltip = 'DevXP - Start coding to earn XP';
	statusBar.show();
	context.subscriptions.push(statusBar);

	const today = new Date().toDateString();

	let storedDate = context.globalState.get<string>('devxp-date');
	let activeTimeMs = context.globalState.get<number>('devxp-activeTime', 0);
	let coins = context.globalState.get<number>('devxp-coins', 0);
	let unlockedLevels = context.globalState.get<number[]>('devxp-unlocked', []);
	let isMaxedOut = context.globalState.get<boolean>('devxp-maxed', false);

	// Daily reset
	if (storedDate !== today) {
		activeTimeMs = 0;
		unlockedLevels = [];
		isMaxedOut = false;
	}
	context.globalState.update('devxp-date', today);

	let lastActivity = Date.now();
	const unlockedToday = new Set<number>(unlockedLevels);


	const LEVELS = [
		{ level: 1, name: 'Warm-Up', emoji: '☕', time: 30 * 60 * 10, coins: 10 },
		{ level: 2, name: 'Focused', emoji: '🎯', time: 60 * 60 * 10, coins: 25 },
		{ level: 3, name: 'Flow State', emoji: '🌊', time: 120 * 60 * 10, coins: 50 },
		{ level: 4, name: 'Heavy Coder', emoji: '🔥', time: 240 * 60 * 10, coins: 100 }
	];

	const MAX_LEVEL = { name: 'Legend', emoji: '🏆' };

	const maxTime = LEVELS[LEVELS.length - 1].time;

	vscode.workspace.onDidChangeTextDocument(() => {
		lastActivity = Date.now();
	});

	vscode.window.onDidChangeTextEditorSelection(() => {
		lastActivity = Date.now();
	});

	if (isMaxedOut) {
		statusBar.text = `⚡ DevXP 100% | ${MAX_LEVEL.name} ${MAX_LEVEL.emoji} | 🥮 ${coins}`;
		return;
	}

	function toastMessage(name: string, emoji: string, coins: number) {

		const messages: Record<string, string> = {
			'Warm-Up': `Coffee acquired ${emoji} You're warmed up! +${coins} 🥮`,
			'Focused': `Locked in ${emoji} Deep focus achieved! +${coins} 🥮`,
			'Flow State': `You're in the zone ${emoji} Code is flowing! +${coins} 🥮`,
			'Heavy Coder': `Absolute unit ${emoji} You're on fire! +${coins} 🥮`,
			'Legend': `${emoji} Legendary status unlocked. You're maxed out for today. +${coins} 🥮`
		};

		vscode.window.showInformationMessage(
			messages[name] ?? `${emoji} ${name} unlocked! +${coins} 🥮`
		);
	}

	const timer = setInterval(() => {

		// Track active time
		if (vscode.window.state.focused && Date.now() - lastActivity < 60000) {
			activeTimeMs += 1000;
		}

		// Check level unlocks
		for (const l of LEVELS) {
			if (activeTimeMs >= l.time && !unlockedToday.has(l.level)) {
				coins += l.coins;
				unlockedToday.add(l.level);

				if (unlockedToday.size < LEVELS.length) {
					const currentLevel = LEVELS[unlockedToday.size];
					toastMessage(currentLevel.name, currentLevel.emoji, l.coins);
				}

				// Maxed out
				if (unlockedToday.size === LEVELS.length) {
					isMaxedOut = true;
					clearInterval(timer);

					// Final save
					context.globalState.update('devxp-activeTime', activeTimeMs);
					context.globalState.update('devxp-unlocked', [...unlockedToday]);
					context.globalState.update('devxp-maxed', isMaxedOut);
					context.globalState.update('devxp-coins', coins);

					statusBar.text = `⚡ DevXP 100% | ${MAX_LEVEL.name} ${MAX_LEVEL.emoji} | 🥮 ${coins}`;

					toastMessage('Legend', MAX_LEVEL.emoji, l.coins);
					return;
				}
			}
		}

		// Update status bar
		const progress = Math.min(activeTimeMs / maxTime, 1);
		const currentLevelIndex = Math.min(unlockedToday.size, LEVELS.length - 1);
		const currentLevel = isMaxedOut ? MAX_LEVEL : LEVELS[currentLevelIndex];


		statusBar.text =
			`⚡ DevXP ${Math.floor(progress * 100)}% | ` +
			`${currentLevel.name} ${currentLevel.emoji} | ` +
			`🥮 ${coins}`;

		context.globalState.update('devxp-activeTime', activeTimeMs);
		context.globalState.update('devxp-unlocked', [...unlockedToday]);
		context.globalState.update('devxp-maxed', isMaxedOut);
		context.globalState.update('devxp-coins', coins);

	}, 1000);

	context.subscriptions.push({ dispose: () => clearInterval(timer) });


	const resetCmd = vscode.commands.registerCommand('devxp.reset', async () => {
		activeTimeMs = 0;
		coins = 0;
		isMaxedOut = false;
		unlockedToday.clear();

		await context.globalState.update('devxp-activeTime', 0);
		await context.globalState.update('devxp-unlocked', []);
		await context.globalState.update('devxp-maxed', false);
		await context.globalState.update('devxp-coins', 0);
		await context.globalState.update('devxp-date', new Date().toDateString());

		statusBar.text = `⚡ DevXP 0% | Warm-Up ☕ | 🥮 0`;

		vscode.window.showInformationMessage('DevXP progress has been reset');
	});

	context.subscriptions.push(resetCmd);

}

// This method is called when your extension is deactivated
export function deactivate() { }
