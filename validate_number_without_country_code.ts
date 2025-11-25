export type Operator =
  | "Grameenphone"
  | "Banglalink"
  | "Robi"
  | "Airtel"
  | "Teletalk"
  | "Unknown";

export interface PhoneValidationResult {
  isValid: boolean;
  normalized?: string;
  operator?: Operator;
  message?: string;
}

const operatorPrefixes: Record<Operator, string[]> = {
  Grameenphone: ["017", "013"],
  Banglalink: ["019", "014"],
  Robi: ["018"],
  Airtel: ["016"],
  Teletalk: ["015"],
  Unknown: [],
};

export function validatePhoneNumber(input: string): PhoneValidationResult {
  let number = input.trim().replace(/\s+/g, "");

  const hasPlus = number.startsWith("+");
  if (hasPlus) number = number.substring(1);

  if (!/^\d+$/.test(number)) {
    return { isValid: false, message: "Contains invalid characters" };
  }

  let normalized = "";
  let operatorPrefix = "";

  if (hasPlus) {
    if (number.length !== 13)
      return { isValid: false, message: "Must be 14 digits including +880" };
    if (!number.startsWith("880"))
      return { isValid: false, message: "Must start with +880" };

    normalized = "0" + number.substring(3);
    operatorPrefix = normalized.substring(0, 3);
  } else if (number.startsWith("880")) {
    if (number.length !== 13)
      return {
        isValid: false,
        message: "Must be 13 digits when starting with 880",
      };

    normalized = "0" + number.substring(3);
    operatorPrefix = normalized.substring(0, 3);
  } else if (number.startsWith("01")) {
    if (number.length !== 11)
      return {
        isValid: false,
        message: "Must be 11 digits when starting with 01",
      };

    normalized = number;
    operatorPrefix = number.substring(0, 3);
  } else {
    return { isValid: false, message: "Invalid Bangladesh number format" };
  }

  if (normalized.length !== 11) {
    return { isValid: false, message: "Invalid phone number length" };
  }

  let operator: Operator = "Unknown";

  for (const [key, prefixes] of Object.entries(operatorPrefixes)) {
    if (prefixes.includes(operatorPrefix)) {
      operator = key as Operator;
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
