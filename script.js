/ EV Battery Live Monitoring Simulation

function updateDashboard() {

    let voltage = (11.92 + Math.random() * 0.10).toFixed(2);
    let current = (1.36 + Math.random() * 0.20).toFixed(2);
    let temperature = (32.4 + Math.random() * 2).toFixed(1);
    let soc = Math.max(0, 78 - Math.floor(Math.random() * 3));

    document.getElementById("voltage").innerText = voltage + " V";
    document.getElementById("current").innerText = current + " A";
    document.getElementById("temperature").innerText = temperature + " °C";
    document.getElementById("soc").innerText = soc + "%";
    let soh = 95;

document.getElementById("soh").innerText = soh + "%";

let healthStatus = document.getElementById("healthStatus");

if (soh >= 80) {
    healthStatus.innerText = "Battery Condition: GOOD";
    healthStatus.style.color = "green";
}
else if (soh >= 60) {
    healthStatus.innerText = "Battery Condition: WARNING";
    healthStatus.style.color = "orange";
}
else {
    healthStatus.innerText = "Battery Condition: POOR";
    healthStatus.style.color = "red";
}


    let status = document.getElementById("tempStatus");

    if (Number(temperature) > 36) {
        status.innerText = "WARNING! High Temperature";
        status.style.color = "red";
    } else {
        status.innerText = "Temperature is NORMAL";
        status.style.color = "green";
    }


let thermal = document.getElementById("thermalAlert");

if (Number(temperature) > 36) {
    thermal.innerText = "THERMAL RUNAWAY WARNING!";
    thermal.style.color = "red";
} else {
    thermal.innerText = "Thermal Runaway Alert: SAFE";
    thermal.style.color = "green";
}
}

updateDashboard();
setInterval(updateDashboard, 2000);