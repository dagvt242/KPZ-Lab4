const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}


class SupportHandler {
    constructor(name) {
        this.name = name;
        this.nextHandler = null;
    }

    setNext(handler) {
        this.nextHandler = handler;
        return handler;
    }

    async handleRequest() {
        throw new Error("Метод handleRequest() має бути реалізований");
    }
}


class BotHandler extends SupportHandler {
    async handleRequest() {
        console.log(`\n${this.name}: `);
        const answer = await askQuestion("У вас проблеми з мобільним зв'язком? (так/ні): ");

        if (answer.toLowerCase() === 'так') {
            console.log("Перенаправлення до відділу мобільного зв’язку.");
            return true;
        } else if (this.nextHandler) {
            return await this.nextHandler.handleRequest();
        }
        return false;
    }
}

class OperatorHandler extends SupportHandler {
    async handleRequest() {
        console.log(`\n${this.name}: `);
        const answer = await askQuestion("У вас загальне питання щодо послуг зв'язку? (так/ні): ");

        if (answer.toLowerCase() === 'так') {
            console.log("З’єднання з інформаційним відділом.");
            return true;
        } else if (this.nextHandler) {
            return await this.nextHandler.handleRequest();
        }
        return false;
    }
}

class TechSupportHandler extends SupportHandler {
    async handleRequest() {
        console.log(`\n${this.name}: `);
        const answer = await askQuestion("У вас проблеми з інтернетом? (так/ні): ");

        if (answer.toLowerCase() === 'так') {
            console.log("Перенаправлення до технічної підтримки інтернету.");
            return true;
        } else if (this.nextHandler) {
            return await this.nextHandler.handleRequest();
        }
        return false;
    }
}

class ManagerHandler extends SupportHandler {
    async handleRequest() {
        console.log(`\n${this.name}: `);
        const answer = await askQuestion("Бажаєте зв'язатися з менеджером? (так/ні): ");

        if (answer.toLowerCase() === 'так') {
            console.log("З’єднання з менеджером.");
            return true;
        } else if (this.nextHandler) {
            return await this.nextHandler.handleRequest();
        }
        return false;
    }
}

async function main() {
    const level1 = new BotHandler("Рівень 1:");
    const level2 = new OperatorHandler("Рівень 2:");
    const level3 = new TechSupportHandler("Рівень 3:");
    const level4 = new ManagerHandler("Рівень 4:");

    level1.setNext(level2).setNext(level3).setNext(level4);

    let isResolved = false;
    console.log("Система підтримки:");

    while (!isResolved) {
        isResolved = await level1.handleRequest();

        if (!isResolved) {
            console.log("\nЖоден рівень не підійшов. Спробуємо ще раз з початку...");
        }
    }

    console.log("\nДякуємо за звернення до служби підтримки!");
    rl.close();
}

main();