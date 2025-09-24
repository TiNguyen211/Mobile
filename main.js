window.onload = function() {
    let output = document.getElementById("output");

    let nokia = new Mobile("Nokia");
    let iphone = new Mobile("iPhone");

    nokia.turnOn();
    iphone.turnOn();

    nokia.compose("Hi, Iphone!");

    nokia.sendMessage(iphone);

    let inboxIphone = iphone.viewInbox();

    output.innerHTML =
        "<b>iPhone nhận được tin nhắn:</b><br>" +
        inboxIphone + "<br><br>" +
        "<b>Nokia đã gửi:</b><br>" +
        nokia.viewSent();
};
