const todolist = document.querySelector(".todolist");
const input = document.querySelector("input");
const donetodos = document.querySelector(".donetodos");

let todo = JSON.parse(localStorage.getItem("todo")) || [];
let done = JSON.parse(localStorage.getItem("completed")) || [];

todo.forEach((t) => {
	const todolabel = document.createElement("label");
	todolabel.textContent = t;
	const todoselect = document.createElement("input");
	const br = document.createElement("br");

	todoselect.addEventListener("change", (e) => {
		if (e.target.checked) {
			todo = todo.filter((t) => t !== todolabel.textContent);
			localStorage.setItem("todo", JSON.stringify(todo));

			done.push(todolabel.textContent);
			localStorage.setItem("completed", JSON.stringify(done));
			todolabel.remove();
			todoselect.remove();
			donetodos.append(todolabel);
			donetodos.append(todoselect);
			br.remove();
		}
	});

	todoselect.setAttribute("type", "checkbox");
	todolist.append(todolabel);
	todolist.append(todoselect);
	todolist.append(br);
});

done.forEach((t) => {
	const todolabel = document.createElement("label");
	todolabel.textContent = t;
	const todoselect = document.createElement("input");
	const br = document.createElement("br");
	todoselect.setAttribute("type", "checkbox");
	todoselect.checked = true;
	todoselect.addEventListener("change", (e) => {
		if (!e.target.checked) {
			todolabel.remove();
			todoselect.remove();
			done = done.filter((i) => i !== todolabel.textContent);
			localStorage.setItem("completed", JSON.stringify(done));
		}
	});
	donetodos.append(todolabel);
	donetodos.append(todoselect);
	donetodos.append(br);
});

input.addEventListener("keydown", (e) => {
	if (e.key === "Enter") {
		
		todo.push(e.target.value);
		localStorage.setItem("todo", JSON.stringify(todo));
		const todolabel = document.createElement("label");
		todolabel.textContent = e.target.value;
		const todoselect = document.createElement("input");
		todoselect.addEventListener("change", (e) => {
			if (e.target.checked) {
				let newtodo = todo.filter((t) => t !== todolabel.textContent);
				localStorage.setItem("todo", JSON.stringify(newtodo));
				todolabel.remove();
				todoselect.remove();
				br.remove();
				done.push(todolabel.textContent);
				localStorage.setItem("completed", JSON.stringify(done));
				donetodos.append(todolabel);
				donetodos.append(todoselect);
			}
		});

		const br = document.createElement("br");
		todoselect.setAttribute("type", "checkbox");
		todolist.append(todolabel);
		todolist.append(todoselect);
		todolist.append(br);

		e.target.value = "";
	}
});

console.log(todo);
