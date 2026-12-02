export function VenueMap() {
  return (
    <div className="container home-venue-map">
      <div className="venue-map-frame beveled-frame">
        <iframe
          title="Caltech event venue map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1620.9574245094923!2d-118.12406515684576!3d34.140600657516416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c3578e9cecc3%3A0x43f1b95ee71bc1a9!2sAvery%20House!5e1!3m2!1sen!2sus!4v1724978307008!5m2!1sen!2sus"
          width="100%"
          height="300"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
