fetch("components/header.html")
    .then(Response => Response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    });

fetch("components/bannerHomepage.html")
    .then(Response => Response.text())
    .then(data => {
        document.getElementById("banner").innerHTML = data;
    });
fetch("components/categoryMenu.html")
    .then(Response => Response.text())
    .then(data => {
        document.getElementById("category").innerHTML = data;
    });
fetch("components/categoryGrid.html")
    .then(Response => Response.text())
    .then(data => {
        document.getElementById("category-grid").innerHTML = data;
    });

fetch("components/headerCheckout.html")
    .then(Response => Response.text())
    .then(data => {
        document.getElementById("headerCheckout").innerHTML = data;
    });