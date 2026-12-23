import Image from "next/image";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-6 px-6 py-10 text-sm text-dim">
        <div className="flex items-center gap-3">
          <Image src="/brand/kernelx-mark.svg" alt="" width={28} height={28} />
          <p>
            KernelX OS is open source under the MIT License.
            <br />
            Made by{" "}
            <a href={site.authorUrl} target="_blank" rel="noopener noreferrer">
              {site.author}
            </a>
            .
          </p>
        </div>
        <ul className="flex flex-wrap gap-6">
          <li>
            <a href={site.repo} target="_blank" rel="noopener noreferrer">
              Source
            </a>
          </li>
          <li>
            <a href={`${site.repo}/issues`} target="_blank" rel="noopener noreferrer">
              Report an issue
            </a>
          </li>
          <li>
            <a href={`${site.repo}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
              License
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
