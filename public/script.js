async function fetchData() {
    let res = await fetch("http://localhost:5000/data");
    let data = await res.json();

    document.getElementById("power").textContent = data.power;
    document.getElementById("voltage").textContent = data.voltage;
    document.getElementById("current").textContent = data.current;
    document.getElementById("energy").textContent = data.energyToday;
    document.getElementById("time").textContent = data.timestamp;
}

setInterval(fetchData, 1000);
fetchData();