class DocumentMemento {
    constructor(content) {
        this._content = content;
    }

    get content() {
        return this._content;
    }
}

class TextDocument {
    constructor() {
        this.content = "";
    }

    write(text) {
        this.content += text;
    }

    save() {
        return new DocumentMemento(this.content);
    }

    restore(memento) {
        this.content = memento.content;
    }

    print() {
        console.log(`Документ: ${this.content || "Порожній"}`);
    }
}

class TextEditor {
    constructor(document) {
        this.document = document;
        this.history = [];
    }

    type(text) {
        console.log(`\nВводимо текст: "${text}"`);
        this.document.write(text);
    }

    save() {
        console.log("Збереження...");
        this.history.push(this.document.save());
    }

    undo() {
        if (this.history.length === 0) {
            console.log("\nНемає збережених станів.");
            return;
        }

        console.log("\nСкасування...");
        const lastMemento = this.history.pop();
        this.document.restore(lastMemento);
    }

    show() {
        this.document.print();
    }
}

function main() {
    console.log("Текстовий редактор (POC-версія):\n");

    const myDoc = new TextDocument();
    const editor = new TextEditor(myDoc);

    editor.show();

    editor.type("Перший рядок тексту. ");
    editor.save();
    editor.show();

    // КРОК 2
    editor.type("А це вже другий рядок. ");
    editor.save();
    editor.show();

    editor.type("Третій збережений рядок. ");
    editor.show();


    editor.undo();
    editor.show();

    editor.undo();
    editor.show();

    editor.undo();
    editor.show();
}

main();