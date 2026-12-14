/**
 * Saif Studio's public contact details.
 */
export const contact = {
  email: "saifstudio.media@gmail.com",
  /** E.164 digits only, used for direct phone links. */
  phoneNumber: "17783009412",
} as const;

export const phoneUrl = `tel:+${contact.phoneNumber}`;
export const mailtoUrl = `mailto:${contact.email}`;
