import type { IconName } from "@/config/types";

const paths: Record<IconName, React.ReactNode> = {
  whatsapp: (
    <>
      <path d="M3.5 20.5 5 16A8.500 8.500 0 1 1 8 19z" />
      <path d="M9.200 8.800c.4 2.200 2.600 4.500 5 5.300l1.300-1.300-2.100-1-.8.8c-.9-.3-1.800-1.200-2.100-2.100l.8-.8-1-2.100z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.500" y="3.500" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r=".6" />
    </>
  ),
  facebook: (
    <path d="M14 8.500h2.500V5H14c-2.200 0-3.500 1.500-3.500 3.600V11H8v3.500h2.500V20H14v-5.500h2.500L17 11h-3V9c0-.3.200-.5.500-.5z" />
  ),
  // Silueta de Uruguay (contorno aproximado, escala por lat/lon)
  uruguay: (
    <path d="M5.8 2.1 11.2 4.7 12.9 5.3 17.5 9.3 20.1 12.3 20.1 16.7 17.4 19.6 14.8 21.9 10.5 21.6 4.9 19.8 3 17.5 3.2 14.3 4.1 11 4.4 7.4z" />
  ),
  truck: (
    <>
      <path d="M3 6h11v10H3z" />
      <path d="M14 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  hammer: (
    <>
      <path d="m14 6 4 4" />
      <path d="M12 8l5-5 4 4-5 5z" />
      <path d="M13 11 4 20" />
    </>
  ),
  ruler: (
    <>
      <path d="M3 17 17 3l4 4L7 21z" />
      <path d="m8 12 2 2M11 9l2 2M14 6l2 2" />
    </>
  ),
  shield: <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.500 7-4.500 7-9V6z" />,
  flame: (
    <path d="M12 3c1 4 5 5.500 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.500 1 2 2 2 0-3-1-5 1-8z" />
  ),
  star: (
    <path d="m12 3 2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.040 2a9.900 9.900 0 0 0-8.450 15.050L2 22l5.100-1.560A9.900 9.900 0 1 0 12.040 2zm0 1.800a8.100 8.100 0 1 1-4.230 15.010l-.3-.18-3.030.93.97-2.950-.2-.31A8.100 8.100 0 0 1 12.040 3.800zM8.700 7.600c-.17 0-.45.060-.68.320-.24.260-.9.880-.9 2.150s.92 2.500 1.050 2.670c.13.170 1.800 2.900 4.450 3.950 2.200.87 2.650.7 3.130.65.480-.04 1.540-.63 1.760-1.240.22-.6.220-1.130.15-1.240-.06-.11-.24-.17-.5-.3-.26-.14-1.540-.76-1.780-.85-.24-.09-.4-.13-.58.130-.17.260-.67.850-.82 1.020-.15.170-.3.200-.57.070-.26-.13-1.100-.4-2.100-1.300-.78-.69-1.300-1.540-1.450-1.800-.15-.26-.02-.4.110-.53.120-.12.260-.3.390-.45.130-.15.170-.26.260-.43.090-.17.040-.33-.02-.46-.07-.13-.58-1.420-.8-1.940-.2-.5-.42-.43-.58-.44z" />
    </svg>
  );
}

export function InstagramIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.500" cy="6.500" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
