const boutonsProduit = document.querySelectorAll(".commande-produit");
const montant = document.getElementById("montant");

boutonsProduit.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    const nom = bouton.dataset.produit;
    const prix = bouton.dataset.prix;
    montant.innerHTML = "Produit : " + nom + "<br>Montant à payer : " + prix + " FCFA";
  });
