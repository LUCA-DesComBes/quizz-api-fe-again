let apiKey = "R4ZXzIb25a3GXdobfG9D9WvKE7oSAdZWN5Qv3af1";
const questionPara = document.getElementById("questions");

async function getData() {
	const res = await fetch(
		"https://quizapi.io/api/v1/questions?apiKey=R4ZXzIb25a3GXdobfG9D9WvKE7oSAdZWN5Qv3af1&category=code&difficulty=Medium&limit=10&tags=HTML"
	);
	const question = await res.json();
	console.log(question);
    questionPara.textContent = question[0].question;
}
getData();
