# DevXP

**DevXP** is a VS Code extension that gamifies your coding workflow. Earn XP and coins for staying focused, unlock levels, and track your daily coding progress, all from the status bar!

---

## Features

- Track your **active coding time** and earn XP (DevXP points) automatically.  
- Unlock levels as you code:  

| Level | Name        | Emoji | Coins |
|-------|------------|-------|-------|
| 1     | Warm-Up     | ☕     | 10    |
| 2     | Focused     | 🎯     | 25    |
| 3     | Flow State  | 🌊     | 50    |
| 4     | Heavy Coder | 🔥     | 100   |
| Max   | Legend      | 🏆     | –     |

- **Status bar indicator** showing your current progress, level, and coins earned.  
- **Daily reset**: DevXP resets each day so you can track fresh daily progress.  
- **Reset command**: Use the Command Palette command `DevXP: Reset Progress` to manually reset your progress.  
- Toast notifications for each level unlocked.  

> Example: `⚡ DevXP 42% | Focused 🎯 | 🥮 35`

---

## Requirements

- Visual Studio Code **v1.80+**  
- No additional dependencies  

---

## Extension Settings

This extension currently does **not** provide configurable settings. All progress tracking is automatic.

---

## Commands

- `DevXP: Reset Progress` – Resets your daily DevXP progress, coins, and unlocked levels.  
  - Can be accessed from the **Command Palette** (`Ctrl+Shift+P` / `Cmd+Shift+P`).

---

## Known Issues

- DevXP progress is tracked based on **editor focus and activity**. If VS Code is unfocused for long periods, time may not count.  
  

---

## Release Notes

### 1.0.0

- Initial release of DevXP. Track coding activity, earn coins, and unlock levels.


---

## Following Extension Guidelines

Ensure that you've read through the VS Code extension guidelines:

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

---


## More Information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)  
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)  

---

**Enjoy coding with DevXP and level up your skills every day!**
