class CommandCentre {
    constructor() {
        this.runways = [];
        this.aircrafts = [];
    }

    addRunway(runway) {
        this.runways.push(runway);
    }

    addAircraft(aircraft) {
        this.aircrafts.push(aircraft);
    }

    requestLanding(aircraft) {
        console.log(`Літак ${aircraft.name} запитує посадку.`);

        // Шукаємо першу вільну смугу
        const freeRunway = this.runways.find(r => !r.isBusy);

        if (freeRunway) {
            console.log(`Знайдено вільну смугу: ${freeRunway.id}.`);
            freeRunway.isBusy = true;
            freeRunway.highLightRed();
            aircraft.currentRunwayId = freeRunway.id;
            console.log(`Літак ${aircraft.name} успішно приземлився.\n`);
        } else {
            console.log(`Посадка неможлива, всі смуги зайняті.\n`);
        }
    }

    requestTakeOff(aircraft) {
        console.log(`Літак ${aircraft.name} запитує зліт.`);

        if (!aircraft.currentRunwayId) {
            console.log(`Помилка: Літак ${aircraft.name} не знаходиться на жодній смузі.\n`);
            return;
        }

        const runway = this.runways.find(r => r.id === aircraft.currentRunwayId);

        if (runway) {
            runway.isBusy = false;
            runway.highLightGreen();
            aircraft.currentRunwayId = null;
            console.log(`Літак ${aircraft.name} успішно злетів.\n`);
        }
    }
}

class Runway {
    constructor(commandCentre) {
        this.id = Math.random().toString(36).substring(2, 9);
        this.isBusy = false;
        this.commandCentre = commandCentre;

        this.commandCentre.addRunway(this);
    }

    highLightRed() {
        console.log(`(Смуга ${this.id}): Зайнято!`);
    }

    highLightGreen() {
        console.log(`(Смуга ${this.id}): Вільно!`);
    }
}

class Aircraft {
    constructor(name, commandCentre) {
        this.name = name;
        this.currentRunwayId = null;
        this.commandCentre = commandCentre;

        this.commandCentre.addAircraft(this);
    }

    land() {
        this.commandCentre.requestLanding(this);
    }

    takeOff() {
        this.commandCentre.requestTakeOff(this);
    }
}

function main() {
    const commandCentre = new CommandCentre();

    const runway1 = new Runway(commandCentre);
    const runway2 = new Runway(commandCentre);

    const aircraft1 = new Aircraft("Aircraft-1", commandCentre);
    const aircraft2 = new Aircraft("Aircraft-2", commandCentre);
    const aircraft3 = new Aircraft("Aircraft-3", commandCentre);

    console.log("Робота командного центру:\n");

    aircraft1.land();
    aircraft2.land();
    aircraft3.land();

    aircraft1.takeOff();

    aircraft3.land();
}

main();