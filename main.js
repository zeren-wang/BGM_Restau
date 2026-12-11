// Le QR code de chaque table pointe vers : index.html?table=5
const params = new URLSearchParams(window.location.search);
const table = params.get("table");

const numeroTable = document.getElementById("numero-table");
const salutation = document.getElementById("message-salutation");
const boutonMenu = document.getElementById("btn-menu");

// Affiche le numéro de table et le garde pour les pages suivantes
if (table) {
  numeroTable.textContent = "Table " + table;
  try {
    sessionStorage.setItem("table", table);
  } catch (e) {
    console.warn("Stockage indisponible", e);
  }
  boutonMenu.href = "menu.html?table=" + encodeURIComponent(table);
} else {
  numeroTable.textContent = "Table non détectée";
  salutation.textContent = "Scannez à nouveau le QR code de votre table.";
}

// Salutation selon l'heure
const heure = new Date().getHours();
let moment = "Bonsoir";
if (heure < 12) moment = "Bonjour";
else if (heure < 18) moment = "Bon après-midi";

if (table) {
  salutation.textContent = moment + " et bienvenue !";
}