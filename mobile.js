class Mobile {
    constructor(name) {
        this.name = name;
        this.battery = 100;
        this.draft = "";
        this.inbox = [];
        this.sent = [];
        this.isOn = false;
    }

    turnOn() {
        this.isOn = true;
    }

    turnOff() {
        this.isOn = false;
    }

    checkStatus() {
        return this.isOn ? "Online" : "Offline";
    }

    charge() {
        this.battery = 100;
    }

    compose(message) {
        if (!this.isOn) return "The phone is turn Off!";
        this.draft = message;
        this.battery--;
    }

    sendMessage(otherMobile) {
        if (!this.isOn) return "The phone is turn Off!";
        if (this.draft === "") return "None message to sent!";
        otherMobile.receiveMessage(this.draft, this.name);
        this.sent.push(this.draft);
        this.draft = "";
        this.battery--;
    }

    receiveMessage(message, from) {
        if (this.isOn) {
            this.inbox.push(`Từ ${from}: ${message}`);
            this.battery--;
        }
    }

    viewInbox() {
        if (!this.isOn) return "the phone is turn Off!";
        return this.inbox.length > 0 ? this.inbox.join("<br>") : "Empty Message";
    }

    viewSent() {
        if (!this.isOn) return "The phone is turn Off!";
        return this.sent.length > 0 ? this.sent.join("<br>") : "Not sent!";
    }
}

