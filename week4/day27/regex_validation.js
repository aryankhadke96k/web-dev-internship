// ==========================================
// Day 27: JavaScript Regular Expressions (Regex) & Form Validation
// Student: Aryan Khadke
// ==========================================

console.log("=== 1. Regex Patterns for Input Validation ===");

const patterns = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[6-9]\d{9}$/, // Indian 10-digit mobile starting with 6-9
    username: /^[a-zA-Z0-9_]{4,15}$/,
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/ // Min 8 chars, at least 1 letter & 1 number
};

function testInputValidation(type, value) {
    const regex = patterns[type];
    if (!regex) return false;

    const isValid = regex.test(value);
    console.log(`Testing [${type}] "${value}": ${isValid ? "✔ VALID" : "✖ INVALID"}`);
    return isValid;
}

testInputValidation("email", "aryan.khadke@msbte.edu.in");
testInputValidation("email", "invalid-email-string");
testInputValidation("phone", "9876543210");
testInputValidation("phone", "12345");
testInputValidation("username", "aryan_k_2026");
