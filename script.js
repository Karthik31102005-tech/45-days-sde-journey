let count = 0;

function updateUI() {
  const el = document.getElementById("count");
  el.innerText = count;

  if (count > 10) el.style.color = "green";
  else el.style.color = "black";
}

function increase() {
  count++;
  updateUI();
}

function decrease() {
  if (count > 0) {
    count--;
    updateUI();
  }
}

function reset() {
  count = 0;
  updateUI();
}