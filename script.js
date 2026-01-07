const screen = document.getElementById("screen");
const insertCardBtn = document.getElementById("insertCardBtn");

insertCardBtn.addEventListener("click", startATM);


function startATM() {
	const savedPin = localStorage.getItem("atmPin");

	if (!savedPin) {
		showCreatePinScreen();
	} else {
		showLoginScreen();
	}
}
function showCreatePinScreen() {
	screen.innerHTML = `
		<p>Create a 4-digit PIN:</p>
		<input id="newPinInput" type="password" maxlength="4" />
		<button id="createPinBtn">Create PIN</button>
		<p id="msg"></p>
	`;

	document
		.getElementById("createPinBtn")
		.addEventListener("click", saveNewPin);
}


function saveNewPin() {
	const pin = document.getElementById("newPinInput").value;
	const msg = document.getElementById("msg");

	if (pin.length !== 4 || isNaN(pin)) {
		msg.textContent = "PIN must be exactly 4 digits.";
		return;
	}

	localStorage.setItem("atmPin", pin);
	msg.textContent = "PIN created successfully.";

	setTimeout(showLoginScreen, 1000); 
}


function showLoginScreen() {
	screen.innerHTML = `
		<p>Enter PIN:</p>
		<input id="pinInput" type="password" maxlength="4" />
		<button id="submitPinBtn">Submit</button>
		<p id="msg"></p>
	`;

	const submitBtn = document.getElementById("submitPinBtn");
	const pinInput = document.getElementById("pinInput");

	submitBtn.addEventListener("click", handlePinSubmit);
	pinInput.addEventListener("keydown", (e) => {
		if (e.key === 'Enter') handlePinSubmit();
	});
}

function handlePinSubmit() {
	const enteredPin = document.getElementById("pinInput").value;
	const msg = document.getElementById("msg");
	const savedPin = localStorage.getItem("atmPin");

	if (enteredPin === savedPin) {
		showMainMenu();
	} else {
		msg.textContent = "Incorrect PIN. Try again.";
	}
}

function showMainMenu() {
	let balance = 1000.00;

	screen.innerHTML = `
		<p>Welcome!</p>
		<p id="balance">Balance: $${balance.toFixed(2)}</p>
		<button id="withdrawBtn">Withdraw $100</button>
		<button id="exitBtn">Eject Card</button>
	`;

	const balanceEl = document.getElementById("balance");

	document.getElementById("withdrawBtn").addEventListener("click", () => {
		if (balance >= 100) {
			balance -= 100;
			balanceEl.textContent = `Balance: $${balance.toFixed(2)}`;
		} else {
			alert("Insufficient funds");
		}
	});

	document.getElementById("exitBtn").addEventListener("click", () => {
		screen.innerHTML = `
			<p>Card ejected. Thank you.</p>
			<button id="insertCardBtn">Insert Card</button>
		`;

		document.getElementById("insertCardBtn").addEventListener("click", startATM);
	});
}
