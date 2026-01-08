const formElement = document.getElementById("details-form");
const tableBody = document.getElementsByTagName("tbody")[0];

const parseFormData = (formData) => {
	const formDataObject = {};
	for (const [key, value] of formData.entries()) {
		if (Object.keys(formDataObject).includes(key)) {
			formDataObject[key].push(value);
		} else {
			formDataObject[key] = [value];
		}
	}
	return formDataObject;
};

const add_row = (key, value) => {
	const keyElement = document.createElement("td");
	keyElement.textContent = key;
	keyElement.scope = value.length === 1 ? "row" : "rowgroup";
	keyElement.rowSpan = `${value.length}`;
	value.forEach((element, index) => {
		const rowElement = document.createElement("tr");
		if (index === 0) {
			rowElement.appendChild(keyElement);
		}
		rowElement.classList.add("table-row");
		const valueElement = document.createElement("td");
		valueElement.innerHTML = element;
		rowElement.appendChild(valueElement);
		tableBody.appendChild(rowElement);
	});
};

const clear_table = () => {
	document.querySelectorAll(".table-row").forEach((node) => {
		node.remove();
	});
};

formElement.addEventListener("submit", (event) => {
	event.preventDefault();
	clear_table();
	const formData = new FormData(formElement);
	const formDataObject = parseFormData(formData);
	Object.entries(formDataObject).forEach(([key, value]) => {
		add_row(key, value);
	});
});
