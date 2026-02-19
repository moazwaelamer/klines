const AdvertisementSection = () => {
  return (
    <section id="advertisement" className="relative w-full h-[80vh] min-h-[500px] overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="public/videos/hero.mp4" // 👈 غير اللينك براحتك
        autoPlay
        muted
        loop
        playsInline
      />
    </section>
  );
};

export default AdvertisementSection;
