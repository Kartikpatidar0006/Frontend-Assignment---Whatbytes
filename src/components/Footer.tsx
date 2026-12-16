import Link from "next/link";
import FacebookIcon from "@/components/icons/FacebookIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TwitterIcon from "@/components/icons/TwitterIcon";

const linkClassName = "text-white/90 hover:underline";

export default function Footer() {
  return (
    <footer className="bg-primary-dark py-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <section>
            <h2 className="text-lg font-semibold">Filters</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link className={linkClassName} href="/">
                  All
                </Link>
              </li>
              <li>
                <Link
                  className={linkClassName}
                  href="/?category=Electronics"
                >
                  Electronics
                </Link>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">About Us</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link className={linkClassName} href="#">
                  About Us
                </Link>
              </li>
              <li>
                <Link className={linkClassName} href="#">
                  Contact
                </Link>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">Follow Us</h2>
            <div className="mt-4 flex gap-3">
              <a
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-full bg-primary text-white"
                href="https://www.facebook.com/"
                rel="noreferrer"
                target="_blank"
              >
                <FacebookIcon />
              </a>
              <a
                aria-label="Twitter"
                className="flex size-9 items-center justify-center rounded-full bg-primary text-white"
                href="https://twitter.com/"
                rel="noreferrer"
                target="_blank"
              >
                <TwitterIcon />
              </a>
              <a
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full bg-primary text-white"
                href="https://www.instagram.com/"
                rel="noreferrer"
                target="_blank"
              >
                <InstagramIcon />
              </a>
            </div>
          </section>
        </div>

        <p className="mt-8 border-t border-white/20 pt-6 text-sm text-white/80">
          © 2024 American
        </p>
      </div>
    </footer>
  );
}
