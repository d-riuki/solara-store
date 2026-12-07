function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h3>SOLARA.</h3>
          <p>Powering a brighter tomorrow.</p>
        </div>

        <p>
          &copy; {new Date().getFullYear()} Solara.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;