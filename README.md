# Phone Number Validator

A comprehensive TypeScript/JavaScript utility for validating and normalizing Bangladeshi phone numbers with country code support.

## Features

- ✅ Validates Bangladeshi phone numbers in multiple formats
- ✅ Normalizes numbers to standard format
- ✅ Identifies mobile operators
- ✅ TypeScript support with full type definitions
- ✅ Returns detailed validation results

## Installation

No dependencies required! Simply copy the code into your project.

## Usage

### JavaScript Version

```javascript
const operatorPrefixes = {
  Grameenphone: ["017", "013"],
  Banglalink: ["019", "014"],
  Robi: ["018"],
  Airtel: ["016"],
  Teletalk: ["015"],
  Unknown: [],
};

function validatePhoneNumber(input) {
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

// Example usage
console.log(validatePhoneNumber("+8801781131905"));
console.log(validatePhoneNumber("8801381131905"));
console.log(validatePhoneNumber("01881131905"));
console.log(validatePhoneNumber("01681131905"));
console.log(validatePhoneNumber("01581131905"));
```

### TypeScript Version

```typescript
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
```

## Supported Formats

The validator supports three main formats:

### 1. International Format with Country Code

- **Format**: `+880XXXXXXXXX`
- **Example**: `+8801712345678`
- **Total Digits**: 14 (including +)
- **Returns**: Normalized to `01712345678`

### 2. International Format without Plus

- **Format**: `880XXXXXXXXX`
- **Example**: `8801712345678`
- **Total Digits**: 13
- **Returns**: Normalized to `01712345678`

### 3. Local Format

- **Format**: `01XXXXXXXXX`
- **Example**: `01712345678`
- **Total Digits**: 11
- **Returns**: Normalized to `01712345678`

## Return Format

The function returns an object with the following properties:

### Success Response

```javascript
{
  isValid: true,
  normalized: "01712345678", // Always 11 digits without country code
  operator: "Grameenphone"
}
```

### Error Response

```javascript
{
  isValid: false,
  message: "Error description"
}
```

## Supported Operators

| Operator     | Prefixes |
| ------------ | -------- |
| Grameenphone | 017, 013 |
| Banglalink   | 019, 014 |
| Robi         | 018      |
| Airtel       | 016      |
| Teletalk     | 015      |

## Examples

### Valid Numbers

```javascript
validatePhoneNumber("+8801712345678");
// Returns: { isValid: true, normalized: "01712345678", operator: "Grameenphone" }

validatePhoneNumber("8801912345678");
// Returns: { isValid: true, normalized: "01912345678", operator: "Banglalink" }

validatePhoneNumber("01812345678");
// Returns: { isValid: true, normalized: "01812345678", operator: "Robi" }
```

### Invalid Numbers

```javascript
validatePhoneNumber("+880171234567"); // Too short
// Returns: { isValid: false, message: "Must be 14 digits including +880" }

validatePhoneNumber("02123456789"); // Invalid prefix
// Returns: { isValid: false, message: "Invalid Bangladesh number format" }

validatePhoneNumber("0171234567AB"); // Contains letters
// Returns: { isValid: false, message: "Contains invalid characters" }
```

## Error Messages

- `"Contains invalid characters"` - Input contains non-digit characters (except +)
- `"Must be 14 digits including +880"` - International format has incorrect length
- `"Must be 13 digits when starting with 880"` - 880 format has incorrect length
- `"Must be 11 digits when starting with 01"` - Local format has incorrect length
- `"Invalid Bangladesh number format"` - Doesn't match any supported format
- `"Invalid operator prefix"` - Prefix doesn't match any known operator

## Use Cases

1. **Form Validation**: Validate phone number inputs in web forms
2. **Data Normalization**: Standardize phone numbers in databases
3. **SMS Integration**: Ensure valid numbers before sending messages
4. **User Registration**: Validate phone numbers during signup
5. **Contact Import**: Normalize phone numbers from various sources
