const operatorPrefixes = {
  Grameenphone: ["17", "13"],
  Banglalink: ["19", "14"],
  Robi: ["18"],
  Airtel: ["16"],
  Teletalk: ["15"],
  Unknown: [],
};

export function validatePhoneNumber(input) {
  let number = input.trim().replace(/\s+/g, "");

  const hasPlus = number.startsWith("+");
  if (hasPlus) number = number.substring(1);

  if (!/^\d+$/.test(number)) {
    return { isValid: false, message: "Contains invalid characters" };
  }

  let normalized = "";

  if (hasPlus) {
    if (number.length !== 13)
      return { isValid: false, message: "Must be 14 digits including +880" };
    normalized = "+" + number;
  } else if (number.startsWith("880")) {
    if (number.length !== 13)
      return {
        isValid: false,
        message: "Must be 13 digits when starting with 880",
      };
    normalized = "+" + number;
  } else if (number.startsWith("01")) {
    if (number.length !== 11)
      return {
        isValid: false,
        message: "Must be 11 digits when starting with 01",
      };
    normalized = "+880" + number.substring(1);
  } else {
    return { isValid: false, message: "Invalid Bangladesh number format" };
  }

  // Extract the 2-digit operator prefix (after +880)
  const operatorPrefix = normalized.substring(4, 6);

  let operator = "Unknown";

  for (const [key, prefixes] of Object.entries(operatorPrefixes)) {
    if (prefixes.includes(operatorPrefix)) {
      operator = key;
      break;
    }
  }

  if (operator === "Unknown") {
    return { isValid: false, message: "Invalid operator prefix" };
  }

  return {
    isValid: true,
    normalized,
    operator,
  };
}

// console.log(validatePhoneNumber("+8801781131905"));
// console.log(validatePhoneNumber("8801381131905"));
// console.log(validatePhoneNumber("01881131905"));
// console.log(validatePhoneNumber("01681131905"));
// console.log(validatePhoneNumber("01581131905"));
