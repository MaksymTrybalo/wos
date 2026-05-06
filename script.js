const btn = document.querySelector(".btn");
const verify = () => {
    let liczba = Number(document.querySelector(".placeholder").value);

    if (liczba > 0) {
        document.querySelector(".result").textContent = "Liczba jest większa od 0";
    } else if (liczba < 0) { 
        document.querySelector(".result").textContent = "Liczba jest mniejsza od 0";
    } else if (liczba === 0) {
        document.querySelector(".result").textContent = "Liczba jest równa 0";
    }
        else {
            document.querySelector(".result").textContent = "To nie jest liczba. You know nothing, John Show.";
        }
}

document.querySelector(".btn").addEventListener("click", verify);