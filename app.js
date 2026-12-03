async function readLetters(fileName) {
    try {
        const response = await fetch(fileName);
        if (!response.ok) {
            throw new Error("Failed to load file " + fileName);
        }
        const text = await response.text();
        const lines = text.split(/\r?\n/);
        const cleanLines = lines.filter((line) => line.trim() !== "");

        return cleanLines;
    } catch (error) {
        console.error("Error: ", error)
    }
}

date = new Date();
$(".date").text(date.toLocaleDateString("en-GB"))

$(function() {
    async function updateLetterContentOnLoad() {
        letters = await readLetters("./assets/letters.csv");
        letter_index = Math.floor(Math.random() * letters.length);
        $(".content").html(letters[letter_index]);
    }

    async function updateImageOnLoad() {
        images_length = 5;
        image_index = Math.floor(Math.random() * images_length + 1);
        $(".letter-footer img").attr("src", "./assets/images/image" + image_index + ".png");
    }

    updateLetterContentOnLoad();
    updateImageOnLoad();
});
