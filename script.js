document.addEventListener("DOMContentLoaded", function() {
    
    // Sélection des éléments
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // Fonction pour générer une couleur hexadécimale aléatoire
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Ajout de l'écouteur d'événement au clic
    changeColorBtn.addEventListener("click", function() {
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
    });
});