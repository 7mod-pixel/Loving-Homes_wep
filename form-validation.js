document.getElementById('bookingForm').onsubmit = function(e) {
    e.preventDefault();
    let name = document.getElementById('name').value;
    let msg = document.getElementById('formMsg');
    
    if(name.length < 3) {
        alert("يرجى كتابة اسمك بشكل كامل.");
    } else {
        msg.innerText = "شكراً لك " + name + "، تم استلام طلبك!";
        msg.style.color = "green";
    }
};