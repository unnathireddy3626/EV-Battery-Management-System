// EV Battery Management System - Firebase Live Monitoring

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCiLhW0xxrSW8NSKVQtGUgb5JAR6gJOAY0",
  authDomain: "ev-battery-management-sy-23057.firebaseapp.com",
  databaseURL: "https://ev-battery-management-sy-23057-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ev-battery-management-sy-23057",
  storageBucket: "ev-battery-management-sy-23057.firebasestorage.app",
  messagingSenderId: "531540836031",
  appId: "1:531540836031:web:7ed98ca00b57782422500a",
  measurementId: "G-484T7Q7Q4N"
};

firebase.initializeApp(firebaseConfig);

const database = firebase.database();
const batteryRef = database.ref("batteryData");

// Update dashboard using Firebase readings
function updateDashboard(data) {
    const voltage = Number(data.voltage);
    const current = Number(data.current);
    const temperature = Number(data.temperature);
    const soc = Number(data.soc);
    const soh = Number(data.soh);

    if (Number.isFinite(voltage)) {
        document.getElementById("voltageDisplay").innerText = voltage + " V";
        document.getElementById("voltage").innerText = voltage + " V";
    }

    if (Number.isFinite(current)) {
        document.getElementById("current").innerText = current + " A";
    }

    if (Number.isFinite(temperature)) {
        document.getElementById("temperature").innerText = temperature + " °C";

        const tempStatus = document.getElementById("tempStatus");
        tempStatus.innerText = temperature > 36
            ? "WARNING! High Temperature"
            : "Temperature is NORMAL";
        tempStatus.style.color = temperature > 36 ? "red" : "green";

        const thermal = document.getElementById("thermalAlert");
        thermal.innerText = temperature > 36
            ? "THERMAL RUNAWAY WARNING!"
            : "Thermal Runaway Alert: SAFE";
        thermal.style.color = temperature > 36 ? "red" : "green";
    }

    if (Number.isFinite(soc)) {
        document.getElementById("soc").innerText = soc + "%";
    }

    if (Number.isFinite(soh)) {
        document.getElementById("soh").innerText = soh + "%";

        const healthStatus = document.getElementById("healthStatus");

        if (soh >= 80) {
            healthStatus.innerText = "Battery Condition: GOOD";
            healthStatus.style.color = "green";
        } else if (soh >= 60) {
            healthStatus.innerText = "Battery Condition: WARNING";
            healthStatus.style.color = "orange";
        } else {
            healthStatus.innerText = "Battery Condition: POOR";
            healthStatus.style.color = "red";
        }
    }

    const prediction = document.getElementById("prediction");
    const predictionStatus = document.getElementById("predictionStatus");

    if (Number.isFinite(temperature) && Number.isFinite(soh)) {
        if (temperature >= 40 || soh < 60) {
            prediction.innerText = "Battery Health Critical";
            predictionStatus.innerText = "Immediate inspection required";
        } else if (temperature >= 35 || soh < 80) {
            prediction.innerText = "Battery Health Warning";
            predictionStatus.innerText = "Monitor battery condition";
        } else {
            prediction.innerText = "Battery Health Good";
            predictionStatus.innerText = "Battery operating normally";
        }
    }
const batteryStatus = document.getElementById("batteryStatus");

if (Number.isFinite(temperature) && Number.isFinite(soh)) {
    if (temperature >= 40 || soh < 60) {
        batteryStatus.innerText = "Battery Status: CRITICAL";
        batteryStatus.style.color = "red";
    } else if (temperature > 36 || soh < 80) {
        batteryStatus.innerText = "Battery Status: WARNING";
        batteryStatus.style.color = "orange";
    } else {
        batteryStatus.innerText = "Battery Status: NORMAL";
        batteryStatus.style.color = "green";
    }
}
}

// Listen for Firebase live data
batteryRef.on("value", function(snapshot) {
    const data = snapshot.val();

    if (data) {
        updateDashboard(data);
    }
}, function(error) {
    console.error("Firebase read error:", error);
});
