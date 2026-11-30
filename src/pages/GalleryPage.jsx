const photos = [
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
  "https://images.unsplash.com/photo-1511578314322-379afb476865",
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94",
  "https://images.unsplash.com/photo-1559223607-a43c990c692c",
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
];

export default function GalleryPage() {
  return (
    <main>
      <section className="bg-brand-blue px-6 py-20 text-center text-white">
        <p className="font-semibold uppercase tracking-widest text-orange-300">
          Moments that connect us
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">Photo Gallery</h1>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Explore moments from our conferences, programmes and activities.
        </p>
      </section>

      <section className="bg-brand-light px-6 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <div
              key={photo}
              className="group overflow-hidden rounded-2xl bg-white shadow-md"
            >
              <img
                src={photo}
                alt={`TVET CDACC gallery image ${index + 1}`}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
