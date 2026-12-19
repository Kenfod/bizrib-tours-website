function Logo() {
  return (
    <a href="/" className="flex items-center gap-4 z-10">
      <img
        src="/logo.png"
        height="60"
        width="60"
        alt="Bizrib Tours Website logo"
      />
      <span className="text-xl font-semibold text-primary-100">
        Bizrib Tours
      </span>
    </a>
  );
}

export default Logo;
