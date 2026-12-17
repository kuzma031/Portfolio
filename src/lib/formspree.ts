const DEFAULT_FORMSPREE_FORM_ID = "meqvazbv";

export function getFormspreeEndpoint(): string {
  const formId =
    process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? DEFAULT_FORMSPREE_FORM_ID;
  return `https://formspree.io/f/${formId}`;
}