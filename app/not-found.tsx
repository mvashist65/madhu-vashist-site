import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="band band--cobalt page-hero page-hero--full">
          <div className="wrap">
            <h1 className="page-hero__title">Page not found</h1>
            <p className="page-hero__lede">That address doesn&rsquo;t lead anywhere on this site.</p>
            <Link className="btn btn--citron" href="/">
              Go to the home page
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
