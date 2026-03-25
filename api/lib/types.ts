export type EnquiryData = {
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
};

export type ValidationResult =
  | { valid: true; data: EnquiryData }
  | { valid: false; error: string; statusCode: number };
