import { waLink, MESSAGES } from "../whatsapp.js";
// Renders an <a> that opens WhatsApp with a context-specific message in a new tab.
export default function WhatsAppButton({ message = MESSAGES.general, className = "btn", children, ...rest }) {
  return <a className={className} href={waLink(message)} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}
