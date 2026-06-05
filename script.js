let country = [
    {
        Name: "Canada",
        Code: "+1"
    },
    {
        Name: "China",
        Code: "+86"
    },
    {
        Name: "Brazil",
        Code: "+55"
    },
    {
        Name: "USA",
        Code: "+1"
    },
    {
        Name: "London",
        Code: "+44"
    },
    {
        Name: "Germany",
        Code: "+49"
    },
    {
        Name: "India",
        Code: "+91"
    },
];

function showCountry() {
    let countrys = `<select>`; //  один select

    //  исправлен for (было: let i = 0; < country.length; i++)
    for (let i = 0; i < country.length; i++) {
        countrys += `<option value="">${country[i].Name}</option>`;
    }

    countrys += `</select>`; //  закрываем select

    document.getElementById("country").innerHTML = countrys;
}

showCountry();

function searchPerson() {
    let val = document.getElementById('name').value.toLowerCase();

    let res = country.filter((item) =>
        item.Name.toLowerCase().includes(val) || item.Code.toLowerCase().includes(val)
    );

    if (res.length > 0 || val === "") {
        let countrys = `<select>`;

        for (let i = 0; i < res.length; i++) {
            countrys += `<option>${res[i].Name} (${res[i].Code})</option>`;
        }

        countrys += `</select>`;

        document.getElementById("country").innerHTML = countrys;
    } else {
        showCountry();
    }
}

