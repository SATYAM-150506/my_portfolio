const Footer = () => {
  return (
    <footer className="py-6 border-t border-border/50 z-10 bg-background">
      <div className="container text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Satyam. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
