import { profile } from "@/data/content";
import Clock from "@/components/common/Clock";
import { CONTAINER } from "@/components/layout/Section";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${CONTAINER} flex flex-wrap justify-between gap-x-6 gap-y-2 py-6 font-mono text-xs text-muted`}>
        <span>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
        </span>
        <span>
          It&apos;s <Clock timeZone={profile.timeZone} /> in {profile.location.split(",")[0]}
        </span>
      </div>
    </footer>
  );
}
