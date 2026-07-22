const ContactFooter = () => {
  return (
    <div className="contact-footer flex items-center justify-between ibm-plex-mono ttu ph3 bt bl b--white-20 pv3 light-silver">
      <a className="ic-email light-silver" href="mailto:hello@thegarage.dev">
        hello@thegarage.dev
      </a>
      <a
        className="ic-instagram light-silver"
        href="https://www.instagram.com/garage.hq"
        target="_blank"
        rel="noreferrer"
      >
        @garage.hq
      </a>
    </div>
  );
};

export default ContactFooter;
