import { Link } from "react-router-dom";
import { AppleIcon, MobileIcon } from "./icons";

const stores = [
  { name: "App Store", kicker: "iPhone", Icon: AppleIcon },
  { name: "Google Play", kicker: "Android", Icon: MobileIcon },
];

/** Both lead to the download page, which explains that there is no real app. */
export const StoreBadges = () => (
  <ul className="flex flex-wrap gap-3">
    {stores.map(({ name, kicker, Icon }) => (
      <li key={name}>
        <Link to="/download" aria-label={`${name}: about the Fennick app`} className="flex h-15 items-center gap-3 rounded-2xl bg-ink pr-6 pl-5 text-white transition-colors duration-300 hover:bg-coal">
          <Icon size={26} />
          <span className="flex flex-col">
            <span className="text-xs/4 text-stone">{kicker}</span>
            <span className="text-lg/5 font-semibold">{name}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);
