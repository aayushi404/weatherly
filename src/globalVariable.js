let unit = "celcius";
function toggleUnit() {
    if (unit === "celcius") {
        unit = "farenheit";
    } else {
        unit = "celcius";
    }
}
export { unit, toggleUnit };