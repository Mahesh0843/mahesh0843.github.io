const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        <div>{currentYear}</div>
        <div>Singularity @Codebase</div>
      </div>
    </footer>
  );
};

export default Footer;
