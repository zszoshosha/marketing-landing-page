/**
 * Pure validation for the demo lead form, kept separate from the component
 * so the rules are easy to read, reuse, and unit-test later.
 */

export type LeadValues = {
  name: string;
  contact: string; // email OR Saudi mobile number
  businessType: string;
  message: string;
};

export type LeadErrors = Partial<Record<keyof LeadValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Saudi mobile: 05xxxxxxxx, optionally with +966 / 966 prefix.
const SA_MOBILE_RE = /^(?:\+?966|0)?5\d{8}$/;

export function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "من فضلك اكتب اسمك (حرفان على الأقل).";
  }

  const contact = values.contact.trim().replace(/[\s-]/g, "");
  if (!contact) {
    errors.contact = "من فضلك اكتب بريدك الإلكتروني أو رقم جوالك.";
  } else if (!EMAIL_RE.test(contact) && !SA_MOBILE_RE.test(contact)) {
    errors.contact =
      "الصيغة غير صحيحة: اكتب بريداً إلكترونياً صالحاً أو رقم جوال سعودي يبدأ بـ 05.";
  }

  if (!values.businessType) {
    errors.businessType = "من فضلك اختر نوع نشاطك.";
  }

  if (values.message.trim().length > 500) {
    errors.message = "الرسالة طويلة جداً (الحد الأقصى ٥٠٠ حرف).";
  }

  return errors;
}
