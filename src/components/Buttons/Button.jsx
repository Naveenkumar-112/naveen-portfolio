function Button({ children, href, variant = "primary" }) {
  const styles =
    variant === "primary"
      ? "bg-cyan-500 hover:bg-cyan-600 text-white"
      : "border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white";

  return (
    <a
      href={href}
      className={`${styles} px-6 py-3 rounded-xl font-semibold transition duration-300`}
    >
      {children}
    </a>
  );
}

export default Button;