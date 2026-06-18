const properCase = (text) => {
    return text
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1).toLowerCase()
        )
        .join(" ");
}

console.log(properCase("hello world"));

function isiOS() {
    return /iPhone|iPad|iPod/.test(navigator.userAgent);
}
console.log(isiOS());

function isAndroid() {
    return /Android/.test(navigator.userAgent);
}

if (isiOS()) {
    console.log("Show App Store button");
} else {
    console.log("Show Google Play button");
}
console.log(isAndroid());