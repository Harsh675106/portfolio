import Arrow from "./Arrow";
import { Roll } from "./Text";

/**
 * Pill link with a fill sweep and rolling label.
 * variant: "primary" | "ghost" | "dark" | "outline-dark"
 */
export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  arrow = "up-right",
  size = "md",
  className = "",
  ...rest
}) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={`btn btn-${variant} btn-${size} ${className}`} {...externalProps} {...rest}>
      <Roll>{children}</Roll>
      {arrow ? <Arrow direction={arrow} /> : null}
    </a>
  );
}
